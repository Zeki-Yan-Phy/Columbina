#!/usr/bin/env python3
"""Build public Columbina PDF assets and a versioned browser manifest."""
import argparse
import concurrent.futures
import copy
import hashlib
import json
import os
import re
import shutil
import subprocess
import tempfile
import threading
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote
from xml.etree import ElementTree as ET
import fitz
import yaml
from pdf_catalog import discover_catalog, ignored_path
A4 = (595.28, 841.89)
# Inkscape's GApplication registration is not safe across concurrent CLI exports.
SVG_EXPORT_LOCK = threading.Lock()
HEADER = r"""
\XeTeXlinebreaklocale "zh"
\XeTeXlinebreakskip=0pt plus 1pt
\usepackage{fancyhdr,titlesec,graphicx}
\definecolor{sectionblue}{HTML}{315C79}
\pagestyle{fancy}
\fancyhf{}
\fancyhead[L]{\small Columbina}
\fancyhead[R]{\small \leftmark}
\renewcommand{\headrulewidth}{0.3pt}
\renewcommand{\sectionmark}[1]{\markboth{#1}{}}
\titleformat{\section}{\sffamily\bfseries\LARGE\color{sectionblue}}{}{0pt}{}
\titleformat{\subsection}{\sffamily\bfseries\Large\color{sectionblue}}{}{0pt}{}
\titlespacing*{\section}{0pt}{0pt}{14pt}
\titlespacing*{\subsection}{0pt}{17pt plus 2pt minus 2pt}{7pt}
\setlength{\parindent}{0pt}
\setlength{\parskip}{4pt plus 1pt minus 1pt}
\setlength{\emergencystretch}{2em}
\setlength{\abovedisplayskip}{8pt plus 2pt minus 2pt}
\setlength{\belowdisplayskip}{8pt plus 2pt minus 2pt}
\clubpenalty=10000
\widowpenalty=10000
\interdisplaylinepenalty=10000
\raggedbottom
\newsavebox{\pdfformulabox}
\newcommand{\fitdisplay}[1]{\sbox{\pdfformulabox}{$\displaystyle #1$}\ifdim\wd\pdfformulabox>\linewidth\resizebox{\linewidth}{!}{\usebox{\pdfformulabox}}\else\usebox{\pdfformulabox}\fi}
\AtBeginDocument{\hypersetup{bookmarksdepth=2}}
"""

