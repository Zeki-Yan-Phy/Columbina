#!/usr/bin/env python3
"""Verify the live public deployment matches this build, with time for DNS/SSL."""
import argparse
import hashlib
import json
import time
import urllib.request
from pathlib import Path
from urllib.parse import urljoin

BASE = "https://pdf.columbina.ink/"
ORIGIN = "https://columbina.ink"

def download(path: str):
    req = urllib.request.Request(urljoin(BASE, path), headers={
        "Origin": ORIGIN,
        "Cache-Control": "no-cache",
        "User-Agent": "Columbina-PDF-Deployment-Check/1.0",
    })
    with urllib.request.urlopen(req, timeout=15) as r:
        assert r.status == 200, f"HTTP {r.status}: {path}"
        assert r.headers.get("Access-Control-Allow-Origin") in ("*", ORIGIN), f"Missing CORS: {path}"
        return r.read(), r.headers

def verify(directory: Path) -> None:
    expected = json.loads((directory / "manifest.json").read_text())
    body, headers = download("manifest.json")
    assert json.loads(body) == expected, "Live manifest is not the current build"
    assert "no-store" in headers.get("Cache-Control", ""), "Manifest must not be cached"
    paths = [expected["labels"], expected["vendor"]["url"]]
    for subject in expected["tree"]:
        for course in subject["children"]:
            chapter = course["children"][0]
            paths.extend((chapter["whole"]["url"], chapter["children"][0]["url"]))
    for p in paths:
        data, headers = download(p)
        local = (directory / p).read_bytes()
        assert hashlib.sha256(data).digest() == hashlib.sha256(local).digest(), f"Byte mismatch: {p}"
        if p.endswith(".pdf"):
            assert headers.get_content_type() == "application/pdf", f"Invalid PDF content-type: {p}"
        else:
            assert "javascript" in headers.get_content_type(), f"Invalid JS content-type: {p}"
    print(f"Verified revision {expected['revision']}: manifest, CORS, and {len(paths)} assets.")

if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("directory", type=Path)
    args = p.parse_args()
    for i in range(12):
        try:
            verify(args.directory)
            break
        except Exception as exc:
            print(f"Deployment check {i + 1}/12: {exc}", flush=True)
            if i == 11:
                raise
            time.sleep(10)
