#!/usr/bin/env python3
"""파트너 카드 커버 사진을 생성하고 카드 크기에 맞게 압축해요.

- prompts: scripts/cover-prompts.txt  (id|영문 프롬프트)
- 원본: downloads/covers/{id}.png
- 결과: src/assets/partners/{id}_cover.webp (780x440, WebP q78)
"""
import json
import os
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
PROMPTS = ROOT / "scripts" / "cover-prompts.txt"
RAW = ROOT.parent / "downloads" / "covers_fashion"
OUT = ROOT / "src" / "assets" / "covers"
SIZE = (780, 440)
QUALITY = 78


def load_prompts():
    items = []
    for line in PROMPTS.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        pid, prompt = line.split("|", 1)
        items.append((pid.strip(), prompt.strip()))
    return items


def generate(pid: str, prompt: str) -> tuple[str, bool, str]:
    raw = RAW / f"{pid}.png"
    if raw.exists() and raw.stat().st_size > 50_000:
        return pid, True, "exists"
    RAW.mkdir(parents=True, exist_ok=True)
    cmd = ["images", prompt, "--out", str(raw)]
    for attempt in (1, 2):
        proc = subprocess.run(cmd, capture_output=True, text=True)
        out = (proc.stdout or "") + (proc.stderr or "")
        try:
            data = json.loads(proc.stdout.strip().splitlines()[-1])
        except Exception:
            data = {}
        if data.get("ok") and raw.exists():
            return pid, True, f"generated (attempt {attempt})"
        print(f"[retry] {pid}: {out.strip()[:200]}", flush=True)
    return pid, False, out.strip()[:300]


def optimize(pid: str) -> str:
    raw = RAW / f"{pid}.png"
    OUT.mkdir(parents=True, exist_ok=True)
    target = OUT / f"{pid}_cover.webp"
    with Image.open(raw) as im:
        im = im.convert("RGB")
        fitted = ImageOps.fit(im, SIZE, method=Image.LANCZOS, centering=(0.5, 0.5))
        fitted.save(target, "WEBP", quality=QUALITY, method=6)
    return f"{target.relative_to(ROOT.parent)} {target.stat().st_size // 1024}KB"


def main():
    items = load_prompts()
    only = set(sys.argv[1:])
    if only:
        items = [item for item in items if item[0] in only]
    print(f"{len(items)}개 커버 준비", flush=True)
    failures = []
    with ThreadPoolExecutor(max_workers=4) as pool:
        for pid, ok, note in pool.map(lambda a: generate(*a), items):
            print(f"{'OK ' if ok else 'FAIL'} {pid}: {note}", flush=True)
            if not ok:
                failures.append(pid)
    if failures:
        print("생성 실패:", failures)
        return 1
    total = 0
    for pid, _ in items:
        print("  ", optimize(pid), flush=True)
        total += (OUT / f"{pid}_cover.webp").stat().st_size
    print(f"합계 {total / 1024:.0f}KB")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
