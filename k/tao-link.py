#!/usr/bin/env python3
"""Tạo link ngắn cho kênh hợp tác: tailieu.hoclieuxanh.com/k/<ten-kenh> -> /tiktok kèm UTM.

Dùng:  python3 k/tao-link.py ten-kenh [ten-kenh-khac ...]
Tên chỉ gồm chữ thường không dấu, số và dấu gạch ngang. Muốn bỏ một link thì xóa tệp k/<ten-kenh>.html.
"""
import pathlib
import re
import sys

MAU = """<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Nhận đề miễn phí | Kho Tiếng Anh Free</title>
<script>location.replace("{dich}");</script>
<noscript><meta http-equiv="refresh" content="0;url={dich_html}"></noscript>
</head>
<body><p><a href="{dich_html}">Bấm vào đây để nhận đề miễn phí</a></p></body>
</html>
"""

if len(sys.argv) < 2:
    sys.exit(__doc__)
for ten in sys.argv[1:]:
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", ten):
        sys.exit(f"Tên kênh không hợp lệ: {ten}")
for ten in sys.argv[1:]:
    dich = f"/tiktok?utm_source=hoptac&utm_medium=video&utm_campaign={ten}"
    tep = pathlib.Path(__file__).resolve().parent / f"{ten}.html"
    tep.write_text(MAU.format(dich=dich, dich_html=dich.replace("&", "&amp;")), encoding="utf-8")
    print(f"https://tailieu.hoclieuxanh.com/k/{ten}")
