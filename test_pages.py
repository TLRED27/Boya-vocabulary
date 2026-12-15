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
            "practice.js",
        ]:
            shutil.copy(f, self.root / f)
        for folder in ["data", "schemas", "templates"]:
            shutil.copytree(folder, self.root / folder)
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
        data = json.loads(Path("templates/lesson-template.json").read_text())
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
        index = self.root / "data/lessons.json"
        manifest = json.loads(index.read_text())
        template = json.loads(Path("templates/lesson-template.json").read_text())
        manifest.append(
            dict(
                id=template["lessonId"], file="lesson-new.json", title=template["title"]
            )
        )
        shutil.copy(
            "templates/lesson-template.json", self.root / "data/lesson-new.json"
        )
        keys = [item["id"] for item in manifest]
        second = self.root / "data/lesson-02.json"
        doc = json.loads(second.read_text())
        doc["title"] = manifest[1]["title"] = "Bài 2 cập nhật"
        index.write_text(json.dumps(manifest))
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
        schema = json.loads(Path("schemas/lesson.schema.json").read_text())
        jsonschema.Draft202012Validator.check_schema(schema)
        for path in [
            Path("templates/lesson-template.json"),
            *Path("data").glob("lesson-*.json"),
        ]:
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
            data = json.loads(Path("templates/lesson-template.json").read_text())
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
                data["exercises"][1]["answer"]["cn"] = "学习"
            if kind == "focus":
                data["exercises"][0]["related"] = ["unknown"]
            t.fill("#rawVocabInput", json.dumps(data))
            t.click('[onclick="processImportedLesson()"]')
            self.assertTrue(t.is_visible("#importModal"))
            self.assertIsNone(t.evaluate("localStorage.getItem(KEY)"))

    def test_invalid_publication_keeps_progress(self):
        t = self.t
        t.evaluate("grade(current().words[0],true)")
        before = t.evaluate("localStorage.getItem(KEY)")
        folder = self.root / "data"
        index = folder / "lesson-02.json"
        original = index.read_text()
        doc = json.loads(original)
        doc["words"][1]["word"] = "商场"
        index.write_text(json.dumps(doc))
        t.reload()
        t.evaluate("studioReady")
        self.assertIn("trùng từ", t.inner_text("#loading"))
        self.assertEqual(t.evaluate("localStorage.getItem(KEY)"), before)
        index.write_text(original)
        t.reload()
        t.evaluate("studioReady")
        self.assertEqual(t.evaluate("record(current().words[0]).ok"), 1)

    def test_drills(self):
        t = self.t
        for lesson in [1, 2]:
            t.evaluate("id=>selectLesson(id)", lesson)
            self.assertTrue(
                t.evaluate(
                    'Object.keys(drillNames).every(type=>drillPool(type,"auto").length>0)'
                )
            )
            t.locator("summary").first.click()
            self.assertIn("Cụm từ", t.locator("details").first.inner_text())
            self.assertIn("Phân biệt", t.locator("details").first.inner_text())
        t.evaluate("openImportModal()")
        t.fill("#rawVocabInput", Path("templates/lesson-template.json").read_text())
        t.click('[onclick="processImportedLesson()"]')
        t.click("#drills")
        t.select_option("#drillSource", "authored")
        tasks = json.loads(Path("templates/lesson-template.json").read_text())[
            "exercises"
        ]
        self.assertEqual(len(set(q["type"] for q in tasks)), 11)
        for q in tasks:
            kind = q["type"]
            t.select_option("#drillType", kind)
            self.assertEqual(t.inner_text("#drillResult"), "")
            if "options" in q:
                answer = next(
                    i
                    for i, o in enumerate(q["options"])
                    if o["cn"] == q["answer"]["cn"]
                )
                t.click("#choice" + str(answer))
            else:
                if "parts" in q:
                    for part in q["parts"]:
                        t.locator("#drillInput").get_by_role(
                            "button", name=part["cn"], exact=True
                        ).click()
                else:
                    if kind == "dictation":
                        self.assertNotIn(q["answer"]["cn"], t.inner_text("#drillTask"))
                    field = {"pinyin": "pinyin", "zh_vi": "vi"}.get(kind, "cn")
                    t.fill("#written", q["answer"][field])
                t.click("#markDrill")
            self.assertIn("Chính xác", t.inner_text("#drillResult"), kind)
            self.assertIn(q["answer"]["pinyin"], t.inner_text("#drillResult"))
        self.assertEqual(t.evaluate("record(current().words[0]).ok"), 11)

    def test_update_and_export(self):
        t = self.t
        t.evaluate("grade(current().words[0],true)")
        before = t.evaluate("record(current().words[0])")
        data = json.loads(Path("data/lesson-01.json").read_text())
        data["words"][0]["word"] = "商场（测试）"
        t.evaluate("openImportModal()")
        t.fill("#rawVocabInput", json.dumps(data))
        t.click('[onclick="processImportedLesson()"]')
        self.assertTrue(t.is_visible("#importModal"))
        t.click("#previewRows")
        self.assertIn("Giữ 26 ID", t.inner_text("#reviewRows"))
        t.click("#updateImport")
        t.reload()
        t.evaluate("studioReady")
        self.assertEqual(
            t.evaluate("current().words[0].word"), data["words"][0]["word"]
        )
        self.assertEqual(t.evaluate("record(current().words[0])"), before)
        t.click("#manage")
        with t.expect_download() as dl:
            t.click("#exportLesson")
        exported = json.loads(dl.value.path().read_text())
        jsonschema.validate(
            exported, json.loads(Path("schemas/lesson.schema.json").read_text())
        )
        self.assertEqual(exported["exercises"], data["exercises"])
        self.assertEqual(
            exported["words"][10]["mistakes"], data["words"][10]["mistakes"]
        )
        self.assertEqual(exported["words"][0]["uses"], data["words"][0]["uses"])

    def test_local_then_published(self):
        t = self.t
        source = Path("templates/lesson-template.json")
        doc = json.loads(source.read_text())
        t.evaluate("openImportModal()")
        t.fill("#rawVocabInput", source.read_text())
        t.click('[onclick="processImportedLesson()"]')
        t.evaluate("grade(current().words[0],false)")
        first = t.evaluate("record(current().words[0])")
        doc["title"] = "Đã phát hành"
        folder = self.root / "data"
        (folder / "lesson-03.json").write_text(json.dumps(doc))
        manifest = folder / "lessons.json"
        manifest.write_text(
            json.dumps(
                json.loads(manifest.read_text())
                + [dict(id=doc["lessonId"], file="lesson-03.json", title=doc["title"])]
            )
        )
        for _ in range(2):
            t.reload()
            t.evaluate("studioReady")
            self.assertEqual(t.evaluate("lessons.length"), 3)
            self.assertEqual(t.evaluate("lessons[2].title"), doc["title"])
            self.assertEqual(t.evaluate("record(lessons[2].words[0])"), first)
        t.click("#published")
        t.click("#private-sample-01")
        self.assertIn("Ghi chép", t.evaluate("current().title"))
        self.assertEqual(t.evaluate("record(current().words[0])"), first)
        t.click("#published")
        t.click("#reset-sample-01")
        self.assertEqual(t.evaluate("current().title"), doc["title"])

    def test_desktop_autogenerated_and_source(self):
        t = self.t
        t.set_viewport_size({"width": 1440, "height": 900})
        for i in [0, 1]:
            t.locator("#lessonTabsContainer button").nth(i).click()
            self.assertIn("·", t.inner_text("#scopeDescription"))
            self.assertEqual(t.evaluate("document.body.scrollWidth"), 1440)
            t.click("#drills")
            t.select_option("#drillSource", "auto")
            for kind in t.evaluate("Object.keys(drillNames)"):
                t.select_option("#drillType", kind)
                self.assertTrue(t.locator("#drillInput").is_visible(), kind)
                self.assertEqual(t.inner_text("#drillResult"), "")
            t.select_option("#drillType", "pinyin")
            t.fill("#written", t.evaluate("current().words[0].pinyin"))
            t.click("#markDrill")
            self.assertIn("Chính xác", t.inner_text("#drillResult"))
            t.keyboard.press("Escape")
        t.set_viewport_size({"width": 430, "height": 932})
        t.click("#drills")
        self.assertTrue(
            t.evaluate(
                "document.querySelector('#panel').scrollWidth<=document.querySelector('#panel').clientWidth"
            )
        )

    def test_prior_format_and_invalid_utf8(self):
        t = self.t
        t.evaluate("openImportModal()")
        t.set_input_files(
            "#upload",
            dict(
                name="invalid.json",
                mimeType="application/json",
                buffer=bytes([255, 255]),
            ),
        )
        t.wait_for_function(
            "document.querySelector('#importHint').textContent.includes('UTF-8')"
        )
        legacy = {
            "format": "boya-2",
            "title": "Bản trước",
            "words": [
                {
                    "word": "日记",
                    "pos": "Danh từ",
                    "meaning": "nhật ký",
                    "pinyin": "rìjì",
                    "core": "Ghi lại theo ngày.",
                    "uses": json.loads(
                        Path("templates/lesson-template.json").read_text()
                    )["words"][0]["uses"],
                }
            ],
            "exercises": [],
        }
        t.fill("#rawVocabInput", json.dumps(legacy))
        t.click('[onclick="processImportedLesson()"]')
        self.assertEqual(t.evaluate("current().title"), legacy["title"])
        t.evaluate("grade(current().words[0],true)")
        saved = t.evaluate("current().words[0].id")
        t.reload()
        t.evaluate("studioReady")
        self.assertEqual(t.evaluate("lessons[2].words[0].id"), saved)
        self.assertEqual(t.evaluate("record(lessons[2].words[0]).ok"), 1)
