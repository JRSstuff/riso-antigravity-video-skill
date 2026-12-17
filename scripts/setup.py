#!/usr/bin/env python3
"""Environment checker & dependency installer for Riso Collage Lyric Video Skill.

Checks:
  1. Python 3.9+ and core packages: numpy, Pillow (auto-installs with --install)
  2. Optional 20ms CTC vocal sync packages: torch, torchaudio, faster-whisper (auto-installs with --ctc)
  3. Node.js 22+ (required for built-in WebSocket in template/tools/capture.mjs — zero npm install!)
  4. FFmpeg & FFprobe (required for audio slicing, contact sheets, and MP4 encoding)
  5. Google Chrome / Chromium / Microsoft Edge (required for headless Canvas 2D capture)
  6. Bundled Risograph fonts in template/fonts/

Usage:
  python scripts/setup.py            # Check environment only
  python scripts/setup.py --install  # Auto-install missing core Python deps (numpy, Pillow)
  python scripts/setup.py --install --ctc  # Also install torch, torchaudio, faster-whisper for 20ms CTC word sync
"""
import argparse
import os
import platform
import shutil
import subprocess
import sys
from pathlib import Path

CHROME_CANDIDATES = [
    os.environ.get("CHROME"),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/snap/bin/chromium",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
]


def run_version(cmd: list[str]) -> str | None:
    try:
        out = subprocess.check_output(cmd, stderr=subprocess.STDOUT, text=True, timeout=8)
        return out.strip().splitlines()[0]
    except Exception:
        return None


def find_chrome() -> str | None:
    for p in CHROME_CANDIDATES:
        if p and Path(p).exists():
            return p
    return shutil.which("google-chrome") or shutil.which("chromium") or shutil.which("msedge")


def ensure_py_pkg(import_name: str, pip_name: str, do_install: bool) -> bool:
    try:
        __import__(import_name)
        return True
    except ImportError:
        if not do_install:
            return False
        print(f"Installing Python package: {pip_name} ...")
        res = subprocess.run([sys.executable, "-m", "pip", "install", "--quiet", pip_name])
        return res.returncode == 0


def main() -> None:
    ap = argparse.ArgumentParser(description="Verify & install Riso Collage Lyric Video Skill dependencies")
    ap.add_argument("--install", action="store_true", help="Auto-install missing core Python packages (numpy, Pillow)")
    ap.add_argument("--ctc", action="store_true", help="Also install torch, torchaudio, faster-whisper for 20ms CTC vocal sync")
    args = ap.parse_args()

    os_name = platform.system()
    print(f"=== Riso Collage Lyric Video Skill Setup ({os_name}) ===\n")
    missing = []

    # 1. Python version + core packages
    py_ok = sys.version_info >= (3, 9)
    print(f"[{'OK' if py_ok else 'FAIL'}] Python: {sys.version.split()[0]} (need 3.9+)")
    if not py_ok:
        missing.append("Python 3.9+")

    for mod, pkg in [("numpy", "numpy"), ("PIL", "Pillow")]:
        ok = ensure_py_pkg(mod, pkg, args.install)
        print(f"[{'OK' if ok else 'MISS'}] Python core '{pkg}'")
        if not ok:
            missing.append(f"pip install {pkg}")

    # 2. Optional 20ms CTC vocal alignment stack
    ctc_missing = []
    for mod, pkg in [("torch", "torch"), ("torchaudio", "torchaudio"), ("faster_whisper", "faster-whisper")]:
        ok = ensure_py_pkg(mod, pkg, args.ctc)
        tag = "OK" if ok else ("MISS" if args.ctc else "OPT")
        print(f"[{tag}] 20ms CTC vocal sync '{pkg}' ({'ready' if ok else 'optional — install with --ctc for exact singing word sync'})")
        if not ok:
            ctc_missing.append(pkg)

    # 3. Node.js 22+
    node_ver = run_version(["node", "-v"])
    node_major = int(node_ver.lstrip("v").split(".")[0]) if node_ver and node_ver.startswith("v") else 0
    node_ok = node_major >= 22
    print(f"[{'OK' if node_ok else 'MISS'}] Node.js: {node_ver or 'not found'} (need v22+ for built-in WebSocket)")
    if not node_ok:
        if os_name == "Windows":
            missing.append("winget install OpenJS.NodeJS.LTS")
        elif os_name == "Darwin":
            missing.append("brew install node")
        else:
            missing.append("Install Node.js 22+ (https://nodejs.org/)")

    # 4. FFmpeg + FFprobe
    ff_ver = run_version(["ffmpeg", "-version"])
    fp_ver = run_version(["ffprobe", "-version"])
    ff_ok = bool(ff_ver and fp_ver)
    print(f"[{'OK' if ff_ok else 'MISS'}] FFmpeg/FFprobe: {ff_ver[:42] if ff_ver else 'not found'}")
    if not ff_ok:
        if os_name == "Windows":
            missing.append("winget install Gyan.FFmpeg")
        elif os_name == "Darwin":
            missing.append("brew install ffmpeg")
        else:
            missing.append("sudo apt install ffmpeg")

    # 5. Chrome / Chromium / Edge
    chrome = find_chrome()
    print(f"[{'OK' if chrome else 'MISS'}] Headless Browser: {chrome or 'not found'}")
    if not chrome:
        if os_name == "Windows":
            missing.append("winget install Google.Chrome")
        elif os_name == "Darwin":
            missing.append("brew install --cask google-chrome")
        else:
            missing.append("sudo apt install chromium-browser")

    # 6. Bundled Risograph fonts check
    root = Path(__file__).resolve().parent.parent
    fonts_dir = root / "template" / "fonts"
    expected_fonts = ["Caladea-Bold.ttf", "Inter-Black.otf", "FreeMonoBold.ttf"]
    fonts_ok = all((fonts_dir / fn).exists() for fn in expected_fonts)
    print(f"[{'OK' if fonts_ok else 'FAIL'}] Bundled Fonts: {'all 3 present (zero npm install needed)' if fonts_ok else 'missing in template/fonts/'}")

    print()
    if missing:
        print("Action needed for missing core prerequisites:")
        for item in missing:
            print(f"  -> {item}")
        sys.exit(1)
    else:
        if ctc_missing:
            print("Tip: For 20ms singing vocal word sync on new songs, run:")
            print("  python scripts/setup.py --install --ctc\n")
        print("ALL CORE DEPENDENCIES READY! Run a quick Canvas 2D smoke test:")
        print("  cd template")
        print("  node tools/capture.mjs check")


if __name__ == "__main__":
    main()
