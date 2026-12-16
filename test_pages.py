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
            "speech.js",
            "speaking.js",
            "illustrations.js",
        ]:
            shutil.copy(f, self.root / f)
        for folder in ["data", "schemas", "templates", "assets"]:
            shutil.copytree(folder, self.root / folder)
        server = http.server.ThreadingHTTPServer(
            ("127.0.0.1", 0), functools.partial(StaticHandler, directory=directory.name)
        )
        threading.Thread(target=server.serve_forever, daemon=True).start()
        self.addCleanup(server.server_close)
        self.addCleanup(server.shutdown)
        pw = sync_playwright().start()
        self.pw = pw
        self.addCleanup(pw.stop)
        self.browser = pw.chromium.launch(executable_path="/usr/bin/chromium")
        self.addCleanup(self.browser.close)
        self.url = f"http://127.0.0.1:{server.server_port}/Boya-vocabulary/"
        self.errors = []
        self.posts = []
        self.t = self.page()

    def page(self):
        t = self.browser.new_page(viewport={"width": 430, "height": 932})
        t.set_default_timeout(15000)
        t.on("pageerror", lambda e: self.errors.append(str(e)))
        t.on(
            "request", lambda r: self.posts.append(r.url) if r.method != "GET" else None
        )
        t.on("dialog", lambda d: d.accept())
        t.goto(self.url)
        t.evaluate("studioReady")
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
        self.assertEqual(t.evaluate("lessons.map(l=>l.words.length)"), [26, 30, 34, 26])
        t.evaluate("openImportModal()")
        self.assertFalse(t.is_visible("#pdfOptions"))
        data = json.loads(Path("templates/lesson-template.json").read_text())
        del data["exercises"]
        t.fill("#rawVocabInput", json.dumps(data))
        t.click('[onclick="processImportedLesson()"]')
        self.assertEqual(t.evaluate("current().title"), data["title"])
        for typ in ["context", "collocation", "translation", "sentence"]:
            self.assertGreater(t.evaluate("type=>buildPool(3,type).length", typ), 0)
        t.reload()
        t.evaluate("studioReady")
        self.assertEqual(t.evaluate("lessons.length"), 5)
        with t.expect_download() as dl:
            t.click("#backup")
        backup = json.loads(dl.value.path().read_text())
        self.assertEqual(
            [len(l["words"]) for l in backup["lessons"]], [26, 30, 34, 26, 1]
        )
        self.assertEqual(self.page().evaluate("lessons.length"), 4)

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
        self.assertEqual(t.evaluate("lessons.length"), 4)
        t.click("#published")
        t.click("#go-boya-01")
        self.assertEqual(t.evaluate("record(current().words[0]).ok"), 1)
        self.assertEqual(t.evaluate("lessons.length"), 5)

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
        t.evaluate("() => {window.calls=[];window.speakChinese=text=>calls.push(text)}")
        for lesson in [1, 2, 3, 4]:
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
                        t.click("#listenDrill")
                        self.assertEqual(
                            t.evaluate("calls.splice(0)"), [q["answer"]["cn"]]
                        )
                        self.assertNotIn(q["answer"]["cn"], t.inner_text("#drillTask"))
                    field = {"pinyin": "pinyin", "zh_vi": "vi"}.get(kind, "cn")
                    t.fill("#written", q["answer"][field])
                t.click("#markDrill")
            self.assertIn("Chính xác", t.inner_text("#drillResult"), kind)
            self.assertEqual(t.evaluate("calls"), [])
            self.assertEqual(t.locator("#hearAnswer").count(), 0)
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
        (folder / "lesson-next.json").write_text(json.dumps(doc))
        manifest = folder / "lessons.json"
        manifest.write_text(
            json.dumps(
                json.loads(manifest.read_text())
                + [
                    dict(
                        id=doc["lessonId"], file="lesson-next.json", title=doc["title"]
                    )
                ]
            )
        )
        for _ in range(2):
            t.reload()
            t.evaluate("studioReady")
            self.assertEqual(t.evaluate("lessons.length"), 5)
            self.assertEqual(t.evaluate("lessons[4].title"), doc["title"])
            self.assertEqual(t.evaluate("record(lessons[4].words[0])"), first)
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
        self.assertEqual(t.evaluate("lessons[4].words[0].id"), saved)
        self.assertEqual(t.evaluate("record(lessons[4].words[0]).ok"), 1)

    def test_icons(self):
        t = self.t
        for lesson, count in [(1, 26), (2, 30), (3, 34), (4, 26)]:
            t.evaluate("id=>selectLesson(id)", lesson)
            for _ in range(2):
                icons = t.locator('[title="Hình minh hoạ"]').all_text_contents()
                self.assertEqual(len(icons), count)
                self.assertFalse(set(icons) & {"❔", "📝", ""})
                t.click("#theme")
        t.evaluate("openImportModal()")
        t.fill("#rawVocabInput", "书 | shū | sách | | | | 📘")
        t.click('[onclick="processImportedLesson()"]')
        self.assertEqual(
            t.locator('[title="Hình minh hoạ"]').first.text_content(), "📘"
        )
        self.assertEqual(t.evaluate('emo({word:"商场",emoji:"🛒"})'), "🛒")
        self.assertEqual(t.evaluate('emo({word:"书",meaning:"sách"})'), "📚")

    def test_voice_events(self):
        # Synthetic browser events only. No acoustic accuracy assertions.
        t = self.t
        t.evaluate("""() => {
          window.SpeechRecognition=undefined;
          window.webkitSpeechRecognition=class {
            start(){window.last=this;this.onstart();this.onaudiostart()}
            stop(){this.onend()}
            abort(){}
          };
          selectLesson(2);openPron('头');
        }""")
        for (
            text
        ) in "头 题 好 书 去 看 买 学习 预习 复习 日记 图书馆 国际关系 我今天去买书。".split():
            self.assertIn("Văn bản khớp", t.evaluate("s=>voiceFeedback(s,[[s]])", text))
        self.assertEqual(
            t.evaluate('voiceNorm(" 頭，書買 學習預習復習日記。")'),
            "头书买学习预习复习日记",
        )
        self.assertIn("đồng âm", t.evaluate('voiceFeedback("书",[["输"]])'))
        t.click("#pronMic")
        self.assertEqual(t.evaluate("last.lang"), "zh-CN")
        t.evaluate(
            """last.onresult({results:[Object.assign([{transcript:'投'}],{isFinal:false})]})"""
        )
        self.assertIn("Tạm", t.inner_text("#pronResult"))
        t.evaluate(
            """last.onresult({results:[Object.assign([{transcript:'投'},{transcript:'頭。'}],{isFinal:true})]});last.onend()"""
        )
        self.assertIn("phương án khớp", t.inner_text("#voiceMatch"))
        self.assertEqual(t.inner_text("#matchPercent"), "0%")
        self.assertEqual(t.inner_text("#matchHeard"), "投")
        for (
            word
        ) in "头 题 书 好 去 看 买 预习 日记 图书馆 国际关系 我今天去买书。".split():
            self.assertEqual(t.evaluate("s=>textMatch(s,s)", word), 100)
        self.assertEqual(t.evaluate('textMatch("预习","复习")'), 50)
        self.assertIsNone(t.evaluate('textMatch("头"," 。")'))
        t.click("#pronMic")
        t.evaluate(
            """last.onresult({results:[Object.assign([{transcript:'頭'}],{isFinal:true}), [{transcript:' '}]]}); last.onend()"""
        )
        self.assertEqual(t.inner_text("#matchPercent"), "100%")
        t.click("#pronMic")
        t.evaluate(
            """last.onresult({results:[[{transcript:'头'}]]});last.onerror({error:'network'})"""
        )
        self.assertIn("tạm", t.inner_text("#matchLabel"))
        self.assertEqual(t.inner_text("#matchPercent"), "100%")
        t.click("#pronMic")
        t.evaluate("last.onsoundstart();last.onend()")
        self.assertIn("âm thanh", t.inner_text("#pronResult"))
        self.assertFalse(t.is_visible("#voiceMatch"))
        t.click("#pronTabS")
        t.click("#pronMic")
        t.evaluate(
            """last.onresult({results:[Object.assign([{transcript:pronTxt()}],{isFinal:true})]});last.onend()"""
        )
        self.assertEqual(t.inner_text("#matchPercent"), "100%")
        self.assertEqual(t.locator("#matchRing").get_attribute("aria-valuenow"), "100")
        for code in [
            "not-allowed",
            "service-not-allowed",
            "audio-capture",
            "network",
            "no-speech",
            "aborted",
        ]:
            t.click("#pronMic")
            t.evaluate("code=>last.onerror({error:code})", code)
            self.assertIn(code, t.inner_text("#pronResult"))
            self.assertTrue(t.evaluate("voiceSession===null"))
        t.click("#pronMic")
        t.click("#pronMic")
        self.assertIn("Không nhận diện", t.inner_text("#pronResult"))
        t.evaluate("window.webkitSpeechRecognition=undefined")
        t.click("#pronMic")
        self.assertIn("chưa hỗ trợ", t.inner_text("#pronResult"))

    def test_local_recording_virtual_microphone(self):
        # Chromium-generated signal, never a real device or transcript.
        browser = self.pw.chromium.launch(
            executable_path="/usr/bin/chromium",
            args=[
                "--use-fake-device-for-media-stream",
                "--use-fake-ui-for-media-stream",
            ],
        )
        self.addCleanup(browser.close)
        self.browser = browser
        t = self.page()
        t.locator('[title="Luyện phát âm"]').first.click()
        t.click("#voiceCheck")
        t.wait_for_function("voiceSession===null", timeout=8000)
        self.assertIn("có tín hiệu", t.inner_text("#pronResult"))
        for _ in range(2):
            t.click("#voiceRecord")
            t.wait_for_function("voiceSession?.writer?.state==='recording'")
            t.wait_for_timeout(650)
            t.click("#voiceRecord")
            t.wait_for_selector("#voiceClip:visible")
            self.assertTrue(
                t.evaluate("voiceURL.startsWith('blob:') && voiceSession===null")
            )
            t.evaluate("document.getElementById('voiceClip').play()")
        t.evaluate("closePron()")
        self.assertEqual(t.evaluate("voiceURL"), "")

    def test_wrong_answers(self):
        t = self.t
        t.evaluate("()=>{window.calls=[];window.speakChinese=v=>calls.push(v)}")
        for source in ["auto", "authored"]:
            if source == "authored":
                t.click("#theme")
                t.evaluate("openImportModal()")
                t.fill(
                    "#rawVocabInput", Path("templates/lesson-template.json").read_text()
                )
                t.click('[onclick="processImportedLesson()"]')
            t.click("#drills")
            t.select_option("#drillSource", source)
            for kind in t.evaluate("Object.keys(drillNames)"):
                t.select_option("#drillType", kind)
                q = t.evaluate(
                    "([kind,source])=>drillPool(kind,source)[0]", [kind, source]
                )
                a = q["answer"]
                if "options" in q:
                    label = a["vi" if kind == "meaning" else "cn"]
                    buttons = t.locator('#drillInput [id^="choice"]')
                    index = next(
                        i
                        for i, v in enumerate(buttons.all_text_contents())
                        if v[3:] != label
                    )
                    buttons.nth(index).click()
                    self.assertEqual(
                        buttons.nth(index).get_attribute("data-verdict"), "wrong"
                    )
                    self.assertIn(
                        label, t.inner_text('#drillInput [data-verdict="right"]')
                    )
                else:
                    if kind == "sentence":
                        t.click("#part0")
                    else:
                        t.fill("#written", "sai <img>")
                    t.click("#markDrill")
                feedback = t.inner_text("#drillResult")
                for value in [
                    "chưa chính xác",
                    "Bạn trả lời",
                    a["cn"],
                    a["pinyin"],
                    a["vi"],
                    q["explanation"],
                ]:
                    self.assertIn(value, feedback, kind)
                self.assertTrue(t.is_visible("#advance"))
                self.assertEqual(t.evaluate("calls"), [])
                self.assertTrue(
                    t.evaluate("$('panel').scrollWidth <= $('panel').clientWidth")
                )
            t.keyboard.press("Escape")

    def test_release_upgrade_from_v1(self):
        t = self.t
        # A v1 user can name a local TXT lesson exactly like the new public one.
        title = t.evaluate("lessons[1].title")
        original = json.dumps(
            [
                dict(
                    id=2,
                    title=title,
                    level="Boya Tiền Trung Cấp",
                    words=[
                        dict(
                            word="书",
                            pinyin="shū",
                            pos="Từ vựng",
                            meaning="sách",
                            exampleCn="我买书。",
                            exampleVi="Tôi mua sách.",
                            naturalUsage="Ghi chú cá nhân",
                            emoji="📚",
                        )
                    ],
                    exercises=[],
                )
            ]
        )
        t.evaluate(
            """data=>{
          localStorage.setItem('boya_custom_lessons_v1',data);
          localStorage.setItem('preview_boya_studio_v2','preview-only');
        }""",
            original,
        )
        t.reload()
        t.evaluate("studioReady")
        self.assertFalse(t.evaluate("locked"))
        self.assertEqual(
            t.evaluate("lessons.find(l=>l.key==='boya-02').words.length"), 30
        )
        t.evaluate("selectLesson(2); grade(current().words[0],true)")
        saved = t.evaluate("current().words[0].id")
        t.reload()
        t.evaluate("studioReady")
        self.assertEqual(t.evaluate("localStorage.boya_custom_lessons_v1"), original)
        self.assertEqual(
            t.evaluate("localStorage.preview_boya_studio_v2"), "preview-only"
        )
        self.assertEqual(
            t.evaluate("localStorage.getItem('boya_studio_v2')!==null"), True
        )
        self.assertEqual(t.evaluate("id=>state.records[id].ok", saved), 1)
        self.assertEqual(
            t.evaluate("lessons.find(l=>l.id===2).words[0].naturalUsage"),
            "Ghi chú cá nhân",
        )
        self.assertEqual(
            t.evaluate("lessons.find(l=>l.key==='boya-02').words.length"), 30
        )

    def test_duplicate_diary(self):
        t = self.t
        original = t.evaluate("lessons.map(l=>[l.title,l.words,l.exercises])")
        t.evaluate("""()=>{
          const words=lessons[1].words.map((w,i)=>({
            id:'local-old-'+i,word:w.word,pinyin:w.pinyin,meaning:w.meaning,
            naturalUsage:'Ghi chú riêng',emoji:'📔'
          })).reverse();
          words[0].word='…通';
          words[15].word='老(是)';
          localStorage.setItem(KEY,JSON.stringify({version:2,lessons:[
            {id:1,key:'boya-01',edited:false},
            {id:2,title:'Bài 2 - 一篇日记',words,exercises:[]},
            {id:3,key:'boya-02',edited:false}
          ],records:{
            'local-old-0':{ok:5,wrong:1,due:2000,level:2},
            'boya-02-w001':{ok:1,wrong:2,due:3000,level:1},
            'local-old-14':{ok:2,wrong:0,due:4000,level:3},
            'boya-01-w001':{ok:4,wrong:0,due:5000,level:4}
          }}))
        }""")
        for width in (1440, 430):
            t.set_viewport_size(dict(width=width, height=932))
            t.reload()
            t.evaluate("studioReady")
            self.assertFalse(t.evaluate("locked"))
            self.assertEqual(
                t.locator("#lessonTabsContainer button").all_text_contents(),
                [l[0] for l in original],
            )
            self.assertEqual(
                t.evaluate("lessons.map(l=>[l.title,l.words,l.exercises])"), original
            )
            self.assertEqual(
                t.evaluate("state.records['boya-02-w001']"),
                dict(ok=6, wrong=3, due=3000, level=1),
            )
            self.assertEqual(t.evaluate("state.records['boya-02-w015'].due"), 4000)
            self.assertEqual(t.evaluate("state.records['boya-01-w001'].ok"), 4)
            self.assertEqual(t.evaluate("state.diaryArchive.length"), 1)
            t.evaluate("save(state)")
        with t.expect_download() as dl:
            t.click("#backup")
        snapshot = json.loads(dl.value.path().read_text())
        self.assertEqual(
            snapshot["diaryArchive"][0]["lesson"]["words"][0]["naturalUsage"],
            "Ghi chú riêng",
        )
        t.set_input_files("#restore", dl.value.path())
        t.wait_for_function("localStorage.getItem(KEY+'_previous')!==null")
        self.assertEqual(t.evaluate("state.records['boya-02-w001'].ok"), 6)
        self.assertEqual(t.evaluate("lessons.length"), 4)

    def test_v1_diary_content_guard(self):
        t = self.t
        t.evaluate("""()=>{
          const words=lessons[1].words.map(({word,pinyin,meaning})=>({word,pinyin,meaning}));
          const old={id:2,title:'Bài 2 – 一篇日记',words,exercises:[]};
          const other={...old,id:4,words:lessons[0].words.map(({word,pinyin,meaning})=>({word,pinyin,meaning})).concat(words.slice(0,4))};
          localStorage.setItem(CUSTOM_KEY,JSON.stringify([old,other]));
        }""")
        t.reload()
        t.evaluate("studioReady")
        self.assertFalse(t.evaluate("locked"))
        self.assertEqual(t.evaluate("state.diaryArchive[0].lesson.id"), 2)
        self.assertTrue(
            t.evaluate("lessons.some(l=>l.id===4 && l.words[0].word==='商场')")
        )
        self.assertEqual(t.evaluate("lessons.filter(l=>l.key==='boya-02').length"), 1)
        self.assertEqual(
            t.evaluate("JSON.parse(localStorage.getItem(CUSTOM_KEY)).length"), 2
        )

    def test_study_abroad_upgrade_and_authored_drills(self):
        # Simulate the existing two-lesson catalog, then publish lesson 3.
        t = self.t
        path = self.root / "data/lessons.json"
        manifest = json.loads(path.read_text())
        self.assertEqual(
            [l["id"] for l in manifest[:3]], ["boya-01", "boya-02", "boya-03"]
        )
        path.write_text(json.dumps(manifest[:2]))
        t.reload()
        t.evaluate("studioReady")
        t.evaluate(
            "grade(lessons[0].words[0], true); grade(lessons[1].words[0], false)"
        )
        previous = t.evaluate("state.records")
        path.write_text(json.dumps(manifest))
        t.reload()
        t.evaluate("studioReady")
        self.assertEqual(t.evaluate("state.records"), previous)
        for i, size in enumerate([26, 30, 34]):
            t.locator("#lessonTabsContainer button").nth(i).click()
            self.assertEqual(t.locator("#vocabListContainer > div").count(), size)
        self.assertEqual(t.evaluate("current().title"), "Bài 3 · Du học Trung Quốc")
        words = t.evaluate("current().words")
        expected = "如果 告诉 聊天儿 课堂 动作 重复 急 直 摸 肚 解释 替 炒 几乎 有用 肝 下水 感激 帮忙 普通话 标准 曾经 对话 好 由于 流利 足够 方言 东北 严肃 主持 口音 古老肉 西红柿炒鸡蛋".split()
        self.assertEqual([w["word"] for w in words], expected)
        for i, w in enumerate(words, 1):
            self.assertEqual((w["order"], w["id"]), (i, f"boya-03-w{i:03d}"))
            self.assertTrue(w["emoji"] and len(w["uses"]) >= 2)
        self.assertEqual(
            [words[i - 1]["pinyin"] for i in (10, 17, 24, 25)],
            ["dǔ", "xiàshui", "hào", "yóuyú"],
        )
        self.check_authored(3, 230, previous)

    def test_language_import_export(self):
        t = self.t
        path = self.root / "data/lessons.json"
        manifest = json.loads(path.read_text())
        path.write_text(json.dumps([x for x in manifest if x["id"] != "boya-04"]))
        t.reload()
        t.evaluate("studioReady")
        t.evaluate("grade(lessons[2].words[0],true)")
        before = t.evaluate("state.records")
        data = json.loads(Path("data/lesson-04.json").read_text())
        t.evaluate("openImportModal()")
        t.fill("#rawVocabInput", json.dumps(data, ensure_ascii=False))
        t.click('[onclick="processImportedLesson()"]')
        self.assertEqual(t.evaluate("current().title"), data["title"])
        t.click("#manage")
        with t.expect_download() as dl:
            t.click("#exportLesson")
        saved = json.loads(dl.value.path().read_text())
        for key in ("exercises", "dialogues"):
            self.assertEqual(saved[key], data[key])
        self.assertEqual(
            [w["image"] for w in saved["words"]], [w["image"] for w in data["words"]]
        )
        path.write_text(json.dumps(manifest))
        t.reload()
        t.evaluate("studioReady")
        self.assertEqual(t.evaluate("lessons.length"), 4)
        self.assertEqual(t.evaluate("state.records"), before)

    def test_language_lesson(self):
        t = self.t
        t.evaluate("selectLesson(4)")
        data = json.loads(Path("data/lesson-04.json").read_text())
        self.assertEqual(t.evaluate("current().title"), data["title"])
        for i, w in enumerate(data["words"], 1):
            self.assertEqual((w["order"], w["id"]), (i, f"boya-04-w{i:03d}"))
        for q in data["exercises"]:
            if q["type"] == "translation":
                self.assertTrue(q["related"] and q["hints"])
        for sample, expected in [("既宽敞又安静", True), ("又宽敞既安静", False)]:
            self.assertEqual(
                t.evaluate(
                    """s=>{
                const q=current().dialogues[0].turns[7].lucia;
                return speaking.evaluate(q,s).matched.includes("既…又…")
            }""",
                    sample,
                ),
                expected,
            )
        self.check_authored(4, 131, t.evaluate("state.records"))

    def check_authored(self, lesson, expected_total, previous):
        t = self.t
        t.click("#drills")
        t.select_option("#drillSource", "authored")
        types = t.evaluate("Object.keys(drillNames)")
        self.assertEqual(len(types), 11)
        total = 0
        for kind in types:
            t.select_option("#drillType", kind)
            count = t.evaluate(
                """kind=>{
              const queue=drillPool(kind,'authored');
              for(const q of queue){
                const a=q.answer;
                if(q.options){
                  const i=q.options.findIndex(o=>showTriple(o)===showTriple(a));
                  $('choice'+i).click();
                }else{
                  if(q.parts){
                    for(const part of q.parts){
                      Array.from(document.querySelectorAll('#drillInput [id^=part]'))
                        .find(btn=>btn.textContent===part.cn).click();
                    }
                  }else{
                    $('written').value=kind==='pinyin'?a.pinyin:kind==='zh_vi'?a.vi:a.cn;
                  }
                  $('markDrill').click();
                }
                if(!$('drillResult').textContent.includes('Chính xác'))throw Error(q.id);
                $('advance').click();
              }
              return queue.length;
            }""",
                kind,
            )
            self.assertGreater(count, 0, kind)
            total += count
        self.assertEqual(total, expected_total)
        t.reload()
        t.evaluate("studioReady")
        for key, old in previous.items():
            self.assertEqual(t.evaluate("id=>state.records[id]", key), old)
        self.assertEqual(
            t.evaluate(
                "id=>lessons[id-1].words.reduce((s,w)=>s+record(w).ok,0)", lesson
            ),
            total,
        )

    def test_translation_hint_controls(self):
        t = self.t
        self.assertEqual(
            t.evaluate("""()=>lessons.flatMap(l=>l.words.filter(w=>
            [w.word,w.exampleCn].some(sampleCn=>!translationTerms({sampleCn,related:[w.id]},l.words).length)
        ).map(w=>w.word))"""),
            [],
        )
        for width in (430, 1440):
            t.set_viewport_size({"width": width, "height": 932})
            counts = t.evaluate(
                """dark=>{
                document.documentElement.classList.toggle('dark',dark);
                switchMode('practice'); setExerciseType('translation');
                const visible=e=>!!e.getClientRects().length;
                return lessons.map(l=>{
                    selectLesson(l.id);
                    const pool=cur()[0];
                    for(const q of pool){
                        const root=document.querySelector('#exerciseContainer .translationHelp');
                        const checks=[...root.querySelectorAll('input')];
                        const terms=[...root.querySelectorAll('.hintTerm')];
                        const fail=msg=>{throw Error([l.id,q.sampleCn,msg].join(' '))};
                        if(checks.length!==3||!terms.length||q.hints && terms.length!==q.hints.length)fail('count');
                        const input=$('translationInput');
                        input.value='đang nhập 中文';
                        for(const mask of [0,1,2,3,7,6,5,4,0]){
                            checks.forEach((el,i)=>{if(el.checked!==!!(mask&(1<<i)))el.click()});
                            if(!checks.every(visible)||cur()[1]!==q||input.value!=='đang nhập 中文')fail('state');
                            if(visible(root.querySelector('b'))!==!(mask&4))fail('title');
                            for(const term of terms){
                                const [cn,pin,vi]=term.children;
                                if(![cn,pin,vi].every(el=>el.textContent.trim())||
                                   cn.textContent===q.sampleCn||visible(cn)!==!(mask&4)||
                                   visible(pin)!==!(mask&5)||visible(vi)!==!(mask&6))fail(mask);
                            }
                            if(root.scrollWidth>root.clientWidth+1)fail('overflow');
                        }
                        nextQuestion();
                    }
                    return pool.length;
                });
            }""",
                width == 430,
            )
            self.assertEqual(counts, [10, 30, 20, 26])

    def test_translation_import_and_preferences(self):
        t = self.t
        data = json.loads(Path("templates/lesson-template.json").read_text())
        q = next(e for e in data["exercises"] if e["type"] == "translation")
        del q["hints"]
        t.evaluate("openImportModal()")
        t.fill("#rawVocabInput", json.dumps(data))
        t.click('[onclick="processImportedLesson()"]')
        start = "()=>{switchMode('practice');setExerciseType('translation')}"
        t.evaluate(start)
        self.assertEqual(t.inner_text(".hintTerm strong"), "日记")
        self.assertEqual(
            t.evaluate(
                """()=>translationTerms({focus:'日记',sampleCn:'我写日记。',hints:['我写日记','不相关']})[0].cn"""
            ),
            "日记",
        )
        for k in ["pinyin", "all"]:
            t.check(f".translationHelp [data-mask={k}]")
        t.evaluate(
            "()=>{nextQuestion();selectLesson(lessons[0].id);switchMode('vocab');switchMode('practice')}"
        )
        flags = "Array.from(document.querySelectorAll('.translationHelp input'),el=>el.checked)"
        self.assertEqual(t.evaluate(flags), [True, False, True])
        t.reload()
        t.evaluate("studioReady")
        t.evaluate(start)
        self.assertEqual(t.evaluate(flags), [True, False, True])
        saved = t.context.storage_state()
        t.context.close()
        reopened = self.browser.new_page(storage_state=saved)
        reopened.goto(self.url)
        reopened.evaluate("studioReady")
        reopened.evaluate(start)
        self.assertEqual(reopened.evaluate(flags), [True, False, True])
        reopened.uncheck("[data-mask=all]")
        self.assertTrue(reopened.is_visible(".hintTerm strong"))
        self.assertFalse(reopened.is_visible(".hintTerm [data-part=pinyin]"))
        self.assertTrue(reopened.is_visible(".hintTerm [data-part=vi]"))

    def test_dialogue_data(self):
        import re

        def norm(s):
            return re.sub("[^一-鿿]", "", s)

        def lines(value):
            if isinstance(value, list):
                for x in value:
                    yield from lines(x)
            elif isinstance(value, dict):
                for x in value.values():
                    yield from lines(x)
            elif isinstance(value, str):
                yield norm(value)

        docs = [
            json.loads(p.read_text())
            for p in [
                *sorted(Path("data").glob("lesson-*.json")),
                Path("templates/lesson-template.json"),
            ]
        ]
        known = set()
        for d in docs:
            known.update(lines([d["words"], d["exercises"]]))
        validator = jsonschema.Draft202012Validator(
            json.loads(Path("schemas/lesson.schema.json").read_text())
        )
        for d in docs:
            validator.validate(d)
            ids = {w["id"] for w in d["words"]}
            used = set()
            for chat in d["dialogues"]:
                self.assertEqual(len(chat["turns"]), 20)
                for pair in chat["turns"]:
                    q = pair["lucia"]
                    used.update(q["related"])
                    self.assertTrue(set(pair["ryan"]["related"]) <= ids)
                    for item in [pair["ryan"]["line"], q["answer"], *q["alternatives"]]:
                        self.assertNotIn(norm(item["cn"]), known)
                        known.add(norm(item["cn"]))
                    for h in q["hints"]:
                        parts = [norm(x) for x in h["cn"].split("…") if norm(x)]
                        self.assertTrue(parts)
                        self.assertRegex(norm(q["answer"]["cn"]), ".+".join(parts))
                        self.assertNotEqual(norm(h["cn"]), norm(q["answer"]["cn"]))
            self.assertEqual(used, ids)

    def mock_chat_audio(self):
        # Synthetic browser events only. No acoustic accuracy assertions.
        self.t.evaluate("""()=>{
          window.plays=[];
          Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
            getVoices:()=>[{name:'Yunxi',lang:'zh-CN'}],
            speak:u=>{window.utter=u;plays.push(u.text)},cancel:()=>{}
          }});
          window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};
          window.SpeechRecognition=undefined;
          window.webkitSpeechRecognition=class{
            start(){window.rec=this;this.onstart()}
            stop(){this.onend()}
            abort(){this.aborted=true}
            say(raw){this.onresult({results:[[{transcript:raw,isFinal:true}]]});this.onend()}
          };
          switchMode('practice');setExerciseType('speaking')
        }""")

    def test_chat_twenty_turns(self):
        t = self.t
        self.mock_chat_audio()
        t.evaluate("localStorage.setItem(KEY+'_speaking_boya-01','old')")
        for i in (1, 2, 3, 4):
            t.set_viewport_size(dict(width=1440 if i == 2 else 430, height=932))
            summary = t.evaluate(
                """id=>{
              document.documentElement.classList.toggle("dark",id===1);
              selectLesson(id);
              const assert=(condition,msg)=>{if(!condition)throw Error(msg)};
              const turns=current().dialogues[0].turns;
              for(const [i,{ryan,lucia:q}] of turns.entries()){
                const mic=$('chatMic'),play=document.querySelector('[data-play="'+i+'"]');
                assert(mic.disabled&&$('myTurn').hidden&&!$('chatAnswer').textContent,'locked');
                assert(document.querySelectorAll('.ryan').length===i+1,'future');
                $('chatSpeed').value='0.75';$('chatSpeed').dispatchEvent(new Event('change'));
                play.click();
                assert(mic.disabled&&utter.text===ryan.line.cn&&utter.rate===.75&&utter.lang==='zh-CN','tts');
                utter.onend();assert(!mic.disabled&&!$('myTurn').hidden,'unlock');
                if(i===0){
                  play.click();assert(mic.disabled,'repeat');utter.onend();
                  $('seeModel').click();assert(!$('chatAnswer').hidden,'show');
                }
                if(i===1){
                  mic.click();rec.say(q.hints[0].cn);
                  assert(!$('chatFeedback').innerText.includes('100%'),'partial');
                }
                const old=window.rec;
                mic.click();assert(rec!==old&&rec.lang==='zh-CN'&&play.disabled&&$('playModel').disabled,'exclusive');
                const raw=(q.alternatives[0]||q.answer).cn;
                rec.say(raw);
                assert($('chatFeedback').innerText.includes(raw)&&$('chatFeedback').innerText.includes('100%'),'match');
                assert(document.body.scrollWidth<=innerWidth,'overflow');
                const n=plays.length;
                $('chatNext').click();assert(plays.length===n,'autoplay');
              }
              assert(document.querySelectorAll('.past').length===20,'transcript');
              return $('chatRound').innerText
            }""",
                i,
            )
            for text in [
                "20/20 lượt nói",
                "Đúng ngay lần đầu 18",
                "Đúng sau khi thử lại 1",
                "Xem trước khi trả lời 1",
            ]:
                self.assertIn(text, summary)
            t.check("#weakOnly")
            self.assertEqual(t.locator(".past:visible").count(), 2)
            t.click("#repeatChat")
            self.assertTrue(t.is_disabled("#chatMic"))
        self.assertEqual(
            t.evaluate("localStorage.getItem(KEY+'_speaking_boya-01')"), "old"
        )

    def test_chat_failure_resume(self):
        t = self.t
        self.mock_chat_audio()
        t.select_option("#chatMode", "Khó")
        t.click("[data-play]")
        t.evaluate("utter.onerror({error:'interrupted'})")
        self.assertTrue(t.is_disabled("#chatMic"))
        t.click("#readInstead")
        self.assertTrue(t.is_visible("#myTurn h3"))
        self.assertFalse(t.is_visible(".hintTerms"))
        for error in ("not-allowed", "network", "no-speech", "audio-capture"):
            t.click("#chatMic")
            t.evaluate("e=>rec.onerror({error:e})", error)
            self.assertIn("Không tính điểm", t.inner_text("#chatStatus"))
            self.assertTrue(t.is_disabled("#chatNext"))
        t.click("#chatMic")
        t.click("#chatMic")
        self.assertTrue(t.is_disabled("#chatNext"))
        t.click("#chatMic")
        t.evaluate("rec.say('我不知道。')")
        t.click("#chatNext")
        t.reload()
        t.evaluate("studioReady")
        self.mock_chat_audio()
        self.assertEqual(t.input_value("#chatMode"), "Khó")
        self.assertIn("我不知道", t.inner_text("#chatLog"))
        t.click('[data-play="0"]')
        t.evaluate("utter.onend()")
        self.assertTrue(t.is_disabled("#chatMic"))
        t.click('[data-play="1"]')
        t.evaluate("window.late=utter;selectLesson(2);late.onend()")
        self.assertTrue(t.is_disabled("#chatMic"))
        t.evaluate("window.webkitSpeechRecognition=undefined;selectLesson(1)")
        t.click('[data-play="1"]')
        t.evaluate("utter.onend()")
        self.assertTrue(t.is_disabled("#chatMic"))
        t.fill("#typeInstead input", "我不知道")
        t.click("#typeInstead button")
        t.click("#chatNext")
        t.evaluate("()=>{for(let i=2;i<20;i++)$('skipChat').click()}")
        for text in ["Bỏ qua 18", "Văn bản 1", "Gặp lỗi nhận diện 1", "0/1 lượt nói"]:
            self.assertIn(text, t.inner_text("#chatRound"))

    def test_chat_import_options(self):
        t = self.t
        doc = json.loads(Path("templates/lesson-template.json").read_text())
        t.evaluate("openImportModal()")
        t.fill("#rawVocabInput", json.dumps(doc))
        t.click('[onclick="processImportedLesson()"]')
        self.mock_chat_audio()
        t.click("[data-play]")
        t.evaluate("utter.onend()")
        self.assertEqual(t.input_value("#storyList"), doc["dialogues"][0]["id"])
        t.evaluate("""()=>{
          const view=k=>!!document.querySelector('[data-support="'+k+'"]').getClientRects().length;
          for(const [mode,expected] of [['Khó','0000'],['Trung bình','1000'],['Dễ','1111']]){
             $('chatMode').value=mode;$('chatMode').dispatchEvent(new Event('change'));
             if(['cn','pinyin','vi','all'].map(k=>Number(view(k))).join('')!==expected)throw Error(mode)
          }
          const boxes=[...document.querySelectorAll('#dialogue [data-hide]')];
          for(let m=0;m<64;m++){
             boxes.forEach((b,i)=>{if(b.checked!==!!(m&(1<<i)))b.click()});
             if(!document.querySelector('#myTurn h3').getClientRects().length)throw Error('prompt');
             boxes.forEach((b,i)=>{if(view(b.dataset.hide)!==!(b.checked||(i>=3&&boxes[5].checked)))throw Error(m)});
          }
          const copy={...current(),dialogues:undefined};speaking.open(copy);
        }""")
        self.assertIn("chưa có nội dung", t.inner_text("#exerciseContainer"))

    def test_picture_modes(self):
        t = self.t
        t.wait_for_selector(".vocabPicture:enabled")
        loaded = t.evaluate(
            "performance.getEntriesByType('resource').filter(x=>x.name.endsWith('.webp')).map(x=>x.name)"
        )
        self.assertTrue(0 < len(loaded) < 26)
        self.assertTrue(all("/lesson-01/" in url for url in loaded))
        for width in (430, 1440):
            t.set_viewport_size(dict(width=width, height=932))
            t.click("#theme")
            for lesson in (1, 2, 3, 4):
                t.evaluate("id=>selectLesson(id)", lesson)
                card = t.locator(".vocabPicture").first
                card.scroll_into_view_if_needed()
                t.wait_for_selector(".vocabPicture:enabled")
                expected = t.evaluate("current().words.map(w=>w.image)")
                self.assertEqual(len(expected), (26, 30, 34, 26)[lesson - 1])
                pictures = t.locator(".vocabPicture img")
                self.assertEqual(pictures.count(), len(expected))
                for i, path in enumerate(expected):
                    picture = pictures.nth(i)
                    picture.scroll_into_view_if_needed()
                    t.wait_for_function("img=>!!img.src", arg=picture.element_handle())
                    self.assertEqual(picture.get_attribute("loading"), "lazy")
                    self.assertTrue(
                        picture.evaluate(
                            """async (img,path)=>{
                        await img.decode();
                        return img.src.endsWith('/'+path) && img.naturalWidth===640 && img.naturalHeight===360
                    }""",
                            path,
                        )
                    )
                self.assertEqual(t.evaluate("document.body.scrollWidth"), width)
                card.click()
                self.assertTrue(t.is_visible("#pictureViewer"))
                self.assertEqual(
                    t.inner_text("#pictureViewer figcaption"),
                    pictures.first.get_attribute("alt"),
                )
                t.click("#pictureViewer button")
                self.assertEqual(t.locator(".vocabEmoji:visible").count(), 0)
        for mode in ("emoji", "none", "pictures"):
            t.select_option("#visualMode", mode)
            t.reload()
            t.evaluate("studioReady")
            self.assertEqual(t.input_value("#visualMode"), mode)
            self.assertEqual(
                t.locator(".vocabPicture").count(),
                t.evaluate("current().words.length") if mode == "pictures" else 0,
            )
            if mode == "none":
                self.assertFalse(t.locator(".vocabEmoji").count())
        t.evaluate("switchMode('practice');setExerciseType('translation')")
        self.assertEqual(t.locator("#practiceView img").count(), 0)
        t.evaluate("setExerciseType('speaking')")
        self.assertEqual(t.locator("#practiceView img").count(), 0)

    def test_picture_error(self):
        t = self.t
        t.route(
            "**/*.webp",
            lambda route: route.fulfill(
                status=200, content_type="image/webp", body=b"invalid"
            ),
        )
        t.reload()
        t.evaluate("studioReady")
        for icon in t.locator("#vocabListContainer .vocabEmoji").element_handles():
            icon.evaluate("el=>el.parentElement.scrollIntoView()")
            t.wait_for_function(
                "el=>el.classList.contains('pictureFallback')", arg=icon
            )
        t.wait_for_function("!document.querySelector('.vocabPicture')")
        self.assertEqual(t.locator("#vocabListContainer img").count(), 0)
        self.assertEqual(t.locator(".vocabEmoji:visible").count(), 26)
        t.evaluate("openImportModal()")
        doc = json.loads(Path("templates/lesson-template.json").read_text())
        for invalid in (
            "https://example.org/x.webp",
            "assets/vocabulary/lesson-01/other.webp",
            "assets/vocabulary/lesson-02/sample-01-w001.webp",
            "data:image/webp;base64,AAAA",
        ):
            doc["words"][0].update(image=invalid, imageAlt="Thử ảnh")
            t.fill("#rawVocabInput", json.dumps(doc))
            t.click('[onclick="processImportedLesson()"]')
            self.assertTrue(t.is_visible("#importModal"))
            self.assertEqual(t.evaluate("lessons.length"), 4)

    def test_picture_pack(self):
        t = self.t
        doc = json.loads(Path("templates/lesson-template.json").read_text())
        t.evaluate("openImportModal()")
        t.fill("#rawVocabInput", json.dumps(doc))
        t.click("#pictureImport summary")
        word = doc["words"][0]
        # Use one existing asset as a local test fixture only.
        sample = next(Path("assets/vocabulary").glob("lesson-01/*.webp")).read_bytes()
        f = dict(name=word["id"] + ".webp", mimeType="image/webp", buffer=sample)
        for files in [
            [dict(f, name="unknown.webp")],
            [dict(f, buffer=b"invalid")],
            [f, f],
            [dict(f, buffer=b"x" * 80001)],
        ]:
            t.set_input_files("#pictureFiles", files)
            t.wait_for_function(
                "document.getElementById('pictureReview').textContent.includes('Chọn lại')"
            )
            t.click('[onclick="processImportedLesson()"]')
            self.assertEqual(t.evaluate("lessons.length"), 4)
        t.set_input_files("#pictureFiles", [f])
        t.check("#pictureReview input[type=checkbox]")
        t.click('[onclick="processImportedLesson()"]')
        t.wait_for_selector("#importModal", state="hidden")
        for _ in range(2):
            t.evaluate("selectLesson(lessons.at(-1).id)")
            t.wait_for_selector(".vocabPicture:enabled")
            self.assertTrue(
                t.locator(".vocabPicture img").get_attribute("src").startswith("blob:")
            )
            self.assertEqual(
                t.evaluate("current().words[0].image"),
                "assets/vocabulary/lesson-01/" + f["name"],
            )
            self.assertFalse(t.evaluate("localStorage.getItem(KEY).includes('base64')"))
            t.reload()
            t.evaluate("studioReady")
