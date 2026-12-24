#!/usr/bin/env python3
"""Check Cloudflare Workers Free static asset limits before publishing."""
import argparse
from pathlib import Path

MAX_BYTES = 25 * 1024 * 1024
MAX_FILES = 20_000

def check(directory: Path) -> None:
    if not directory.is_dir() or not (directory / "manifest.json").is_file():
        raise SystemExit("Missing PDF assets or manifest")
    files = [p for p in directory.rglob("*") if p.is_file()]
    if len(files) > MAX_FILES:
        raise SystemExit(f"Too many static assets: {len(files)} > {MAX_FILES}")
    largest = max(files, key=lambda p: p.stat().st_size)
    oversize = [p for p in files if p.stat().st_size > MAX_BYTES]
    if oversize:
        for p in oversize:
            print(f"Exceeds 25 MiB: {p.relative_to(directory)} ({p.stat().st_size} bytes)")
        raise SystemExit("PDF asset deployment blocked; split oversized files first.")
    print(f"{len(files)} files; largest: {largest.relative_to(directory)} ({largest.stat().st_size / 1024**2:.2f} MiB)")

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("directory", type=Path)
    check(parser.parse_args().directory)
