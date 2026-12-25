#!/usr/bin/env python3
"""Regression tests for discovery and genuine compilation of new courses."""
import importlib.util
import json
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch
from pathlib import Path
import fitz

SCRIPT = Path(__file__).with_name("build-pdf-library.py")
spec = importlib.util.spec_from_file_location("pdf_builder", SCRIPT)
builder = importlib.util.module_from_spec(spec)
spec.loader.exec_module(builder)
from pdf_catalog import discover_catalog


class CatalogTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)/"content"
        self.root.mkdir()
        self.write("index.md", "Columbina", "", 'links:\n  - "[新学科](./new-science/index.md)"\n  - "[物理](./physics/index.md)"\n  - "[私密学科](./secret/index.md)"\n')
        self.write("new-science/index.md", "新学科", "- [新课程](./new-course/index.md)\n- [空课程](./empty/index.md)\n- [隐藏课程](./secret-course/index.md)\n")
        self.write("physics/index.md", "物理", "- [电磁学](./electromagnetism/index.md)\n")
        self.write("secret/index.md", "Secret", "- [不读取的目录](./missing/index.md)\n", "private: true\n")
        self.write("new-science/secret-course/index.md", "Secret course", "1. [不读取的文件](./missing.md)\n", "draft: true\n")
        self.write("new-science/empty/index.md", "空课程", "## 章节目录\n\n## 版本\n")
        self.write("new-science/new-course/index.md", "新课程", "## 章节目录\n\n1. [第二章](./second.md)\n1. [第一章](./first.md)\n1. [草稿](./draft.md)\n\n## 版本\n\n1. [无须读取](./old.md)\n")
        self.write("physics/electromagnetism/index.md", "电磁学", "## 章节目录\n\n1. [静电场](./first.md)\n")
        self.write("new-science/new-course/first.md", "相同标题", "## 小节一\n\n公式 $x^2$。\n\n## 小节二\n\n正文。\n")
        self.write("physics/electromagnetism/first.md", "相同标题", "## 小节一\n\n公式 $x^2$。\n\n## 小节二\n\n正文。\n")
        self.write("new-science/new-course/second.md", "第二章", "## 矢量\n\n内容。\n")
        self.write("new-science/new-course/draft.md", "草稿", "不得发布。\n", "publish: false\n")
        self.write("new-science/new-course/unindexed.md", "未索引", "不得发布。\n")

    def write(self, rel, title, body, extra=""):
        p = self.root/rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(f"---\ntitle: {json.dumps(title,ensure_ascii=False)}\n{extra}---\n\n{body}", encoding="utf-8")
        return p

    def discover(self, only=()):
        return discover_catalog(self.root, metadata=builder.metadata, is_public=builder.public, ast=builder.ast, only=only)

    def test_hierarchy_and_order(self):
        tree, tasks = self.discover()
        self.assertEqual([x["id"] for x in tree], ["new-science", "physics"])
        self.assertEqual([x["id"] for x in tree[0]["children"]], ["new-science/new-course"])
        self.assertEqual([x["id"] for x in tree[1]["children"]], ["physics/electromagnetism"])
        self.assertEqual([p.relative_to(self.root).as_posix() for _,p in tasks],
                         ["new-science/new-course/second.md", "new-science/new-course/first.md", "physics/electromagnetism/first.md"])
        tree, tasks = self.discover(("electromagnetism/first.md",))
        self.assertEqual([x["id"] for x in tree], ["physics"])
        self.assertEqual(len(tasks),1)

    def test_broken_duplicate_and_traversal(self):
        index = "new-science/new-course/index.md"
        for link, error in [("./missing.md","Missing directory target"),("./first.md","Duplicate directory target"),
                            ("../secret/index.md","Invalid directory link"),("https://example.org/a.md","Expected a local")]:
            with self.subTest(link=link):
                self.write(index,"新课程",f"## 章节目录\n\n1. [第一章](./first.md)\n1. [另一章]({link})\n")
                with self.assertRaisesRegex(ValueError,error):
                    self.discover()
        self.write(index,"新课程","## 章节目录\n\n1. [链接](./alias.md)\n")
        (self.root/"new-science/new-course/alias.md").symlink_to("draft.md")
        with self.assertRaisesRegex(ValueError,"Symlink"):
            self.discover()

    def test_encoded_names(self):
        self.write("new-science/new-course/index.md","新课程","## 章节目录\n\n1. [中文](./%E4%B8%AD%E6%96%87.md)\n")
        self.write("new-science/new-course/中文.md","中文","## 一\n\n正文")
        _, tasks = self.discover()
        self.assertEqual(tasks[0][1].name,"中文.md")

    def test_excluded_folders(self):
        self.write("new-science/index.md","新学科","- [私密路径](./private/index.md)\n- [排除路径](./excluded/index.md)\n- [公开](./new-course/index.md)\n")
        self.write("new-science/private/index.md","私密路径","1. [不读取](./missing.md)\n")
        self.write("new-science/excluded/index.md","排除路径","1. [不读取](./missing.md)\n")
        tree,tasks=discover_catalog(self.root,metadata=builder.metadata,is_public=builder.public,ast=builder.ast,ignore_patterns=["excluded"])
        self.assertEqual(len(tasks),3)
        self.assertEqual([x["id"] for x in tree[0]["children"]],["new-science/new-course"])

    def test_svg_external_reference(self):
        p = self.root/"figure.svg"
        p.write_text('<svg xmlns="http://www.w3.org/2000/svg"><use href="#arrow"/></svg>')
        builder.validate_svg(p)
        p.write_text('<svg xmlns="http://www.w3.org/2000/svg"><image href="secret.svg"/></svg>')
        with self.assertRaisesRegex(ValueError,"External SVG reference"):
            builder.validate_svg(p)

    def test_svg_export_dbus_retry_and_failure(self):
        src = self.root/"figure.svg"
        src.write_text('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#123456"/></svg>')
        dest = self.root/"figure.pdf"
        calls = []
        def simulated(args, **kwargs):
            calls.append(args)
            self.assertEqual(kwargs["env"]["SELF_CALL"], "1")
            if len(calls) == 1:
                return subprocess.CompletedProcess(args, -6, b"", b"Gio::DBus::Error")
            self.assertEqual(args[:2], ["dbus-run-session", "--"])
            with fitz.open() as pdf:
                pdf.new_page()
                pdf.save(dest)
            return subprocess.CompletedProcess(args, 0, b"", b"")
        with patch.object(builder.subprocess, "run", side_effect=simulated), patch.object(builder.shutil,"which",return_value="/usr/bin/dbus-run-session"):
            builder.export_svg(src,dest,"test/chapter")
        self.assertEqual(len(calls),2)
        with patch.object(builder.subprocess,"run",return_value=subprocess.CompletedProcess([],1,b"",b"bad SVG")) as proc:
            with self.assertRaisesRegex(RuntimeError, r"test/chapter: .*figure.svg: exit 1"):
                builder.export_svg(src,dest,"test/chapter")
            self.assertEqual(proc.call_count,1)

    def test_actual_compile_and_cache(self):
        # Two different chapters contain vectors, exercising actual parallel chapter builds.
        for rel in ("new-science/new-course", "physics/electromagnetism"):
            (self.root/rel/"fixture.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="50"><rect x="5" y="5" width="70" height="40" fill="#315c79"/></svg>')
            note = self.root/rel/"first.md"
            note.write_text(note.read_text()+"\n![矢量图](./fixture.svg)\n")
        out = Path(self.tmp.name)/"pdf-output"
        command = [sys.executable,str(SCRIPT),"--content",str(self.root),"--output",str(out),
                   "--cache",str(Path(self.tmp.name)/"cache"),"--jobs","2"]
        first = subprocess.run(command,capture_output=True,text=True)
        self.assertEqual(first.returncode,0,first.stdout+first.stderr)
        self.assertEqual(first.stdout.count("built "),3)
        manifest=json.loads((out/"manifest.json").read_text())
        chapters=[ch for g in manifest["tree"] for c in g["children"] for ch in c["children"]]
        self.assertEqual([ch["id"] for ch in chapters],
                         ["new-science/new-course/second","new-science/new-course/first","physics/electromagnetism/first"])
        self.assertEqual(len({ch["sourceHash"] for ch in chapters}),3)
        for ch in chapters:
            with fitz.open(out/ch["whole"]["url"]) as doc:
                builder.check_pdf(doc)
            for item in ch["children"]:
                self.assertTrue(item["id"].startswith(ch["id"]+"#"))
        second = subprocess.run(command,capture_output=True,text=True)
        self.assertEqual(second.returncode,0,second.stdout+second.stderr)
        self.assertEqual(second.stdout.count("cache "),3)
        self.assertNotIn("built ",second.stdout)
        # Invalid published index must not replace the last successful export.
        before=(out/"manifest.json").read_bytes()
        self.write("physics/electromagnetism/index.md","电磁学","1. [缺失](./gone.md)\n")
        failed=subprocess.run(command,capture_output=True,text=True)
        self.assertNotEqual(failed.returncode,0)
        self.assertEqual((out/"manifest.json").read_bytes(),before)


if __name__ == "__main__":
    unittest.main(verbosity=2)
