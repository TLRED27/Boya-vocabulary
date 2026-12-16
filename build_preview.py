"""Build a static preview with storage isolated from other GitHub Pages projects."""

from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

FILES = (
    "index.html",
    "studio.css",
    "tailwind.css",
    "TAILWIND-LICENSE.txt",
    "catalog.js",
    "practice.js",
    "speech.js",
    "speaking.js",
    "illustrations.js",
    "studio.js",
    "schemas/lesson.schema.json",
    "templates/lesson-template.json",
    "data/lessons.json",
)


def build(destination):
    import json
    import re

    files = list(FILES)
    for item in json.loads(Path("data/lessons.json").read_text(encoding="utf8")):
        if not re.fullmatch(r"lesson-[0-9]+\.json", item["file"]):
            raise ValueError(item["file"])
        files.append("data/" + item["file"])
        lesson = json.loads(Path(files[-1]).read_text(encoding="utf8"))
        for word in lesson["words"]:
            if word.get("image"):
                name = f"assets/vocabulary/lesson-{lesson['source']['lesson']:02}/{word['id']}.webp"
                if name != word["image"] or not re.fullmatch(
                    r"[a-z][a-z0-9_-]{1,79}", word["id"]
                ):
                    raise ValueError(word["id"])
                files.append(name)
    with ZipFile(destination, "w", ZIP_DEFLATED) as archive:
        for name in files:
            path = Path(name)
            if path.resolve() != Path.cwd() / name:
                raise ValueError(name)
            if name.endswith(".webp"):
                archive.write(path, name)
                continue
            text = path.read_text(encoding="utf8")
            if name in ("index.html", "studio.js"):
                for key in ("boya_custom_lessons_v1", "boya_studio_v2", "boya_dark"):
                    text = text.replace(key, "preview_" + key)
            if name == "index.html":
                text = text.replace(
                    "<title>", '<link rel="icon" href="data:,"><title>Preview · '
                )
                text = text.replace(
                    '<body inert class="antialiased min-h-screen flex flex-col">',
                    '<body inert class="antialiased min-h-screen flex flex-col"><div style="text-align:center;background:#115e59;color:white;padding:4px">Preview · Dữ liệu thử nghiệm lưu riêng trên thiết bị</div>',
                )
            if name == "catalog.js":
                text = text.replace(
                    '!location.hostname.endsWith(".github.io")', "false"
                )
            archive.writestr(name, text)


if __name__ == "__main__":
    build("Boya-vocabulary-preview.zip")
