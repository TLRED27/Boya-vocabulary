"""Static distribution tests. No FastAPI, OCR, database or API credentials."""

import functools
import http.server
import json
import shutil
import tempfile
import threading
import unittest
from pathlib import Path

import jsonschema
from playwright.sync_api import sync_playwright


class StaticHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


class Pages(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.root = Path(directory.name) / "Boya-vocabulary"
        self.root.mkdir()
        for f in [
            "index.html",
            "studio.css",
            "tailwind.css",
            "studio.js",
            "catalog.js",
            "lesson.schema.json",
            "example.json",
        ]:
            shutil.copy(f, self.root / f)
        shutil.copytree("lessons", self.root / "lessons")
        server = http.server.ThreadingHTTPServer(
            ("127.0.0.1", 0), functools.partial(StaticHandler, directory=directory.name)
        )
        threading.Thread(target=server.serve_forever, daemon=True).start()
        self.addCleanup(server.server_close)
        self.addCleanup(server.shutdown)
        pw = sync_playwright().start()
        self.addCleanup(pw.stop)
        self.browser = pw.chromium.launch(executable_path="/usr/bin/chromium")
        self.addCleanup(self.browser.close)
        self.url = f"http://127.0.0.1:{server.server_port}/Boya-vocabulary/"
        self.errors = []
        self.posts = []
        self.t = self.page()

    def page(self):
        t = self.browser.new_page(viewport={"width": 430, "height": 932})
        t.set_default_timeout(5000)
        t.on("pageerror", lambda e: self.errors.append(str(e)))
        t.on(
            "request", lambda r: self.posts.append(r.url) if r.method != "GET" else None
        )
        t.on("dialog", lambda d: d.accept())
        t.goto(self.url)
        t.wait_for_selector("body[data-services=checked]")
        return t

    def tearDown(self):
        self.assertEqual(self.errors, [])
        self.assertEqual(self.posts, [])

    def test_static_and_auto(self):
        t = self.t
        for selector in ["#assistant", "#cloud", "#aiImport"]:
            self.assertTrue(t.is_disabled(selector))
        self.assertEqual(t.evaluate("document.body.scrollWidth"), 430)
        self.assertEqual(t.evaluate("lessons.map(l=>l.words.length)"), [26, 30])
        t.evaluate("openImportModal()")
        self.assertFalse(t.is_visible("#pdfOptions"))
        data = json.loads(Path("example.json").read_text())
        del data["exercises"]
        t.fill("#rawVocabInput", json.dumps(data))
        t.click('[onclick="processImportedLesson()"]')
        self.assertEqual(t.evaluate("current().title"), data["title"])
        for typ in ["context", "collocation", "translation", "sentence"]:
            self.assertGreater(t.evaluate("type=>buildPool(2,type).length", typ), 0)
        t.reload()
        t.evaluate("studioReady")
        self.assertEqual(t.evaluate("lessons.length"), 3)
        with t.expect_download() as dl:
            t.click("#backup")
        backup = json.loads(dl.value.path().read_text())
        self.assertEqual([len(l["words"]) for l in backup["lessons"]], [26, 30, 1])
        self.assertEqual(self.page().evaluate("lessons.length"), 2)

    def test_publication(self):
        t = self.t
        t.click("#study")
        t.click("#reveal")
        t.click("#known")
        t.keyboard.press("Escape")
        t.click("#manage")
        t.fill("#name", "Riêng")
        t.click("#rename")
        self.assertTrue(
            t.evaluate(
                "JSON.parse(localStorage.getItem(KEY)).lessons[1].edited===false"
            )
        )
        index = self.root / "lessons/index.json"
        keys = json.loads(index.read_text())
        keys.append("new")
        shutil.copy("example.json", self.root / "lessons/new.json")
        index.write_text(json.dumps(keys))
        second = self.root / "lessons/boya-02.json"
        doc = json.loads(second.read_text())
        doc["title"] = "Bài 2 cập nhật"
        second.write_text(json.dumps(doc))
        t.reload()
        t.evaluate("studioReady")
        self.assertEqual(t.evaluate("lessons.map(l=>l.key)"), keys)
        self.assertEqual(t.evaluate("current().title"), "Riêng")
        self.assertEqual(t.evaluate("lessons[1].title"), "Bài 2 cập nhật")
        self.assertIn("Bài 2 cập nhật", t.inner_text("#lessonTabsContainer"))
        self.assertEqual(t.evaluate("record(current().words[0]).ok"), 1)
        other = self.page()
        self.assertEqual(other.evaluate("lessons.map(l=>l.key)"), keys)
        self.assertNotEqual(other.evaluate("current().title"), "Riêng")
        self.assertEqual(other.evaluate("record(current().words[0]).ok"), 0)
        t.click("#manage")
        t.click("#delete")
        t.reload()
        t.evaluate("studioReady")
        self.assertEqual(t.evaluate("lessons.length"), 2)
        t.click("#published")
        t.click("#go-boya-01")
        self.assertEqual(t.evaluate("record(current().words[0]).ok"), 1)
        self.assertEqual(t.evaluate("lessons.length"), 3)

    def test_schema_and_errors(self):
        schema = json.loads(Path("lesson.schema.json").read_text())
        jsonschema.Draft202012Validator.check_schema(schema)
        for path in [Path("example.json"), *Path("lessons").glob("boya-*.json")]:
            jsonschema.validate(json.loads(path.read_text()), schema)
        t = self.t
        t.evaluate("openImportModal()")
        for kind in [
            "missing",
            "duplicate",
            "wrong",
            "typo",
            "invalid-answer",
            "focus",
        ]:
            data = json.loads(Path("example.json").read_text())
            w = data["words"][0]
            if kind == "missing":
                del w["core"]
            if kind == "duplicate":
                data["words"].append(w)
            if kind == "wrong":
                w["meaning"] = 100
            if kind == "typo":
                w["pinying"] = "rìjì"
            if kind == "invalid-answer":
                data["exercises"][1]["options"][1]["correct"] = True
            if kind == "focus":
                data["exercises"][0]["focus"] = "学习"
            t.fill("#rawVocabInput", json.dumps(data))
            t.click('[onclick="processImportedLesson()"]')
            self.assertTrue(t.is_visible("#importModal"))
            self.assertIsNone(t.evaluate("localStorage.getItem(KEY)"))

    def test_invalid_publication_keeps_progress(self):
        t = self.t
        t.evaluate("grade(current().words[0],true)")
        before = t.evaluate("localStorage.getItem(KEY)")
        folder = self.root / "lessons"
        shutil.copy(folder / "boya-01.json", folder / "duplicate.json")
        index = folder / "index.json"
        original = index.read_text()
        index.write_text(json.dumps(json.loads(original) + ["duplicate"]))
        t.reload()
        t.evaluate("studioReady")
        self.assertIn("trùng từ", t.inner_text("#loading"))
        self.assertEqual(t.evaluate("localStorage.getItem(KEY)"), before)
        index.write_text(original)
        t.reload()
        t.evaluate("studioReady")
        self.assertEqual(t.evaluate("record(current().words[0]).ok"), 1)
