#!/usr/bin/env python3
"""Export the existing Columbina Markdown notebook without editing it.

Dependencies: Python 3, Pandoc 3+, Inkscape, XeLaTeX (with standard
Pandoc LaTeX packages), Noto Serif CJK SC and Noto Sans CJK SC.
"""
import argparse
import hashlib
import json
import os
import re
import subprocess
import tempfile
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote

def run(args, **kwargs):
    return subprocess.run([str(a) for a in args], check=True, **kwargs)

def node(t, c):
    return {"t": t, "c": c}

def attr(i=""):
    return [i, [], []]

def walk(x, fn):
    if isinstance(x, list):
        return [walk(y, fn) for y in x]
    if isinstance(x, dict):
        return fn({k: walk(v, fn) for k, v in x.items()})
    return x

def plain(x):
    if isinstance(x, list):
        return "".join(plain(y) for y in x)
    if isinstance(x, dict):
        if x.get("t") == "Str":
            return x["c"]
        if x.get("t") in ("Space", "SoftBreak", "LineBreak"):
            return " "
        if x.get("t") == "Math":
            return x["c"][1]
        return plain(x.get("c", []))
    return ""

def anchor(file, frag=""):
    return "la-" + hashlib.sha256((file + "#" + frag).encode()).hexdigest()[:20]

