import json
from pathlib import Path
import shutil
import tempfile
import unittest
from zipfile import ZipFile

from PIL import Image

from build_preview import build
from vocabulary_images import inspect_images


class Illustrations(unittest.TestCase):
    def test_manifest_and_preview(self):
        report = inspect_images()
        self.assertEqual(
            report,
            json.loads(Path("assets/vocabulary/image-manifest.json").read_text()),
        )
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "site.zip"
            build(out)
            with ZipFile(out) as bundle:
                for item in report["items"]:
                    file = item["file"]
                    if item["status"] == "ready":
                        self.assertEqual(bundle.read(file), Path(file).read_bytes())
                    else:
                        self.assertNotIn(file, bundle.namelist())

    def test_bad_assets(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            for folder in ["assets", "data"]:
                shutil.copytree(folder, root / folder)
            a, b, *_ = sorted(root.glob("assets/vocabulary/*/*.webp"))
            original = a.read_bytes()
            a.unlink()
            with self.assertRaises(ValueError):
                inspect_images(root)
            for data in [b.read_bytes(), b"x" * 80001, b"invalid"]:
                a.write_bytes(data)
                with self.assertRaises((ValueError, OSError)):
                    inspect_images(root)
            Image.new("RGB", (320, 180)).save(a)
            with self.assertRaises(ValueError):
                inspect_images(root)
            a.write_bytes(original)
            (a.parent / "unknown.webp").write_bytes(original)
            with self.assertRaises(ValueError):
                inspect_images(root)
