#!/usr/bin/env python3
"""Build the site and upload dist/ to the hosting FTP."""

from __future__ import annotations

import argparse
import os
import subprocess
import sys
from ftplib import FTP, FTP_TLS, error_perm
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
SKIP_NAMES = {"server", ".DS_Store"}


def load_env(path: Path) -> None:
    if not path.is_file():
        return
    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        if key and key not in os.environ:
            os.environ[key] = value.strip().strip('"').strip("'")


def require_env(name: str) -> str:
    value = os.environ.get(name, "").strip()
    if not value:
        raise SystemExit(f"Нет {name} в .env")
    return value


def connect() -> FTP:
    host = require_env("FTP_HOST")
    user = require_env("FTP_USER")
    password = require_env("FTP_PASSWORD")
    port = int(os.environ.get("FTP_PORT", "21"))
    use_tls = os.environ.get("FTP_TLS", "1").strip() != "0"
    ftp: FTP = FTP_TLS() if use_tls else FTP()
    ftp.connect(host, port, timeout=60)
    ftp.login(user, password)
    if isinstance(ftp, FTP_TLS):
        ftp.prot_p()
    ftp.set_pasv(True)
    remote = require_env("FTP_REMOTE_DIR")
    ftp.cwd(remote)
    return ftp


def ensure_dir(ftp: FTP, remote_dir: str) -> None:
    if not remote_dir or remote_dir == ".":
        return
    current = ftp.pwd()
    for part in remote_dir.split("/"):
        if not part:
            continue
        try:
            ftp.cwd(part)
        except error_perm:
            ftp.mkd(part)
            ftp.cwd(part)
    ftp.cwd(current)


def upload_tree(ftp: FTP, local_dir: Path, remote_dir: str = "") -> int:
    uploaded = 0
    for path in sorted(local_dir.iterdir()):
        if path.name in SKIP_NAMES:
            continue
        remote_path = f"{remote_dir}/{path.name}" if remote_dir else path.name
        if path.is_dir():
            ensure_dir(ftp, remote_path)
            uploaded += upload_tree(ftp, path, remote_path)
            continue
        ensure_dir(ftp, remote_dir)
        with path.open("rb") as handle:
            ftp.storbinary(f"STOR {remote_path}", handle)
        uploaded += 1
        print(remote_path)
    return uploaded


def main() -> None:
    parser = argparse.ArgumentParser(description="Собрать сайт и залить dist/ по FTP")
    parser.add_argument("--upload-only", action="store_true", help="Не собирать, залить уже готовый dist/")
    args = parser.parse_args()

    load_env(ROOT / ".env")
    if not args.upload_only:
        subprocess.run(["npm", "run", "build"], cwd=ROOT, check=True)
    if not (DIST / "index.html").is_file():
        raise SystemExit("Нет dist/index.html, сначала нужна сборка")

    ftp = connect()
    try:
        count = upload_tree(ftp, DIST)
    finally:
        ftp.quit()
    print(f"Залито файлов: {count}")


if __name__ == "__main__":
    try:
        main()
    except error_perm as exc:
        print(exc, file=sys.stderr)
        raise SystemExit(1)