class ImageParser(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.image = None
        self.feed(text)
    def handle_starttag(self, tag, attrs):
        if tag == "img":
            self.image = dict(attrs)

def main():
    p = argparse.ArgumentParser()
    p.add_argument("--source", type=Path, default=Path("content/mathematics/linear-algebra"))
    p.add_argument("--output", type=Path, default=Path("output/pdf/linear-algebra.pdf"))
    args = p.parse_args()
    source, output = args.source.resolve(), args.output.resolve()
    output.parent.mkdir(parents=True, exist_ok=True)
    raw = (source / "index.md").read_text(encoding="utf-8")
    files = ["index.md"] + re.findall(r"^\d+\. \[[^\]]+\]\(\./([^/#]+\.md)\)", raw, re.M)
    if len(files) != len(set(files)) or set(files) != {x.name for x in source.glob("*.md")}:
        raise ValueError("Index and chapter files disagree")
    docs = {f: json.loads(run(["pandoc", "-f", "markdown-implicit_figures", "-t", "json", source/f], capture_output=True).stdout) for f in files}
    target_ids = set()
    # Quartz links to these bold subsection labels rather than Markdown headings.
    # Keep the actual text untouched and place a PDF destination at that label.
    aliases = {
        "vector-spaces.md": {
            "最小二乘解": ["正交基正交投影与正交补-最小二乘解"],
        },
        "linear-systems.md": {
            "基础解系的求法": ["线性方程组的解结构-基础解系的求法"],
        },
        "eigenvalues.md": {
            "Schmidt 正交化": ["schmidt-正交化"],
        },
    }
    section_aliases = {"vector-spaces.md": {"正交基正交投影与正交补": ["正交投影与正交补"]}}
    def record(f, frag):
        a = anchor(f, frag)
        target_ids.add(a)
        return a
    for f, doc in docs.items():
        record(f, "")
        def identify(x):
            t = x.get("t")
            if t in ("Header", "Span"):
                at = x["c"][1 if t == "Header" else 0]
                if at[0]:
                    frag = at[0]
                    at[0] = record(f, frag)
                    for a in section_aliases.get(f, {}).get(frag, []):
                        # Reference resolves to exact same section heading.
                        record(f, a)
            elif t == "Strong":
                label = plain(x["c"])
                if label in aliases.get(f, {}):
                    frag = aliases[f][label][0]
                    return node("Span", [attr(record(f, frag)), [x]])
            return x
        doc["blocks"] = walk(doc["blocks"], identify)
    with tempfile.TemporaryDirectory(prefix="columbina-pdf-") as d:
        work = Path(d)
        assets = work / "figures"
        assets.mkdir()
        blocks = []
        counts = {"chapters": len(files)-1, "math": 0, "svg_images": 0, "internal_links": 0, "website_links": 0, "headings": 0}
        for i, f in enumerate(files):
            doc = docs[f]
            title = plain(doc["meta"]["title"])
            if i:
                blocks.append(node("RawBlock", ["latex", r"\clearpage"]))
            else:
                title = title or "线性代数"
            blocks.append(node("Header", [1, attr(anchor(f)), [node("Str", (f"第 {i} 章　" if i else "") + title)]]))
            def image(path, alt, width=None):
                src = (source / path).resolve()
                if source not in src.parents or src.suffix != ".svg" or not src.is_file():
                    raise ValueError(f"Unsupported or missing image: {src}")
                dest = assets / (src.parent.name + "-" + src.stem + ".pdf")
                if not dest.exists():
                    run(["inkscape", src, "--export-type=pdf", f"--export-filename={dest}"], capture_output=True)
                counts["svg_images"] += 1
                # Width cap preserves readable small diagrams; vector PDF remains scalable.
                return node("Image", [["", [], [["width", "74%" if width else "90%"]]], alt, [str(dest.relative_to(work)), ""]])
            def convert(x):
                t = x.get("t")
                if t == "Math":
                    counts["math"] += 1
                elif t == "Header":
                    counts["headings"] += 1
                elif t == "Link":
                    target = x["c"][2][0]
                    path, _, frag = unquote(target).partition("#")
                    if path.startswith("./") or path == "":
                        dest_file = Path(path).name if path else f
                        if dest_file not in docs:
                            raise ValueError("Unknown local chapter: " + target)
                        for canonical, alts in section_aliases.get(dest_file, {}).items():
                            if frag in alts: frag=canonical
                        ident = anchor(dest_file, frag)
                        if ident not in target_ids:
                            raise ValueError("Unresolved anchor: " + target)
                        x["c"][2][0] = "#" + ident
                        counts["internal_links"] += 1
                        if f == "index.md":
                            return node("Span", [attr(), [x, node("RawInline", ["latex", r"\hfill\pageref*{" + ident + "}"]) ]])
                    elif path.startswith("../"):
                        # Destination outside the exported notebook stays an online link.
                        from posixpath import normpath
                        x["c"][2][0] = "https://columbina.ink/" + normpath("mathematics/linear-algebra/"+path).removesuffix(".md") + ("#"+frag if frag else "")
                        counts["website_links"] += 1
                elif t == "Span" and x["c"][0][0]:
                    ident = x["c"][0][0]
                    # Pandoc's bare span label otherwise points to the preceding heading.
                    return node("Span", [attr(), [node("RawInline", ["latex", r"\phantomsection\label{" + ident + "}"])] + x["c"][1]])
                elif t in ("Para", "Plain") and len(x["c"]) == 1 and x["c"][0].get("t") == "Image":
                    return node("Div", [attr(), [
                        node("RawBlock", ["latex", r"\begin{center}"]),
                        x,
                        node("RawBlock", ["latex", r"\end{center}"]) ]])
                elif t == "Image":
                    return image(x["c"][2][0], x["c"][1])
                elif t == "RawInline" and x["c"][0] == "html":
                    info = ImageParser(x["c"][1]).image
                    if info:
                        return image(info["src"], [node("Str", info.get("alt", ""))], info.get("width"))
                    raise ValueError("Unhandled inline HTML: " + x["c"][1])
                elif t in ("RawBlock", "RawInline") and x["c"][0] == "html":
                    raise ValueError("Unhandled HTML: " + x["c"][1])
                return x
            blocks.extend(walk(doc["blocks"], convert))
        joined = {"pandoc-api-version": docs[files[0]]["pandoc-api-version"], "meta": {}, "blocks": blocks}
        (work/"book.json").write_text(json.dumps(joined, ensure_ascii=False), encoding="utf-8")
        header = r"""
\XeTeXlinebreaklocale "zh"
\XeTeXlinebreakskip=0pt plus 1pt
\usepackage{fancyhdr}
\usepackage{titlesec}
\definecolor{sectionblue}{HTML}{315C79}
\pagestyle{fancy}
\fancyhf{}
\fancyhead[L]{\small Columbina}
\fancyhead[R]{\small 线性代数}
\fancyfoot[C]{\small\thepage}
\renewcommand{\headrulewidth}{0.3pt}
\renewcommand{\footrulewidth}{0pt}
\titleformat{\section}{\sffamily\bfseries\LARGE\color{sectionblue}}{}{0pt}{}
\titleformat{\subsection}{\sffamily\bfseries\Large\color{sectionblue}}{}{0pt}{}
\titlespacing*{\section}{0pt}{0pt}{14pt}
\titlespacing*{\subsection}{0pt}{17pt plus 2pt minus 2pt}{7pt}
\setlength{\parindent}{0pt}
\setlength{\parskip}{4pt plus 1pt minus 1pt}
\setlength{\emergencystretch}{2em}
\setlength{\abovedisplayskip}{8pt plus 2pt minus 2pt}
\setlength{\belowdisplayskip}{8pt plus 2pt minus 2pt}
\setlength{\abovedisplayshortskip}{6pt plus 2pt minus 2pt}
\setlength{\belowdisplayshortskip}{6pt plus 2pt minus 2pt}
\interdisplaylinepenalty=10000
\clubpenalty=10000
\widowpenalty=10000
\raggedbottom
\AtBeginDocument{\hypersetup{pdftitle={线性代数},pdfauthor={Columbina},bookmarksdepth=2}}
"""
        (work/"header.tex").write_text(header, encoding="utf-8")
        run(["pandoc", "book.json", "-f", "json", "-t", "latex", "-s", "--pdf-engine=xelatex", "-H", "header.tex",
             "-V", "documentclass=article", "-V", "papersize=a4", "-V", "fontsize=11pt",
             "-V", "geometry=top=22mm,bottom=21mm,left=15mm,right=15mm,headheight=14pt",
             "-V", "mainfont=Noto Serif CJK SC", "-V", "sansfont=Noto Sans CJK SC",
             "-V", "colorlinks=true", "-V", "linkcolor=sectionblue", "-V", "urlcolor=sectionblue",
             "-V", "secnumdepth=0", "-o", "book.tex"], cwd=work)
        # Preserve a diagnostic TeX copy only when explicitly requested.
        if os.environ.get("COLUMBINA_DEBUG_TEX"):
            import shutil
            shutil.copyfile(work/"book.tex", os.environ["COLUMBINA_DEBUG_TEX"])
        for _ in range(2):
            result = subprocess.run(["xelatex", "-interaction=nonstopmode", "-halt-on-error", "-file-line-error", "book.tex"],
                                    cwd=work, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
            if result.returncode:
                raise RuntimeError(result.stdout[-8000:])
        log = (work/"book.log").read_text(errors="replace")
        issues = [line for line in log.splitlines() if "Overfull" in line or "Missing character" in line or "undefined" in line.lower()]
        if issues:
            print("\n".join(issues))
        import shutil
        shutil.copyfile(work/"book.pdf", output)
        print(json.dumps(counts, ensure_ascii=False))
        print(output)

if __name__ == "__main__":
    main()
