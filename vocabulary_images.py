"""Check published illustrations and produce the offline authoring manifest."""

import argparse
import hashlib
import json
from pathlib import Path

from PIL import Image

STYLE = (
    "Minh họa biên tập 2D hiện đại, bố cục ngang 16:9, trọng tâm rõ ở kích thước nhỏ. "
    "Ánh sáng ấm, xanh cổ vịt và sắc đỏ san hô, nét bo mềm, vân giấy nhẹ. "
    "Không chữ, số, logo hay watermark. Xuất WebP 640 × 360, mục tiêu 30–80 KB."
)


def inspect_images(root=Path(".")):
    items = []
    ids = set()
    seen = {}
    assets = root / "assets/vocabulary"
    available = set(assets.rglob("*.webp"))
    data = root / "data"
    for lesson in json.loads((data / "lessons.json").read_text(encoding="utf8")):
        doc = json.loads((data / lesson["file"]).read_text(encoding="utf8"))
        for word in doc["words"]:
            uid = word["id"]
            if uid in ids or not uid.startswith(doc["lessonId"] + "-"):
                raise ValueError(f"ID trùng hoặc sai bài • {uid}")
            ids.add(uid)
            path = assets / f"lesson-{doc['source']['lesson']:02}" / f"{uid}.webp"
            name = path.relative_to(root).as_posix()
            item = dict(
                lessonId=doc["lessonId"],
                id=uid,
                word=word["word"],
                meaning=word["meaning"],
                file=name,
                prompt=word.get("imagePrompt", ""),
                status="missing",
            )
            items.append(item)
            if not word.get("image"):
                continue
            if word["image"] != name or not word.get("imageAlt", "").strip():
                raise ValueError(f"Kiểm tra đường dẫn và mô tả • {uid}")
            if path not in available or path.resolve() != root.resolve() / name:
                raise ValueError(f"Ảnh thiếu hoặc đường dẫn không hợp lệ • {name}")
            available.remove(path)
            size = path.stat().st_size
            if size > 80000:
                raise ValueError(f"Ảnh vượt 80 KB • {uid}")
            with Image.open(path, formats=["WEBP"]) as img:
                if img.size != (640, 360) or img.is_animated:
                    raise ValueError(f"Cần ảnh tĩnh 640 × 360 • {uid}")
                img.load()
                fingerprint = hashlib.sha256(img.convert("RGBA").tobytes()).hexdigest()
                if fingerprint in seen:
                    raise ValueError(f"Ảnh trùng • {uid} và {seen[fingerprint]}")
                seen[fingerprint] = uid
            item.update(
                status="ready",
                bytes=size,
                alt=word["imageAlt"],
                sha256=hashlib.sha256(path.read_bytes()).hexdigest(),
            )
    if available:
        raise ValueError(f"Ảnh chưa liên kết • {sorted(map(str, available))}")
    return {"style": STYLE, "items": items}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--write",
        action="store_true",
        help="Cập nhật image-manifest.json sau khi kiểm tra ảnh",
    )
    args = parser.parse_args()
    result = inspect_images()
    items = result["items"]
    missing = [x["id"] for x in items if x["status"] == "missing"]
    print(f"Có ảnh {len(items)-len(missing)}/{len(items)}. Chưa có {len(missing)}.")
    print(", ".join(missing))
    manifest = Path("assets/vocabulary/image-manifest.json")
    if args.write:
        manifest.write_text(
            json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf8"
        )
    elif (
        not manifest.exists()
        or json.loads(manifest.read_text(encoding="utf8")) != result
    ):
        raise SystemExit(
            "Danh sách ảnh đã thay đổi. Đối chiếu từng ảnh trước khi chạy lại với --write."
        )
