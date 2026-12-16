"""Integration tests run in temporary profiles with a disposable SQLite database."""

import io, json, os, secrets, socket, subprocess, sys, tempfile, time, unittest
from pathlib import Path
from urllib.request import urlopen
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFont
from docx import Document
import pymupdf


class Studio(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        cls.token = secrets.token_hex(32)
        with socket.socket() as sock:
            sock.bind(("127.0.0.1", 0))
            port = sock.getsockname()[1]
        cls.base = f"http://127.0.0.1:{port}"
        cls.proc = subprocess.Popen(
            [
                sys.executable,
                "-m",
                "uvicorn",
                "server:app",
                "--port",
                str(port),
                "--log-level",
                "warning",
            ],
            env=dict(
                os.environ,
                STUDIO_TOKEN=cls.token,
                OPENAI_API_KEY="",
                STUDIO_DB=cls.tmp.name + "/test.sqlite",
            ),
        )
        cls.addClassCleanup(cls.tmp.cleanup)
        cls.addClassCleanup(cls.proc.wait, 10)
        cls.addClassCleanup(cls.proc.terminate)
        for _ in range(100):
            try:
                urlopen(cls.base).close()
                break
            except OSError:
                time.sleep(0.1)
        cls.p = sync_playwright().start()
        cls.addClassCleanup(cls.p.stop)
        cls.browser = cls.p.chromium.launch(executable_path="/usr/bin/chromium")
        cls.addClassCleanup(cls.browser.close)

    def setUp(self):
        for path in Path(self.tmp.name).glob("test.sqlite*"):
            path.unlink()
        self.errors = []
        self.t = self.page()

    def page(self):
        t = self.browser.new_page()
        self.addCleanup(t.close)
        t.set_default_timeout(4000)
        t.on("pageerror", lambda err: self.errors.append(str(err)))
        t.on(
            "dialog",
            lambda d: d.accept(self.token) if d.type == "prompt" else d.accept(),
        )
        t.goto(self.base)
        t.wait_for_selector("body[data-services=checked]")
        return t

    def tearDown(self):
        self.assertEqual(self.errors, [])

    def test_original(self):
        t = self.t
        self.assertEqual(t.locator("#vocabListContainer>div").count(), 26)
        self.assertEqual(t.locator("#vocabListContainer details").count(), 26)
        t.fill("#globalSearchInput", "商场")
        self.assertEqual(t.locator("#vocabListContainer>div").count(), 1)
        t.fill("#globalSearchInput", "<img src=x onerror=alert(1)>")
        self.assertEqual(t.locator("img").count(), 0)
        t.fill("#globalSearchInput", "")
        t.locator('[title="Luyện phát âm"]').first.click()
        t.click("#pronTabS")
        t.evaluate("closePron()")
        t.click("#tabPracticeBtn")
        for i in range(2):
            t.locator("#exTypeBar button").nth(i).click()
            if i:
                t.check("#maskPin")
                self.assertFalse(t.locator("#optBtn_0 [data-pin]").is_visible())
            t.click("#optBtn_0")
            self.assertTrue(t.inner_text("#feedbackBox"))
            if i:
                self.assertTrue(t.locator("#optBtn_0 [data-pin]").is_visible())
            self.assertEqual(
                t.evaluate(
                    "record(current().words.find(w=>w.word===cur()[1].focus)).ok"
                ),
                1,
            )
        t.locator("#exTypeBar button").nth(2).click()
        for s in ["中国菜里", "不仅", "有很多种", "素菜", "而且", "做法也特别多"]:
            t.get_by_role("button", name=s, exact=True).click()
        t.click('[onclick="checkSentenceOrder()"]')
        self.assertIn("Tuyệt", t.inner_text("#sentenceFeedback"))
        t.locator("#exTypeBar button").nth(3).click()
        t.fill("#translationInput", t.evaluate("cur()[1].sampleCn"))
        t.click('[onclick="checkTranslationAnswer()"]')
        self.assertIn("Chính xác", t.inner_text("#translationFeedback"))

    def test_review(self):
        t = self.t
        t.set_viewport_size({"width": 375, "height": 812})
        self.assertEqual(t.evaluate("document.body.scrollWidth"), 375)
        t.click("#theme")
        t.reload()
        t.evaluate("window.studioReady")
        self.assertTrue(
            t.evaluate("document.documentElement.classList.contains('dark')")
        )
        t.click("#study")
        self.assertFalse(t.is_visible("#pinHint"))
        t.uncheck("#noPin")
        self.assertTrue(t.is_visible("#pinHint"))
        t.click("#reveal")
        t.click("#miss")
        t.select_option("#scope", "errors")
        self.assertEqual(t.inner_text("#task strong"), "商场")
        for k in ["gap", "listen", "translate", "reverse"]:
            t.select_option("#kind", k)
            t.fill("#response", "商场")
            t.click("#reveal")
            self.assertIn("shāngchǎng", t.inner_text("#result"))
            if k in ["gap", "listen"]:
                self.assertIn("Chính xác", t.inner_text("#result"))
                t.click("#next")
            else:
                t.click("#known")
        t.reload()
        t.evaluate("window.studioReady")
        self.assertEqual(t.evaluate("record(current().words[0]).ok"), 4)
        t.click("#study")
        t.select_option("#scope", "due")
        self.assertNotEqual(t.inner_text("#task strong"), "商场")

    def test_import(self):
        t = self.t
        old = json.dumps(
            [
                dict(
                    id=2,
                    title="Cũ",
                    level="",
                    words=[dict(word="旧", meaning="cũ", pinyin="jiù")],
                    exercises=[],
                )
            ]
        )
        t.evaluate("s=>localStorage.setItem(CUSTOM_KEY,s)", old)
        t.reload()
        t.evaluate("window.studioReady")
        for ext, data in [
            ("txt", "你好|nǐ hǎo|xin chào\n你好|nǐ hǎo|xin chào\n旧|jiù|cũ"),
            ("csv", '茶,chá,"trà, chè"'),
            ("json", '[{"word":"水","pinyin":"shuǐ","meaning":"nước"}]'),
        ]:
            t.evaluate("openImportModal()")
            t.set_input_files(
                "#importModal input[type=file]",
                dict(name="Bài." + ext, mimeType="text/plain", buffer=data.encode()),
            )
            t.wait_for_function(
                "document.querySelector('#rawVocabInput').value.length>0"
            )
            t.click('[onclick="processImportedLesson()"]')
            self.assertEqual(t.evaluate("current().words.length"), 1)
        t.click("#manage")
        t.fill("#name", "Sửa")
        t.click("#rename")
        t.click("#manage")
        t.click("#add")
        for k, v in dict(word="饭", pinyin="fàn", meaning="cơm").items():
            t.fill("#f_" + k, v)
        t.click("#apply")
        t.click("#manage")
        t.click("#edit1")
        t.fill("#f_meaning", "bữa cơm")
        t.click("#apply")
        self.assertEqual(t.evaluate("current().words[1].meaning"), "bữa cơm")
        t.click("#manage")
        t.click("#edit1")
        t.click("#remove")
        with t.expect_download() as dl:
            t.click("#backup")
        t.click("#manage")
        t.click("#delete")
        self.assertEqual(t.evaluate("lessons.length"), 7)
        t.set_input_files("#restore", dl.value.path())
        t.wait_for_function("lessons.length===8")
        self.assertEqual(t.evaluate("localStorage.getItem(CUSTOM_KEY)"), old)

    def test_sync(self):
        t = self.t
        u = self.page()
        t.click("#study")
        t.click("#reveal")
        t.click("#known")
        t.keyboard.press("Escape")
        t.click("#cloud")
        t.click("#push")
        t.wait_for_selector("text=Đã lưu phiên bản")
        u.click("#cloud")
        u.click("#push")
        u.wait_for_selector("text=Bản trên máy chủ đã thay đổi")
        u.click("#pull")
        u.wait_for_function("record(current().words[0]).ok===1")
        t.keyboard.press("Escape")
        self.assertTrue(t.is_disabled("#assistant"))
        self.assertIn("chưa cấu hình", t.inner_text("#assistant"))
        self.assertEqual(t.request.post(self.base + "/api/read").status, 401)

    def test_documents(self):
        def extract(b):
            r = self.t.request.post(
                self.base + "/api/extract",
                data=b,
                headers={"Authorization": "Bearer " + self.token, "X-Studio": "2"},
            )
            self.assertTrue(r.ok, r.text())
            return r.json()["result"]

        d = Document()
        d.add_paragraph("学习|xué xí|học")
        b = io.BytesIO()
        d.save(b)
        self.assertIn("学习|xué xí|học", extract(b.getvalue()))
        with pymupdf.open() as doc:
            doc.new_page().insert_text((40, 40), "学习", fontname="china-s")
            self.assertIn("学习|xué xí", extract(doc.tobytes()))
        im = Image.new("RGB", (600, 130), "white")
        ImageDraw.Draw(im).text(
            (10, 5),
            "学习",
            font=ImageFont.truetype(
                "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc", 75, index=2
            ),
            fill="black",
        )
        for fmt in ["PNG", "PDF"]:
            b = io.BytesIO()
            im.save(b, fmt)
            self.assertIn("学习|xué xí", extract(b.getvalue()))

    def test_safeguards(self):
        t = self.t
        t.evaluate("openImportModal()")
        for line in ("商场|shāngchǎng|trùng", "测试|cèshì|<script>", "[{}]"):
            t.fill("#rawVocabInput", line)
            t.click('[onclick="processImportedLesson()"]')
            self.assertEqual(t.evaluate("lessons.length"), 4)
            self.assertTrue(t.is_visible("#importModal"))
        t.evaluate("closeImportModal()")
        t.click("#manage")
        t.fill("#name", "Changed")
        t.click("#rename")
        t.click("#manage")
        t.click("#undo")
        self.assertEqual(
            t.evaluate("current().title"), t.evaluate("catalog.get('boya-01').title")
        )
        t.evaluate("localStorage.setItem(KEY,'corrupt')")
        t.reload()
        t.evaluate("window.studioReady")
        self.assertTrue(t.evaluate("locked"))
        self.assertEqual(t.evaluate("localStorage.getItem(KEY)"), "corrupt")

    def test_ai_disabled(self):
        for action in ["lesson", "quiz", "explain", "correct"]:
            r = self.t.request.post(
                self.base + "/api/ai",
                data=dict(action=action, text="学习"),
                headers={"X-Studio": "2", "Authorization": "Bearer " + self.token},
            )
            self.assertEqual(r.status, 503)
            self.assertIn("OPENAI_API_KEY", r.json()["error"])
        self.assertEqual(self.t.request.get(self.base + "/server.py").status, 404)

    def test_mobile_import(self):
        t = self.t
        t.set_viewport_size({"width": 390, "height": 844})
        t.locator("header button:visible").first.click()
        d = Document()
        d.add_paragraph("学习|xué xí|học")
        b = io.BytesIO()
        d.save(b)
        t.set_input_files(
            "#importModal input[type=file]",
            dict(
                name="Học.docx",
                mimeType="application/octet-stream",
                buffer=b.getvalue(),
            ),
        )
        t.wait_for_function(
            "document.querySelector('#rawVocabInput').value.includes('学习')"
        )
        t.click('[onclick="processImportedLesson()"]')
        self.assertEqual(t.evaluate("current().words[0].meaning"), "học")
        self.assertEqual(t.evaluate("document.body.scrollWidth"), 390)

    def test_diary_mobile(self):
        t = self.t
        t.set_viewport_size({"width": 430, "height": 932})
        self.assertEqual(t.evaluate("document.body.scrollWidth"), 430)
        self.assertTrue(
            t.evaluate("current().words.every(w=>w.examplePinyin && w.uses.length>=2)")
        )
        self.assertNotEqual(
            t.locator("#study").evaluate("el=>getComputedStyle(el).backgroundColor"),
            "rgb(255, 255, 255)",
        )
        t.click("#published")
        t.click("#go-boya-02")
        expected = "头 入学 手续 痛苦 预习 锻炼 收获 首先 准确 明白 题 尤其 填 阅读 老（是） 不少 同时 熟悉 环境 适应 想象 网 交通 逛 例如 砍价 国际 必要 交流 ……通".split()
        self.assertEqual(t.evaluate("current().words.map(w=>w.word)"), expected)
        self.assertEqual(t.locator(".usage-note").count(), 60)
        t.locator("summary").first.click()
        self.assertEqual(t.evaluate("document.body.scrollWidth"), 430)
        self.assertEqual(
            t.evaluate(
                "lessons.flatMap(l=>l.words).flatMap(w=>w.uses).flatMap(u=>u.examples).length"
            ),
            429,
        )
        self.assertTrue(
            t.evaluate("current().words.every(w=>w.exampleCn.includes(stripW(w.word)))")
        )
        t.click("#tabPracticeBtn")
        for i in range(4):
            t.locator("#exTypeBar button").nth(i).click()
            self.assertTrue(t.evaluate("cur()[0].length>0"))
        self.assertEqual(t.evaluate("cur()[0].length"), 30)
        t.fill("#translationInput", t.evaluate("cur()[1].sampleCn"))
        t.click('[onclick="checkTranslationAnswer()"]')
        self.assertIn("Chính xác", t.inner_text("#translationFeedback"))
        self.assertEqual(t.evaluate("document.body.scrollWidth"), 430)
        t.reload()
        t.evaluate("window.studioReady")
        t.locator("#lessonTabsContainer button").nth(1).click()
        self.assertEqual(t.evaluate("current().exercises.length"), 30)
        self.assertEqual(t.evaluate("record(current().words[0]).ok"), 1)
        t.click("#cloud")
        t.click("#push")
        t.wait_for_selector("text=Đã lưu phiên bản")
        second = self.page()
        second.click("#cloud")
        second.click("#pull")
        second.wait_for_function("state.records['boya-02-w001']?.ok===1")
        self.assertEqual(second.evaluate("lessons[1].words[29].uses.length"), 2)
        self.assertEqual(second.evaluate("lessons[1].exercises.length"), 30)

    def test_rich_import(self):
        t = self.t
        t.evaluate("openImportModal()")
        obj = json.loads(Path("templates/lesson-template.json").read_text())
        for field in ["pinyin", "cn", "vi"]:
            bad = json.loads(json.dumps(obj))
            del bad["words"][0]["uses"][0]["examples"][1][field]
            t.fill("#rawVocabInput", json.dumps(bad))
            t.click('[onclick="processImportedLesson()"]')
            self.assertEqual(t.evaluate("lessons.length"), 4)
        t.set_input_files(
            "#importModal input[type=file]",
            str(Path("templates/lesson-template.json").resolve()),
        )
        t.wait_for_function(
            "document.querySelector('#newLessonTitle').value.includes('Ghi chép')"
        )
        t.click("#previewRows")
        self.assertIn("日记", t.inner_text("#reviewRows"))
        t.click('[onclick="processImportedLesson()"]')
        self.assertEqual(t.evaluate("current().words[0].uses"), obj["words"][0]["uses"])
        t.click("#tabPracticeBtn")
        for i in [0, 1]:
            t.locator("#exTypeBar button").nth(i).click()
            t.click("#optBtn_0")
            self.assertIn("Chính xác", t.inner_text("#feedbackBox"))
        t.locator("#exTypeBar button").nth(2).click()
        for word in ["我", "写", "日记"]:
            t.get_by_role("button", name=word, exact=True).click()
        t.click('[onclick="checkSentenceOrder()"]')
        self.assertIn("Wǒ xiě rìjì", t.inner_text("#sentenceFeedback"))
        with t.expect_download() as dl:
            t.click("#backup")
        t.click("#manage")
        t.click("#delete")
        t.set_input_files("#restore", dl.value.path())
        t.wait_for_function("lessons.length===5")
        self.assertEqual(
            t.evaluate("lessons[4].exercises[0].answer.pinyin"),
            obj["exercises"][0]["answer"]["pinyin"],
        )

    @unittest.skipUnless(os.getenv("BOYA_PDF"), "Provide BOYA_PDF for the real scan")
    def test_real_scan(self):
        t = self.t
        t.evaluate("openImportModal()")
        t.click("#pages2")
        t.set_input_files("#importModal input[type=file]", os.environ["BOYA_PDF"])
        t.wait_for_function(
            "document.querySelector('#ocrInfo').textContent.includes('27–29')",
            timeout=160000,
        )
        raw = t.input_value("#rawVocabInput")
        for term in ["入学", "首先", "交流"]:
            self.assertIn(term, raw)
        t.fill("#rawVocabInput", "入学|rù xué|nhập học")
        t.click("#previewRows")
        self.assertIn("1 mục", t.inner_text("#reviewRows"))
        self.assertEqual(t.evaluate("lessons.length"), 4)

    def test_range_and_permissions(self):
        with pymupdf.open() as doc:
            for _ in range(22):
                doc.new_page()
            data = doc.tobytes()
        for span in [
            "start=0&end=2",
            "start=1&end=21",
            "start=2&end=1",
            "start=23&end=23",
        ]:
            r = self.t.request.post(
                self.base + "/api/extract?" + span,
                data=data,
                headers={"Authorization": "Bearer " + self.token, "X-Studio": "2"},
            )
            self.assertEqual(r.status, 422)
        for path in ["setup.bat", "start.bat", ".env", ".git/config", "test.sqlite"]:
            self.assertEqual(self.t.request.get(self.base + "/" + path).status, 404)

    def test_prior_v2(self):
        t = self.t
        t.evaluate("""()=>{
          const old=structuredClone(state)
          old.lessons=old.lessons.slice(0,2) // before lesson 3 was published
          for(const l of old.lessons){delete l.key;delete l.edited;delete l.lessonId}
          for(const w of old.lessons[0].words){delete w.uses;delete w.id}
          old.lessons[0].words[3].examplePinyin=""
          old.lessons[0].words[1].meaning="Ghi chú riêng"
          old.records["商场"]={level:1,ok:1,wrong:0,due:2000000000000}
          localStorage.setItem(KEY,JSON.stringify(old))
        }""")
        t.reload()
        t.evaluate("window.studioReady")
        self.assertEqual(t.evaluate("current().words[1].meaning"), "Ghi chú riêng")
        self.assertTrue(t.evaluate("current().words[3].examplePinyin"))
        self.assertEqual(t.evaluate("current().words[3].uses.length"), 2)
        self.assertEqual(t.evaluate("state.records['boya-01-w001'].ok"), 1)
