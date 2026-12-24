"""Discover only the indexed, public Columbina knowledge hierarchy."""
import re
from fnmatch import fnmatchcase
from pathlib import Path
from urllib.parse import unquote, urlsplit


def ignored_path(root, path, patterns=()):
    """Conservatively respect Quartz exclusions and reserved private paths."""
    parts = path.relative_to(root).parts
    if any(x.startswith(".") or x.casefold() in {"private", "templates"} for x in parts):
        return True
    prefixes = ["/".join(parts[:i]) for i in range(1, len(parts)+1)]
    for pattern in patterns:
        pattern = pattern.strip().lstrip("/")
        if not pattern or pattern.startswith("!"):
            # A negation never overrides the conservative PDF privacy boundary.
            continue
        if "/" not in pattern.rstrip("/") and any(fnmatchcase(x, pattern.rstrip("/")) for x in parts):
            return True
        if any(fnmatchcase(x, pattern.rstrip("/")) for x in prefixes):
            return True
    return False


def title(meta, path):
    value = meta.get("title")
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"Missing title: {path}")
    return value


def target_path(index, target, *, child_index):
    """Accept a direct child index (or a direct Markdown chapter), never a traversal."""
    if not isinstance(target, str) or not target.strip():
        raise ValueError(f"Invalid directory link in {index}: {target!r}")
    parts = urlsplit(target)
    if parts.scheme or parts.netloc or parts.query or parts.fragment:
        raise ValueError(f"Expected a local directory link in {index}: {target}")
    raw = unquote(parts.path, errors="strict")
    if raw.startswith("./"):
        raw = raw[2:]
    segments = raw.split("/")
    if (any(not x or x in (".", "..") or "\\" in x or "\x00" in x for x in segments)
            or (child_index and (len(segments) != 2 or segments[-1] != "index.md"))
            or (not child_index and (len(segments) != 1 or not raw.endswith(".md") or raw == "index.md"))):
        raise ValueError(f"Invalid directory link in {index}: {target}")
    p = index.parent.joinpath(*segments)
    if any(index.parent.joinpath(*segments[:i]).is_symlink() for i in range(1, len(segments)+1)):
        raise ValueError(f"Symlink directory target in {index}: {target}")
    if not p.is_file():
        raise ValueError(f"Missing directory target in {index}: {target}")
    return p


def homepage_links(meta, index):
    links = meta.get("links")
    if not isinstance(links, list):
        raise ValueError(f"Expected links list in {index}")
    for link in links:
        if not isinstance(link, str):
            raise ValueError(f"Invalid homepage link in {index}: {link!r}")
        match = re.fullmatch(r"\s*\[[^\]]+\]\(\s*(?:<([^>]+)>|([^()]+?))\s*\)\s*", link)
        if not match:
            raise ValueError(f"Invalid homepage link in {index}: {link}")
        yield match.group(1) or match.group(2)


def list_links(doc, index, *, course):
    """Read top-level Markdown list entries, not inline references or version notes."""
    blocks = doc["blocks"]
    if course:
        # Existing courses use a 章节目录 heading. Scope to it if present;
        # also support an ordered list in a minimal new course index.
        heading = next((i for i, b in enumerate(blocks)
                        if b["t"] == "Header" and
                        "".join(x.get("c", "") for x in b["c"][2] if x["t"] == "Str") == "章节目录"), None)
        if heading is not None:
            level = blocks[heading]["c"][0]
            end = next((i for i in range(heading+1, len(blocks))
                        if blocks[i]["t"] == "Header" and blocks[i]["c"][0] <= level), len(blocks))
            blocks = blocks[heading+1:end]
    for block in blocks:
        kind = block["t"]
        if kind == "OrderedList" and course:
            entries = block["c"][1]
        elif kind == "BulletList" and (not course or heading is not None):
            entries = block["c"]
        else:
            continue
        for entry in entries:
            # Directory items are single Markdown links; reject malformed ones
            # in a designated course directory, but ignore plain subject notes.
            links = [x for b in entry if b["t"] in ("Plain", "Para")
                     for x in b["c"] if x["t"] == "Link"]
            if not links:
                if course:
                    raise ValueError(f"Expected a chapter link in {index}")
                continue
            if len(links) != 1:
                raise ValueError(f"Ambiguous directory list item in {index}")
            yield links[0]["c"][2][0]


def distinct_targets(index, links, *, child_index):
    seen = set()
    for link in links:
        p = target_path(index, link, child_index=child_index)
        if p in seen:
            raise ValueError(f"Duplicate directory target in {index}: {link}")
        seen.add(p)
        yield p


def discover_catalog(root, *, metadata, is_public, ast, only=(), ignore_patterns=()):
    """Return ordered manifest branches plus (course record, chapter path) tasks."""
    root = Path(root).resolve()
    home = root / "index.md"
    if not home.is_file() or home.is_symlink():
        raise ValueError(f"Missing or invalid homepage: {home}")
    if not is_public(home):
        raise ValueError(f"Homepage is not public: {home}")
    tree, tasks = [], []
    for subject_idx in distinct_targets(home, homepage_links(metadata(home), home), child_index=True):
        if ignored_path(root, subject_idx, ignore_patterns) or not is_public(subject_idx):
            continue
        subject = {"id": subject_idx.parent.relative_to(root).as_posix(),
                   "name": title(metadata(subject_idx), subject_idx), "children": []}
        for course_idx in distinct_targets(subject_idx, list_links(ast(subject_idx), subject_idx, course=False), child_index=True):
            if ignored_path(root, course_idx, ignore_patterns) or not is_public(course_idx):
                continue
            course = {"id": course_idx.parent.relative_to(root).as_posix(),
                      "name": title(metadata(course_idx), course_idx), "children": []}
            selected = []
            for chapter in distinct_targets(course_idx, list_links(ast(course_idx), course_idx, course=True), child_index=False):
                if ignored_path(root, chapter, ignore_patterns) or not is_public(chapter):
                    continue
                title(metadata(chapter), chapter)
                if only and not any(str(chapter).endswith(x) for x in only):
                    continue
                selected.append(chapter)
            if selected:
                subject["children"].append(course)
                tasks.extend((course, p) for p in selected)
        if subject["children"]:
            tree.append(subject)
    return tree, tasks