def run(args, cwd=None):
    p = subprocess.run([str(a) for a in args], cwd=cwd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    if p.returncode:
        raise RuntimeError(f"{args[0]} failed:\n" + (p.stdout+p.stderr).decode(errors="replace")[-6000:])
    return p.stdout

def export_svg(src, dest, chapter_id):
    # Keep expensive chapter/TeX builds parallel, but never overlap Inkscape
    # processes. SELF_CALL requests non-unique registration in Inkscape.
    env = {**os.environ, "SELF_CALL": "1", "GIO_USE_VFS": "local"}
    args = ["inkscape", str(src), "--export-type=pdf", f"--export-filename={dest}"]
    with SVG_EXPORT_LOCK:
        for attempt in (1, 2):
            dest.unlink(missing_ok=True)
            print(f"SVG {chapter_id}: {src.name} (attempt {attempt})", flush=True)
            command = args if attempt == 1 else ["dbus-run-session", "--", *args]
            try:
                result = subprocess.run(command, env=env, capture_output=True, timeout=120)
            except (OSError, subprocess.TimeoutExpired) as exc:
                raise RuntimeError(f"Inkscape {chapter_id}: {src}: {exc}") from exc
            stdout = result.stdout.decode(errors="replace")
            stderr = result.stderr.decode(errors="replace")
            if result.returncode == 0:
                try:
                    with fitz.open(dest) as pdf:
                        if not pdf.is_pdf or len(pdf) == 0:
                            raise ValueError("empty/non-PDF output")
                except Exception as exc:
                    raise RuntimeError(f"Inkscape {chapter_id}: {src}: invalid PDF: {exc}\n{stdout}\n{stderr}") from exc
                return
            message = f"Inkscape {chapter_id}: {src}: exit {result.returncode}\n{stdout}\n{stderr}"
            print(message, flush=True)
            if attempt == 1 and "Gio::DBus::Error" in stdout + stderr and shutil.which("dbus-run-session"):
                print("Retrying with a private D-Bus session", flush=True)
                continue
            raise RuntimeError(message)


def digest(*pieces):
    h = hashlib.sha256()
    for b in pieces:
        if isinstance(b, str): b = b.encode()
        h.update(len(b).to_bytes(8, "big")); h.update(b)
    return h.hexdigest()

def node(t,c): return {"t":t,"c":c}
def attr(i=""): return [i,[],[]]
def walk(x,fn):
    if isinstance(x,list): return [walk(v,fn) for v in x]
    if isinstance(x,dict): return fn({k:walk(v,fn) for k,v in x.items()})
    return x

def plain(x):
    if isinstance(x,list): return "".join(plain(y) for y in x)
    if isinstance(x,dict):
        if x.get("t")=="Str": return x["c"]
        if x.get("t") in ("Space","SoftBreak","LineBreak"): return " "
        if x.get("t")=="Math": return x["c"][1]
        return plain(x.get("c",[]))
    return ""

def metadata(p):
    text=p.read_text(encoding="utf-8")
    m=re.match(r"^---\s*\n(.*?)\n---\s*\n",text,re.S)
    if not m: raise ValueError(f"Missing frontmatter: {p}")
    value=yaml.safe_load(m.group(1)) or {}
    if not isinstance(value,dict) or any(not isinstance(k,str) for k in value):
        raise ValueError(f"Invalid frontmatter: {p}")
    return value

def public(p):
    m=metadata(p)
    # Fail closed on any privacy-related field, even when an unknown plugin uses it.
    return not any(k.lower() in {"password","encrypt","encrypted","private","draft","unlisted","publish","published","visibility"} and
        (k.lower() not in {"publish","published"} or m[k] is not True) for k in m)

def ast(p):
    return json.loads(run(["pandoc","-f","markdown-implicit_figures","-t","json",p]))

class Img(HTMLParser):
    def __init__(self,text):
        super().__init__(); self.info=None; self.feed(text)
    def handle_starttag(self,tag,attrs):
        if tag=="img": self.info=dict(attrs)

def svg_path(p,target,root):
    raw=Path(unquote(target))
    if raw.is_absolute() or ".." in raw.parts:
        raise ValueError(f"Unsupported image path: {p}: {target}")
    if any(p.parent.joinpath(*raw.parts[:i]).is_symlink() for i in range(1,len(raw.parts)+1)):
        raise ValueError(f"Symlink image: {p}: {target}")
    q=(p.parent/raw).resolve()
    if q.suffix.lower()!=".svg" or not q.is_file() or p.parent.resolve() not in q.parents or root not in q.parents:
        raise ValueError(f"Unsupported image: {p}: {target}")
    return q

def validate_svg(p):
    # Inkscape must not dereference another file or a remote resource during
    # export. Indexed diagrams are self-contained; fragment references are OK.
    data=p.read_bytes()
    if re.search(rb"<!DOCTYPE|<!ENTITY|<\?xml-stylesheet",data,re.I):
        raise ValueError(f"External SVG declaration: {p}")
    svg=ET.fromstring(data)
    for element in svg.iter():
        tag=element.tag.rsplit("}",1)[-1].lower()
        if tag in ("script","foreignobject"):
            raise ValueError(f"Unsupported SVG element {tag}: {p}")
        for key,value in element.attrib.items():
            if key.rsplit("}",1)[-1].lower() in ("href","src") and not value.strip().startswith("#"):
                raise ValueError(f"External SVG reference: {p}: {value}")
        for value in [*element.attrib.values(),element.text or ""]:
            if re.search(r"@import",value,re.I):
                raise ValueError(f"External SVG stylesheet: {p}")
            for match in re.finditer(r"url\(\s*([^)]*)\)",value,re.I):
                ref=match.group(1).strip().strip("\"'")
                if not ref.startswith("#"):
                    raise ValueError(f"External SVG reference: {p}: {ref}")

def parse_chapter(p,root,ignore_patterns=()):
    doc=ast(p); images=set()
    def find(x):
        t=x.get("t")
        if t=="Image": images.add(svg_path(p,x["c"][2][0],root))
        elif t=="RawInline" and x["c"][0]=="html":
            image=Img(x["c"][1]).info
            if image: images.add(svg_path(p,image["src"],root))
            else: raise ValueError(f"Unhandled HTML: {p}: {x['c'][1][:100]}")
        elif t in ("RawInline","RawBlock") and x["c"][0]=="html":
            raise ValueError(f"Unhandled HTML: {p}: {x['c'][1][:100]}")
        return x
    walk(doc["blocks"],find)
    for image in images:
        if ignored_path(root,image,ignore_patterns):raise ValueError(f"Excluded SVG reference: {p}: {image}")
        validate_svg(image)
    # Split only at top-level Markdown H2. A nonempty introduction is selectable too.
    groups=[]; current=[]
    for block in doc["blocks"]:
        if block["t"]=="Header" and block["c"][0]==2:
            if current: groups.append(current)
            current=[]
        current.append(block)
    if current: groups.append(current)
    if not groups: raise ValueError(f"Empty chapter {p}")
    sections=[]
    for i,g in enumerate(groups):
        heading=g[0]
        if heading["t"]=="Header" and heading["c"][0]==2:
            title=plain(heading["c"][2]); slug=heading["c"][1][0]
        else: title="导读";slug="intro"
        sections.append({"slug":slug or f"section-{i+1}","name":title,"blocks":g})
    if len({s["slug"] for s in sections})!=len(sections):raise ValueError(f"Duplicate section slug {p}")
    return doc, sections, sorted(images)

def compile_tex(doc,blocks,work,name):
    book={"pandoc-api-version":doc["pandoc-api-version"],"meta":{},"blocks":blocks}
    (work/"book.json").write_text(json.dumps(book,ensure_ascii=False))
    (work/"header.tex").write_text(HEADER)
    run(["pandoc","book.json","-f","json","-t","latex","-s","--pdf-engine=xelatex","-H","header.tex",
         "-V","documentclass=article","-V","papersize=a4","-V","fontsize=11pt",
         "-V","geometry=top=22mm,bottom=21mm,left=15mm,right=15mm,headheight=14pt",
         "-V","mainfont=Noto Serif CJK SC","-V","sansfont=Noto Sans CJK SC","-V","secnumdepth=0",
         "-o",name+".tex"],work)
    run(["xelatex","-interaction=nonstopmode","-halt-on-error","-file-line-error",name+".tex"],work)
    log=(work/(name+".log")).read_text(errors="replace")
    if "Missing character:" in log: raise RuntimeError(f"Missing glyphs in {name}: "+ "\n".join(l for l in log.splitlines() if "Missing character" in l)[:500])
    warnings=[l for l in log.splitlines() if "Overfull" in l]
    if warnings: print(f"{name}: {len(warnings)} width warnings",flush=True)
    return work/(name+".pdf")

def check_pdf(d):
    if not len(d): raise ValueError("Empty PDF")
    for p in d:
        if abs(p.rect.width-A4[0])>.8 or abs(p.rect.height-A4[1])>.8:
            raise ValueError("Not A4")
        if p.get_links(): raise ValueError("Unexpected body links")
        # Reject actual clipping, not harmless margins (e.g. mathematical protrusion).
        for b in p.get_text("blocks"):
            if b[0]<-1 or b[2]>p.rect.width+1 or b[1]<-1 or b[3]>p.rect.height+1:
                raise ValueError(f"Text out of page at {p.number+1}: {str(b[4])[:80]}")

def save_slice(d,lo,hi,path):
    out=fitz.open();out.insert_pdf(d,from_page=lo,to_page=hi-1,links=False,annots=False)
    check_pdf(out);out.save(path,garbage=4,deflate=True);n=len(out);out.close();return n

def build_chapter(p,root,cache,tool_key,ignore_patterns=()):
    doc, sections, images=parse_chapter(p,root,ignore_patterns)
    chapter_id=p.relative_to(root).with_suffix("").as_posix()
    title=str(metadata(p)["title"])
    key=digest(tool_key,chapter_id,p.read_bytes(),*(b for f in images for b in (str(f.relative_to(root)),f.read_bytes())))
    target=cache/key
    if (target/"chapter.json").exists():
        data=json.loads((target/"chapter.json").read_text())
        if data.get("id")==chapter_id and all((target/a["file"]).is_file() and digest((target/a["file"]).read_bytes())==a["sha256"] for a in [data["whole"],*data["sections"]]):
            print("cache",chapter_id,flush=True);return data,target
    with tempfile.TemporaryDirectory(prefix="columbina-export-") as tmp:
        w=Path(tmp);(w/"figures").mkdir()
        # Convert each existing vector asset once per chapter.
        paths={}
        for i,src in enumerate(images):
            dest=w/"figures"/f"{i}.pdf"
            export_svg(src, dest, chapter_id)
            paths[src]=str(dest.relative_to(w))
        def image(src,alt,width=None):
            return node("Image",[["",[],[["width","74%" if width else "90%"]]],alt,[paths[svg_path(p,src,root)],""]])
        def transform(x):
            t=x.get("t")
            if t=="Math":
                if x["c"][0]["t"]=="DisplayMath":
                    x["c"][1]=r"\fitdisplay{"+x["c"][1]+"}"
                else:
                    return node("Span",[attr(),[node("RawInline",["latex",r"\allowbreak{}"]),x,node("RawInline",["latex",r"\allowbreak{}"])]])
            if t=="Link":
                return node("Span",[attr(),x["c"][1]]) # retain reference text, no body links
            if t=="Span":
                x["c"][0][0]=""  # no dangling link destinations
            if t=="Image": return image(x["c"][2][0],x["c"][1])
            if t=="RawInline" and x["c"][0]=="html":
                a=Img(x["c"][1]).info
                if a:return image(a["src"],[node("Str",a.get("alt",""))],a.get("width"))
            if t in ("Plain","Para"):
                figures=[v for v in x["c"] if v.get("t")=="Image"]
                if figures and all(v.get("t") in ("Image","Space","SoftBreak") for v in x["c"]):
                    rows=[]
                    for i in range(0,len(figures),2):
                        pair=figures[i:i+2]
                        if len(pair)==2:
                            for fig in pair:fig["c"][0][2]=[["width","46%"]]
                        rows.append(node("Para",pair))
                    return node("Div",[attr(),[node("RawBlock",["latex",r"\begin{center}"]),*rows,node("RawBlock",["latex",r"\end{center}"])]])
            return x
        head=node("Header",[1,attr("chapter-title"),[node("Str",title)]])
        all_blocks=[head]
        split_blocks=[copy.deepcopy(head)]
        for i,section in enumerate(sections):
            g=walk(copy.deepcopy(section["blocks"]),transform)
            if g[0]["t"]!="Header" or g[0]["c"][0]!=2:
                g.insert(0,node("Header",[2,attr("section-intro"),[node("Str","导读")]]))
            g[0]["c"][1][0]=f"section-{i}"
            if i:split_blocks.append(node("RawBlock",["latex",r"\clearpage"]))
            all_blocks.extend(g);split_blocks.extend(copy.deepcopy(g))
        # Keep cache entries immutable; publish only after both builds pass.
        full=compile_tex(doc,all_blocks,w,"whole")
        split=compile_tex(doc,split_blocks,w,"split")
        temp=Path(tempfile.mkdtemp(dir=cache,prefix=".stage-"))
        try:
            with fitz.open(full) as d,fitz.open(split) as sd:
                check_pdf(d);check_pdf(sd)
                full_toc=[x for x in d.get_toc() if x[0]==2]
                split_toc=[x for x in sd.get_toc() if x[0]==2]
                if len(full_toc)!=len(sections) or len(split_toc)!=len(sections):
                    raise ValueError(f"Missing section destinations {chapter_id}: {len(full_toc)}/{len(split_toc)}/{len(sections)}")
                starts=[0]+[x[2]-1 for x in split_toc[1:]]+[len(sd)]
                if any(a>=b for a,b in zip(starts,starts[1:])):raise ValueError("Split pages overlap")
                whole_n=save_slice(d,0,len(d),temp/"whole.pdf")
                def asset(file,n):return {"file":file,"pages":n,"sha256":digest((temp/file).read_bytes()),"bytes":(temp/file).stat().st_size}
                data={"id":chapter_id,"name":title,"sourceHash":key,"whole":asset("whole.pdf",whole_n),"sections":[]}
                for i,section in enumerate(sections):
                    file=f"s{i+1}.pdf"; n=save_slice(sd,starts[i],starts[i+1],temp/file)
                    data["sections"].append({"id":chapter_id+"#"+section["slug"],"name":section["name"],"wholePage":full_toc[i][2]-1,**asset(file,n)})
            (temp/"chapter.json").write_text(json.dumps(data,ensure_ascii=False))
            if target.exists():shutil.rmtree(target)
            temp.rename(target)
        finally:
            if temp.exists():shutil.rmtree(temp)
    print("built",chapter_id,len(sections),flush=True)
    return data,target

def labels(manifest,out):
    # A single subsetted vector title PDF supports Chinese without shipping
    # a large CJK font or drawing the directory as screenshots.
    names=[]
    def label(name):
        names.append(name);return len(names)-1
    manifest["tocLabel"]=label("目录")
    for subject in manifest["tree"]:
        subject["labelPage"]=label(subject["name"])
        for course in subject["children"]:
            course["labelPage"]=label(course["name"])
            for ch in course["children"]:
                ch["labelPage"]=label(ch["name"])
                for section in ch["children"]:section["labelPage"]=label(section["name"])
    def escape(text):
        table={"\\":r"\textbackslash{}","{":r"\{","}":r"\}","$":r"\$","&":r"\&","#":r"\#","%":r"\%","_":r"\_","^":r"\textasciicircum{}","~":r"\textasciitilde{}"}
        return "".join(table.get(c,c) for c in text)
    with tempfile.TemporaryDirectory(prefix="columbina-labels-") as tmp:
        w=Path(tmp)
        head=r"""
\documentclass[12pt]{article}
\usepackage{fontspec,geometry,xcolor,graphicx}
\setmainfont{Noto Sans CJK SC}
\geometry{paperwidth=480bp,paperheight=24bp,margin=0bp}
\pagestyle{empty}
\setlength{\parindent}{0pt}
\definecolor{labelblue}{HTML}{315C79}
\newsavebox{\labelbox}
\newcommand{\renderlabel}[1]{\par\noindent\sbox{\labelbox}{\color{labelblue}#1}\ifdim\wd\labelbox>475bp\resizebox{475bp}{!}{\usebox{\labelbox}}\else\usebox{\labelbox}\fi\par}
\begin{document}
"""
        body="\n\\newpage\n".join(r"\renderlabel{"+escape(n)+"}" for n in names)
        (w/"labels.tex").write_text(head+body+"\n\\end{document}\n",encoding="utf-8")
        run(["xelatex","-interaction=nonstopmode","-halt-on-error","labels.tex"],w)
        with fitz.open(w/"labels.pdf") as d:
            if len(d)!=len(names):raise ValueError("Incorrect label page count")
            if any(not p.get_text().strip() for p in d):raise ValueError("Empty TOC label")
        shutil.copyfile(w/"labels.pdf",out/"labels.pdf")

def main():
    ap=argparse.ArgumentParser();ap.add_argument("--content",type=Path,default=Path("content"));ap.add_argument("--output",type=Path,default=Path("pdf-output"));ap.add_argument("--cache",type=Path,default=Path(".pdf-cache"));ap.add_argument("--jobs",type=int,default=2);ap.add_argument("--only",action="append",default=[],help="Local development only: chapter path suffix");ap.add_argument("--version",default=os.getenv("GITHUB_SHA","local"));args=ap.parse_args()
    root=args.content.resolve();out=args.output.resolve();cache=args.cache.resolve();cache.mkdir(parents=True,exist_ok=True)
    tool_key=digest(Path(__file__).read_bytes(),run(["pandoc","--version"]).splitlines()[0],run(["xelatex","--version"]).splitlines()[0],run(["inkscape","--version"]),fitz.__version__)
    config_path=root.parent/"quartz.config.yaml"
    config=yaml.safe_load(config_path.read_text(encoding="utf-8")) if config_path.is_file() else {}
    ignore_patterns=(config or {}).get("configuration",{}).get("ignorePatterns",[])
    if not isinstance(ignore_patterns,list) or any(not isinstance(x,str) for x in ignore_patterns):
        raise ValueError("Invalid Quartz ignorePatterns")
    tree,tasks=discover_catalog(root,metadata=metadata,is_public=public,ast=ast,only=args.only,ignore_patterns=ignore_patterns)
    if not tasks:raise ValueError("No public exportable content")
    # Build into a staging directory, publish manifest only when fully validated.
    staging=Path(tempfile.mkdtemp(prefix="pdf-output-",dir=out.parent if out.parent.exists() else None))
    try:
        with concurrent.futures.ThreadPoolExecutor(max_workers=args.jobs) as pool:
            futures=[pool.submit(build_chapter,p,root,cache,tool_key,ignore_patterns) for _,p in tasks]
            for (course,p),future in zip(tasks,futures):
                data,stored=future.result();key=data["sourceHash"]
                target=staging/"objects"/key;target.mkdir(parents=True,exist_ok=True)
                def copy_asset(a):
                    shutil.copyfile(stored/a["file"],target/a["file"])
                    return {**a,"url":f"objects/{key}/{a['file']}"}
                ch={"id":data["id"],"name":data["name"],"sourceHash":key,"whole":copy_asset(data["whole"]),"children":[]}
                for s in data["sections"]:ch["children"].append(copy_asset(s))
                course["children"].append(ch)
        manifest={"schema":1,"revision":args.version,"tree":tree,"labels":"labels.pdf"}
        labels(manifest,staging)
        # Publish immutable labels path as well; clients never mix revisions.
        label_key=digest((staging/"labels.pdf").read_bytes())
        label_path=f"objects/{label_key}/labels.pdf"
        (staging/"objects"/label_key).mkdir(parents=True,exist_ok=True)
        (staging/"labels.pdf").rename(staging/label_path);manifest["labels"]=label_path
        (staging/"manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
        if out.exists():shutil.rmtree(out)
        shutil.move(staging,out)
        print(f"Published {len(tasks)} chapters; {sum(len(ch['children']) for group in tree for c in group['children'] for ch in c['children'])} sections")
    finally:
        if staging.exists():shutil.rmtree(staging)
if __name__=="__main__":main()
