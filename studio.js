"use strict";
const KEY = "boya_studio_v2",
  fields = {
    word: "Chữ Hán",
    pinyin: "Pinyin có dấu",
    meaning: "Nghĩa tiếng Việt",
    exampleCn: "Ví dụ",
    exampleVi: "Dịch ví dụ",
    naturalUsage: "Cách dùng",
    emoji: "Biểu tượng",
    examplePinyin: "Pinyin ví dụ",
    pos: "Từ loại",
    core: "Nghĩa cốt lõi",
    usage: "Các cách dùng • mỗi cách kèm ví dụ, Pinyin và dịch",
    phrases: "Cụm từ • Hán / Pinyin / Việt",
    compare: "Phân biệt từ gần nghĩa",
    errors: "Lỗi thường gặp",
  };
function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
}
function handlerArg(s) {
  return escapeHTML(JSON.stringify(s));
}
function detailsFor(w) {
  const rows = Object.keys(fields)
    .slice(9)
    .filter((k) => w[k])
    .map((k) => `<p><b>${fields[k]}</b>\n${escapeHTML(w[k])}</p>`);
  return rows.length && !hideMeaning && !hidePinyin
    ? `<details><summary>Học sâu</summary>${rows.join("")}</details>`
    : "";
}
function check(ok, message) {
  if (!ok) throw Error(message);
}
function clean(s = "") {
  check(
    typeof s === "string" && !s.includes("<"),
    "Dữ liệu văn bản không hợp lệ hoặc chứa dấu <",
  );
  return s.trim();
}
const identity = (s) => s.normalize("NFKC").replace(/\s/g, "");
function wordData(w, legacy = false) {
  const result = Object.fromEntries(
    Object.keys(fields).map((k) => [k, clean(w[k])]),
  );
  check(
    result.word &&
      (legacy ||
        (/\p{Script=Han}/u.test(result.word) &&
          result.pinyin &&
          result.meaning)),
    "Cần chữ Hán, Pinyin và nghĩa Việt: " + result.word,
  );
  return result;
}
function validate(data) {
  check(
    data.version === 2 && Array.isArray(data.lessons) && data.lessons.length,
    "Bản sao không hợp lệ",
  );
  const ids = new Set();
  const list = data.lessons.map((l) => {
    check(
      Number.isSafeInteger(l.id) &&
        l.id > 0 &&
        !ids.has(l.id) &&
        clean(l.title) &&
        Array.isArray(l.words) &&
        l.words.length,
      "Bài không hợp lệ",
    );
    ids.add(l.id);
    return {
      id: l.id,
      title: l.title,
      level: clean(l.level),
      words: l.words.map((w) => wordData(w, true)),
      exercises: l.id === 1 ? officialBoyaLessons[0].exercises : [],
    };
  });
  const records = Object.create(null);
  for (const [k, r] of Object.entries(data.records)) {
    check(
      ["ok", "wrong", "due", "level"].every(
        (f) => Number.isSafeInteger(r[f]) && r[f] >= 0,
      ) && r.level <= 6,
      "Thống kê không hợp lệ",
    );
    records[k] = r;
  }
  return { version: 2, lessons: list, records };
}
const initialLessons = structuredClone(officialBoyaLessons);
for (const w of initialLessons[0].words) {
  const [core, phrases, compare, errors] = moreBoya[w.word];
  Object.assign(w, {
    core,
    phrases: phrases + "\n" + usageGlossary[w.word],
    compare,
    errors,
    usage: [w.exampleCn, w.examplePinyin, w.exampleVi].join("\n"),
  });
}
let state,
  source,
  locked = false;
try {
  source = localStorage.getItem(KEY);
  state = validate(
    source !== null
      ? JSON.parse(source)
      : {
          version: 2,
          lessons: initialLessons.concat(
            JSON.parse(localStorage.getItem(CUSTOM_KEY) || "[]") || [],
          ),
          records: {},
        },
  );
  lessons = state.lessons;
  currentLessonId = lessons[0].id;
} catch {
  locked = true;
  state = { version: 2, lessons, records: {} };
  alert("Không đọc được dữ liệu. Đã khóa ghi để bảo vệ bản gốc.");
}
function save(next, keepCopy = false) {
  check(
    !locked && localStorage.getItem(KEY) === source,
    "Dữ liệu thay đổi hoặc bị khóa. Tải lại trang trước khi lưu.",
  );
  const valid = validate(next),
    json = JSON.stringify(valid);
  if (keepCopy) localStorage.setItem(KEY + "_previous", JSON.stringify(state));
  localStorage.setItem(KEY, json);
  source = json;
  state = valid;
  lessons = valid.lessons;
}
const current = () => lessons.find((l) => l.id === currentLessonId);
function replaceData(next, id, copy = false) {
  save(next, copy);
  Object.keys(exCache).forEach((k) => delete exCache[k]);
  searchQuery = $("globalSearchInput").value = "";
  currentMode = "vocab";
  setModeButtons();
  selectLesson(id ?? lessons[0].id);
  $("panel").close();
}
function panel(title, html) {
  $("content").innerHTML =
    `<h2>${escapeHTML(title)}</h2>${html}<output id="status" role="status"></output>`;
  if (!$("panel").open) $("panel").showModal();
  $("panel").scrollTop = 0;
}
function bind(id, fn, event = "onclick") {
  $(id)[event] = async (e) => {
    try {
      await fn(e);
    } catch (err) {
      if ($("panel").open) $("status").textContent = err.message;
      else alert(err.message);
    }
  };
}
const button = (id, text, primary = false) =>
  `<button id="${id}" class="${primary ? "primary" : ""}">${text}</button>`;
function editLesson(index) {
  const l = structuredClone(current());
  function update() {
    replaceData(
      { ...state, lessons: lessons.map((x) => (x.id === l.id ? l : x)) },
      l.id,
      true,
    );
  }
  if (index !== undefined) {
    const w = l.words[index] || {};
    panel(
      w.word || "Thêm từ",
      Object.entries(fields)
        .map(
          ([k, label]) =>
            `<label>${label}<textarea rows="${["usage", "compare", "errors"].includes(k) ? 3 : 1}" id="f_${k}">${escapeHTML(w[k] || "")}</textarea></label>`,
        )
        .join("") +
        button("apply", "Lưu từ", true) +
        (w.word ? button("remove", "Xóa từ") : ""),
    );
    bind("apply", () => {
      const next = wordData(
        Object.fromEntries(
          Object.keys(fields).map((k) => [k, $("f_" + k).value]),
        ),
      );
      check(
        !lessons.some((x) =>
          x.words.some(
            (a, i) =>
              (x.id !== l.id || i !== index) &&
              identity(a.word) === identity(next.word),
          ),
        ),
        "Từ đã tồn tại",
      );
      l.words[index] = next;
      update();
    });
    if (w.word)
      bind("remove", () => {
        check(l.words.length > 1, "Hãy xóa cả bài nếu chỉ còn một từ.");
        if (confirm("Xóa " + w.word + "?")) {
          l.words.splice(index, 1);
          update();
        }
      });
    return;
  }
  panel(
    "Quản lý bài đang chọn",
    `<label>Tên bài<input id="name" value="${escapeHTML(l.title)}"></label>` +
      button("rename", "Đổi tên") +
      button("delete", "Xóa bài") +
      button("add", "Thêm từ", true) +
      "<p>Chọn từ để chỉnh sửa. Thao tác chỉ thay đổi bản trên thiết bị này.</p>" +
      l.words.map((w, i) => button("edit" + i, escapeHTML(w.word))).join("") +
      "<hr>" +
      button("undo", "Khôi phục bản trước lần sửa gần nhất"),
  );
  bind("undo", () => {
    const previous = localStorage.getItem(KEY + "_previous");
    check(previous, "Chưa có bản trước");
    if (confirm("Thay cả thư viện và tiến độ?"))
      replaceData(JSON.parse(previous), null, true);
  });
  bind("rename", () => {
    l.title = clean($("name").value);
    update();
  });
  bind("delete", () => {
    check(lessons.length > 1, "Cần giữ ít nhất một bài");
    if (confirm("Xóa bài " + l.title + "?"))
      replaceData(
        { ...state, lessons: lessons.filter((x) => x.id !== l.id) },
        null,
        true,
      );
  });
  bind("add", () => editLesson(l.words.length));
  l.words.forEach((_, i) => bind("edit" + i, () => editLesson(i)));
}
bind("manage", () => editLesson());
bind("backup", () => {
  const a = document.createElement("a");
  a.download = "boya-" + Date.now() + ".json";
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
});
bind(
  "restore",
  async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    e.target.value = "";
    const data = validate(JSON.parse(await f.text()));
    if (
      confirm(
        "Thay thư viện và tiến độ bằng " +
          data.lessons.length +
          " bài từ bản sao?",
      )
    )
      replaceData(data, null, true);
  },
  "onchange",
);
function csv(line) {
  const parts = [];
  let value = "",
    quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      if (quoted && line[i + 1] === '"') {
        value += '"';
        i++;
      } else quoted = !quoted;
    } else if (c === "," && !quoted) {
      parts.push(value);
      value = "";
    } else value += c;
  }
  check(!quoted, "Thiếu dấu ngoặc kép");
  return [...parts, value];
}
function parseWords(raw) {
  if (/^[\[{]/.test(raw)) {
    const obj = JSON.parse(raw),
      rows = obj.words || obj;
    check(
      Array.isArray(rows),
      "Cần mảng từ hoặc {words:[…]}. Dùng Khôi phục cho bản sao.",
    );
    return rows.map((w) => wordData(w));
  }
  return raw
    .split(/\r?\n/)
    .filter((l) => l.trim())
    .map((line, i) => {
      const parts = line.includes("|")
        ? line.split("|")
        : line.includes("\t")
          ? line.split("\t")
          : csv(line);
      check(
        parts.length <= Object.keys(fields).length,
        "Quá nhiều cột ở dòng " + (i + 1),
      );
      return wordData(
        Object.fromEntries(Object.keys(fields).map((k, j) => [k, parts[j]])),
      );
    });
}
async function handleFileUpload(e) {
  const f = e.target.files[0];
  if (!f) return;
  e.target.value = "";
  try {
    check(f.size <= 12 * 1024 * 1024, "Tệp tối đa 12 MB");
    $("importHint").textContent = "Đang đọc…";
    const raw = /\.(txt|csv|json)$/i.test(f.name)
      ? await f.text()
      : await request("extract", f);
    $("rawVocabInput").value = raw;
    if (!$("newLessonTitle").value)
      $("newLessonTitle").value = f.name.replace(/\.[^.]+$/, "");
    $("importHint").textContent =
      "Đã đọc. Kiểm tra và chỉnh các cột trước khi lưu.";
  } catch (err) {
    $("importHint").textContent = err.message;
  }
}
function processImportedLesson() {
  try {
    const rows = parseWords($("rawVocabInput").value.trim());
    const seen = new Set(
      lessons.flatMap((l) => l.words.map((w) => identity(w.word))),
    );
    const words = rows.filter((w) => {
      const key = identity(w.word);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    check(
      words.length,
      "Không có từ mới. Đã bỏ qua " + rows.length + " từ trùng.",
    );
    const id = Math.max(...lessons.map((l) => l.id)) + 1;
    const title = clean($("newLessonTitle").value) || "Bài " + id;
    replaceData(
      {
        ...state,
        lessons: [...lessons, { id, title, level: "Tự học", words }],
      },
      id,
      true,
    );
    closeImportModal();
    $("rawVocabInput").value = $("newLessonTitle").value = "";
    showToast(
      "Đã thêm " +
        words.length +
        " từ • Bỏ qua " +
        (rows.length - words.length) +
        " từ trùng",
    );
  } catch (err) {
    $("importHint").textContent = err.message;
  }
}
try {
  document.documentElement.classList.toggle(
    "dark",
    localStorage.getItem("boya_dark") === "1",
  );
} catch {}
bind("theme", () =>
  localStorage.setItem(
    "boya_dark",
    document.documentElement.classList.toggle("dark") ? "1" : "0",
  ),
);
// Lịch ôn tính theo từng từ, độc lập với thứ tự bài.
const record = (w) =>
  state.records[identity(w.word)] || { ok: 0, wrong: 0, due: 0, level: 0 };
function grade(w, correct) {
  const r = record(w),
    level = correct ? Math.min(6, r.level + 1) : 0;
  const due = Date.now() + [10 / 1440, 1, 3, 7, 14, 30, 60][level] * 86400000;
  save({
    ...state,
    records: {
      ...state.records,
      [identity(w.word)]: {
        level,
        due,
        ok: r.ok + Number(correct),
        wrong: r.wrong + Number(!correct),
      },
    },
  });
}
const modes = {
  card: "Flashcard",
  listen: "Nghe và viết",
  gap: "Điền từ",
  translate: "Dịch Trung → Việt",
  reverse: "Dịch Việt → Trung",
};
const filters = {
  all: "Tất cả",
  due: "Đến hạn & từ mới",
  weak: "Chưa thuộc",
  errors: "Đã sai (nhiều nhất trước)",
};
const options = (obj) =>
  Object.entries(obj)
    .map(([k, v]) => `<option value="${k}">${v}</option>`)
    .join("");
function study() {
  panel(
    "Ôn tập • " + current().title,
    `<p id="progress"></p><div class="actions"><select aria-label="Dạng bài" id="kind">${options(modes)}</select><select aria-label="Phạm vi" id="scope">${options(filters)}</select></div>
 <label><input type="checkbox" id="noPin" checked> Ẩn Pinyin</label><label><input type="checkbox" id="noVi" checked> Ẩn nghĩa</label>
 <div id="task"></div>`,
  );
  let queue = [];
  function reset() {
    const mode = $("kind").value,
      scope = $("scope").value;
    queue = current().words.filter((w) => {
      const r = record(w);
      if (
        mode === "gap" &&
        (!stripW(w.word) || !w.exampleCn.includes(stripW(w.word)))
      )
        return false;
      return {
        all: true,
        due: r.due <= Date.now(),
        weak: r.level < 2,
        errors: r.wrong > 0,
      }[scope];
    });
    if (scope === "errors")
      queue.sort((a, b) => record(b).wrong - record(a).wrong);
    render();
  }
  function render() {
    const list = current().words.map(record);
    const total = (k) => list.reduce((n, r) => n + r[k], 0);
    $("progress").textContent =
      `Đã học ${list.filter((r) => r.due).length}/${list.length} • Đúng ${total("ok")} • Sai ${total("wrong")} • Cần ôn ${list.filter((r) => r.due <= Date.now()).length}`;
    const w = queue[0],
      mode = $("kind").value;
    if (!w) {
      $("task").innerHTML =
        "<p>Không còn từ phù hợp cho lượt này.</p>" +
        button("again", "Bắt đầu lại");
      bind("again", reset);
      return;
    }
    const quiz = ["gap", "listen"].includes(mode);
    const prompt = {
      card: w.word,
      listen: "",
      gap: w.exampleCn.replaceAll(stripW(w.word), "___"),
      translate: w.exampleCn || w.word,
      reverse: w.exampleVi || w.meaning,
    }[mode];
    $("task").innerHTML = `<article><strong>${escapeHTML(prompt)}</strong>
 <p id="pinHint" hidden>${escapeHTML(mode === "translate" ? w.examplePinyin : w.pinyin)}</p>
 <p id="viHint" hidden>${escapeHTML(w.meaning)}</p>
 ${button("play", "🔊 Nghe từ")}</article>
 ${mode === "card" ? "" : '<textarea id="response" placeholder="Nhập câu trả lời"></textarea>'}
 <div id="result">${button("reveal", quiz ? "Chấm bài" : "Xem đáp án", true)}</div>`;
    function hints() {
      $("pinHint").hidden = $("noPin").checked;
      $("viHint").hidden = $("noVi").checked;
    }
    $("noPin").onchange = $("noVi").onchange = hints;
    hints();
    bind("play", () => speakChinese(stripW(w.word)));
    function next() {
      queue.shift();
      render();
    }
    bind("reveal", () => {
      const ok = quiz && norm($("response").value) === norm(stripW(w.word));
      if (quiz) {
        check($("response").value.trim(), "Hãy nhập đáp án");
        grade(w, ok);
      }
      $("status").textContent = "";
      $("result").innerHTML =
        `<p><b>${quiz ? (ok ? "Chính xác" : "Chưa đúng") : "Đối chiếu và tự đánh giá"}</b></p>
 <p>${[w.word, w.pinyin, w.pos, w.meaning, w.naturalUsage, w.exampleCn, w.examplePinyin, w.exampleVi].filter(Boolean).map(escapeHTML).join("\n")}</p>` +
        (quiz
          ? button("next", "Tiếp theo", true)
          : button("miss", "Chưa thuộc") + button("known", "Đã nhớ", true));
      if (quiz) bind("next", next);
      else {
        bind("miss", () => {
          grade(w, false);
          next();
        });
        bind("known", () => {
          grade(w, true);
          next();
        });
      }
    });
  }
  $("kind").onchange = $("scope").onchange = reset;
  reset();
}
bind("study", study);

// Máy chủ cá nhân. Mã truy cập chỉ tồn tại trong bộ nhớ của trang.
let token = "",
  revision = null;
async function request(route, body) {
  const send = () =>
    fetch("/api/" + route, {
      method: "POST",
      headers: { "X-Studio": "2", Authorization: "Bearer " + token },
      body: body instanceof Blob ? body : JSON.stringify(body),
    });
  let res = await send();
  if (res.status === 401) {
    token = prompt("Mã truy cập máy chủ Studio (không nhập API key)") || "";
    check(token, "Đã hủy");
    res = await send();
  }
  check(
    res.headers.get("Content-Type")?.includes("application/json"),
    "Cần chạy server.py và cấu hình dịch vụ.",
  );
  const data = await res.json();
  check(res.ok, data.error || "Dịch vụ không khả dụng");
  return data.result;
}
bind("cloud", () => {
  panel(
    "Đồng bộ cá nhân",
    "<p>Dùng cùng máy chủ Studio trên hai thiết bị. Tải về trước khi sửa trên máy khác. Đồng bộ cả thư viện và tiến độ, không tự gộp. Nên sao lưu trước.</p>" +
      button("pull", "Tải về") +
      button("push", "Tải lên", true),
  );
  bind("pull", async () => {
    const before = source,
      remote = await request("read", {});
    check(before === source, "Dữ liệu vừa thay đổi");
    if (!remote.data) {
      revision = 0;
      $("status").textContent = "Máy chủ trống";
      return;
    }
    if (confirm("Thay dữ liệu máy này bằng bản trên máy chủ?")) {
      replaceData(remote.data, null, true);
      revision = remote.revision;
      localStorage.setItem(KEY + "_revision", revision);
    }
  });
  bind("push", async () => {
    check(
      !locked && source === localStorage.getItem(KEY),
      "Tải lại trang trước khi đồng bộ.",
    );
    const version =
      revision ?? Number(localStorage.getItem(KEY + "_revision") || 0);
    if (!confirm("Gửi toàn bộ dữ liệu lên máy chủ cá nhân?")) return;
    const result = await request("write", { revision: version, data: state });
    revision = result.revision;
    localStorage.setItem(KEY + "_revision", revision);
    $("status").textContent = "Đã lưu phiên bản " + revision;
  });
});
bind("assistant", () => {
  panel(
    "Trợ lý AI",
    '<p>Gửi nội dung nhập bên dưới tới OpenAI qua máy chủ Studio. Có thể mất phí. Hãy kiểm tra lại kết quả.</p><select id="intent"><option value="correct">Sửa câu</option><option value="explain">Giải thích từ</option><option value="quiz">Tạo bài tập</option></select><textarea rows="4" id="promptText"></textarea>' +
      button("ask", "Gửi AI", true),
  );
  bind("ask", async () => {
    $("status").textContent = "Đang xử lý…";
    const el = $("status");
    el.textContent = await request("ai", {
      action: $("intent").value,
      text: $("promptText").value,
    });
  });
});
bind("aiImport", async () => {
  const raw = $("rawVocabInput").value;
  if (
    !confirm(
      "Gửi văn bản này qua máy chủ tới OpenAI để tạo bài? Có thể mất phí.",
    )
  )
    return;
  const result = await request("ai", { action: "lesson", text: raw });
  const words = parseWords(result.trim());
  check(raw === $("rawVocabInput").value, "Nội dung đã thay đổi");
  $("rawVocabInput").value = JSON.stringify(words, null, 2);
});

function originalFocus(q) {
  return ["生气", "结婚", "不仅", "吃素", "发"][
    officialBoyaLessons[0].exercises.indexOf(q)
  ];
}
function optionHints(text) {
  return text.replace(/(\([^()\u4e00-\u9fff]+\))$/, "<span data-pin>$1</span>");
}
function questionHints(text) {
  return text
    .replace(/^(Từ "[^"]+" )(\([^()]+\))/, "$1<span data-pin>$2</span>")
    .replace(/(\(Nghĩa: .*\))$/, "<span data-vi>$1</span>");
}
function maskExercise(reveal = false) {
  for (const [attr, id] of [
    ["pin", "maskPin"],
    ["vi", "maskVi"],
  ]) {
    $("exerciseContainer")
      .querySelectorAll("[data-" + attr + "]")
      .forEach((el) => (el.hidden = !reveal && $(id).checked));
  }
}
function finishExercise(q, correct, box) {
  maskExercise(true);
  const w = current().words.find((w) => w.word === q.focus);
  if (!w) return;
  if (!box.dataset.scored) {
    try {
      grade(w, correct);
      box.dataset.scored = "true";
    } catch (err) {
      alert(err.message);
    }
  }
  const feedback = document.createElement("p");
  feedback.textContent = [
    w.word,
    w.pinyin,
    w.meaning,
    w.exampleCn,
    w.examplePinyin,
    w.exampleVi,
  ]
    .filter(Boolean)
    .join(" • ");
  box.append(feedback);
}
