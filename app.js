// ===== Logic app học tiếng Nhật N5 =====

const app = document.getElementById("app");
const nav = document.getElementById("nav");

const sections = [
  { id: "hira", label: "Hiragana", run: () => renderKana("hira") },
  { id: "kata", label: "Katakana", run: () => renderKana("kata") },
  { id: "vocab", label: "Từ vựng", run: renderVocab },
  { id: "kanji", label: "Kanji", run: renderKanji },
  { id: "radical", label: "Bộ thủ", run: renderRadical },
  { id: "grammar", label: "Ngữ pháp", run: renderGrammar },
  { id: "draw", label: "Tập vẽ", run: renderDraw },
  { id: "listen", label: "Nghe", run: renderListen },
  { id: "quiz", label: "Trắc nghiệm", run: renderQuizMenu }
];

let mode = sessionStorage.getItem("jap_mode") || "study";

function heading(title, body) {
  return '<div class="card"><h2>' + title + '</h2>' + body + '</div>';
}

function renderNav() {
  const current = sessionStorage.getItem("jap_section") || "hira";
  nav.innerHTML = "";
  sections.forEach(s => {
    const b = document.createElement("button");
    b.textContent = s.label;
    if (s.id === current) b.classList.add("active");
    b.onclick = () => {
      sessionStorage.setItem("jap_section", s.id);
      renderNav();
      s.run();
    };
    nav.appendChild(b);
  });
}

function kanaTabs(list) {
  return '<div class="tabs">' +
    '<button class="' + (mode === "study" ? "active" : "") + '" onclick="setMode(\'study\',\'' + list + '\')">Xem bảng</button>' +
    '<button class="' + (mode === "learn" ? "active" : "") + '" onclick="setMode(\'learn\',\'' + list + '\')">Tự kiểm tra (ấn để hiện)</button>' +
    '</div>';
}

// ===== Hiragana / Katakana =====
function renderKana(list) {
  const data = list === "hira" ? HIRAGANA : KATAKANA;
  const title = list === "hira" ? "Hiragana" : "Katakana";
  const order = data.map((_, i) => i);
  if (mode === "learn") {
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
  }

  const cells = data.map((k, i) => {
    if (mode === "learn") {
      const real = order[i];
      return '<button class="cell cell-btn" data-i="' + real + '"><span class="jap">' + data[real].jap + '</span><span class="rom">?</span></button>';
    }
    return '<div class="cell"><span class="jap">' + k.jap + '</span><span class="rom">' + k.rom + '</span></div>';
  }).join("");

  app.innerHTML = heading(title, kanaTabs(list)) +
    '<div class="card"><div class="grid">' + cells + '</div>' +
    (mode === "learn" ? '<p style="color:#888;margin-top:12px">Ấn vào từng ô để lật xem cách đọc.</p>' : '') +
    '</div>';

  if (mode === "learn") {
    app.querySelectorAll(".cell-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const k = data[parseInt(btn.dataset.i)];
        btn.innerHTML = '<span class="jap">' + k.jap + '</span><span class="rom">' + k.rom + '</span>';
        btn.classList.remove("cell-btn");
      });
    });
  }
}

function setMode(m, list) {
  mode = m;
  sessionStorage.setItem("jap_mode", m);
  renderKana(list);
}
window.setMode = setMode;

// ===== Từ vựng =====
let vocabLesson = parseInt(sessionStorage.getItem("jap_lesson") || "0");
let vocabSelected = [];   // mảng tick của từ vựng bài hiện tại

function renderVocab() {
  const list = vocabLesson === 0 ? VOCAB_MINNA : VOCAB_MINNA.filter(v => v.lesson === vocabLesson);
  if (vocabSelected.length !== list.length) vocabSelected = list.map(() => true);

  const btnTxt = function(l) {
    return '<button class="' + (vocabLesson === l ? "active" : "") + '" onclick="setVocabLesson(' + l + ')">' + (l === 0 ? "Tất cả" : "Bài " + l) + '</button>';
  };
  const tabHtml = '<div class="tabs">' + btnTxt(0) +
    Array.from({ length: 25 }, (_, i) => btnTxt(i + 1)).join("") +
    '</div>';

  app.innerHTML = heading("Từ vựng Minna no Nihongo (bài 1-25)", tabHtml) +
    '<div class="card">' +
    '<div style="margin-bottom:14px;display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
      '<button class="btn small" onclick="startVocabQuiz()">📝 Luyện tập từ đã tick (' + vocabSelected.filter(Boolean).length + ' từ)</button>' +
      '<button class="btn small ghost" onclick="setAllVocab(true)">Tích hết</button>' +
      '<button class="btn small ghost" onclick="setAllVocab(false)">Bỏ chọn</button>' +
    '</div>' +
    '<div class="progress">' + list.length + ' từ</div>' +
    list.map((v, i) =>
      '<div class="vocab" data-i="' + i + '" onclick="toggleVocab(' + i + ')">' +
        '<input type="checkbox" class="vocab-check" data-i="' + i + '" ' + (vocabSelected[i] ? "checked" : "") + ' onclick="event.stopPropagation()">' +
        '<span class="vemoji">' + vocabEmoji(v) + '</span>' +
        '<button class="spk" onclick="speak(\'' + v.jap + '\',\'' + v.kana + '\');event.stopPropagation();return false;" title="Nghe phát âm">🔊</button>' +
        '<span class="jap">' + v.jap + '</span>' +
        '<span class="read">' + v.kana + '</span>' +
        '<span class="mean">' + v.mean + '</span>' +
        '<span class="tag">' + v.romaji + '</span>' +
      '</div>').join("") +
    '</div>';

  app.querySelectorAll(".vocab-check").forEach(cb => {
    cb.addEventListener("change", () => {
      vocabSelected[parseInt(cb.dataset.i)] = cb.checked;
      const n = vocabSelected.filter(Boolean).length;
      const btn = app.querySelector("button[onclick*=\"startVocabQuiz\"]");
      if (btn) btn.textContent = "📝 Luyện tập từ đã tick (" + n + " từ)";
    });
  });
}

function toggleVocab(i) {
  vocabSelected[i] = !vocabSelected[i];
  const cb = app.querySelector('.vocab-check[data-i="' + i + '"]');
  if (cb) { cb.checked = vocabSelected[i]; cb.indeterminate = false; }
  const n = vocabSelected.filter(Boolean).length;
  const btn = app.querySelector("button[onclick*=\"startVocabQuiz\"]");
  if (btn) btn.textContent = "📝 Luyện tập từ đã tick (" + n + " từ)";
}
window.toggleVocab = toggleVocab;

function setAllVocab(val) {
  vocabSelected = vocabSelected.map(() => val);
  renderVocab();
  return false;
}
window.setAllVocab = setAllVocab;

function startVocabQuiz() {
  const list = vocabLesson === 0 ? VOCAB_MINNA : VOCAB_MINNA.filter(v => v.lesson === vocabLesson);
  const chosen = list.filter((_, i) => vocabSelected[i]);
  if (!chosen.length) { alert("Bạn chưa chọn từ nào. Hãy tick vào từ cần luyện."); return; }
  startQuiz("vocab", chosen);
}
window.startVocabQuiz = startVocabQuiz;

// Đọc phát âm tiếng Nhật bằng Web Speech API
let _voices = [];

function pickJapaneseVoice() {
  if (!_voices.length) _voices = window.speechSynthesis.getVoices();
  const jp = _voices.filter(v => (v.lang || "").toLowerCase().startsWith("ja"));
  if (!jp.length) return null;
  const rank = function(v) {
    const n = (v.name || "").toLowerCase();
    let s = 0;
    if (n.includes("natural")) s += 6;
    if (n.includes("google")) s += 5;
    if (n.includes("haruka")) s += 3;
    if (n.includes("ayumi") || n.includes("japanese")) s += 2;
    if (v.localService) s += 1;
    return s;
  };
  return jp.sort((a, b) => rank(b) - rank(a))[0];
}

function speak(text, fallback) {
  if (!("speechSynthesis" in window)) { alert("Trình duyệt không hỗ trợ đọc tiếng nói."); return; }
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(fallback || text);
  u.lang = "ja-JP";
  u.rate = 0.85;
  u.pitch = 1.0;
  u.volume = 1.0;
  const v = pickJapaneseVoice();
  if (v) u.voice = v;
  synth.speak(u);

  // getVoices thường tải muộn; lần đầu chưa có giọng thì thử lại
  if (!_voices.length) {
    setTimeout(() => {
      _voices = window.speechSynthesis.getVoices();
      const v2 = pickJapaneseVoice();
      if (v2 && !_voices.some(x => x === v)) { u.voice = v2; try { synth.speak(u); } catch (e) {} }
    }, 400);
  }
}
window.speak = speak;

function setVocabLesson(l) {
  vocabLesson = l;
  sessionStorage.setItem("jap_lesson", String(l));
  renderVocab();
}
window.setVocabLesson = setVocabLesson;

// ===== Kanji =====
function renderKanji() {
  app.innerHTML = heading("Kanji N5 cơ bản",
    '<div class="card"><div class="grid">' +
    KANJI.map(k =>
      '<div class="cell">' +
        '<span class="jap">' + k.kanji + '</span>' +
        '<span class="rom">' + k.kana + '</span>' +
        '<span style="color:#555;font-size:0.85rem;display:block;margin-top:4px">' + k.mean + '</span>' +
      '</div>'
    ).join("") +
    '</div></div>');
}

// ===== Bộ thủ =====
function renderRadical() {
  const unique = Object.keys(RADICALS)
    .map(k => ({ kanji: k, rad: RADICALS[k] }))
    .sort((a, b) => a.kanji.localeCompare(b.kanji, "ja"));
  app.innerHTML = heading("Bộ thủ Kanji N5",
    '<div class="progress">' + unique.length + ' kanji có bộ thủ</div>' +
    '<div class="card"><div class="grid rad-grid">' +
    unique.map(r =>
      '<div class="cell rad-cell">' +
        '<span class="jap">' + r.kanji + '</span>' +
        '<span class="rad">' + r.rad + '</span>' +
      '</div>'
    ).join("") +
    '</div></div>');
}
let grammarLesson = parseInt(sessionStorage.getItem("jap_gl") || "0");

function renderGrammar() {
  const list = grammarLesson === 0 ? GRAMMAR_MINNA : GRAMMAR_MINNA.filter(g => g.lesson === grammarLesson);
  const btnTxt = function(l) {
    return '<button class="' + (grammarLesson === l ? "active" : "") + '" onclick="setGrammarLesson(' + l + ')">' + (l === 0 ? "Tất cả" : "Bài " + l) + '</button>';
  };
  const tabHtml = '<div class="tabs">' + btnTxt(0) +
    Array.from({ length: 25 }, (_, i) => btnTxt(i + 1)).join("") +
    '</div>';

  app.innerHTML = heading("Ngữ pháp Minna no Nihongo (bài 1-25)", tabHtml) +
    '<div class="progress">📚 ' + list.length + ' mẫu ngữ pháp</div>' +
    list.map(g =>
      '<div class="card grammar-card">' +
        '<div class="grammar-head">' +
          '<span class="lesson-badge">Bài ' + g.lesson + '</span>' +
          '<span class="pattern">' + g.pattern + '</span>' +
        '</div>' +
        '<div class="usage">💡 ' + g.usage + '</div>' +
        '<div class="example">' +
          '<span class="ex-jap">' + g.ex + '</span>' +
          '<span class="ex-vi">→ ' + g.ex_vi + '</span>' +
        '</div>' +
      '</div>').join("");
}

function setGrammarLesson(l) {
  grammarLesson = l;
  sessionStorage.setItem("jap_gl", String(l));
  renderGrammar();
}
window.setGrammarLesson = setGrammarLesson;

// ===== Tập vẽ chữ (so khớp hình ảnh) =====
const DRAW_SIZE = 240;
let currentChar = null;
let userCanvas = null;
let userCtx = null;
let isDrawing = false;
let drawSet = sessionStorage.getItem("jap_drawset") || "hira";

const DRAW_SETS = {
  hira: { label: "Hiragana", list: HIRAGANA },
  kata: { label: "Katakana", list: KATAKANA },
  kanji: { label: "Kanji", list: KANJI }
};

function renderDraw() {
  currentChar = randomChar();
  app.innerHTML = heading("Tập vẽ chữ",
    '<div class="card" style="text-align:center">' +
      '<div style="font-size:1.2rem;color:#888">Chọn bảng chữ để tập:</div>' +
      '<div class="tabs">' +
        Object.keys(DRAW_SETS).map(k =>
          '<button class="' + (k === drawSet ? "active" : "") + '" onclick="setDrawSet(\'' + k + '\')">' + DRAW_SETS[k].label + '</button>'
        ).join("") +
      '</div>' +
    '</div>' +
    '<div class="card" style="text-align:left">' +
      '<h3 style="margin-top:0">✏️ Quy tắc thứ tự nét</h3>' +
      '<ul style="margin:0;padding-left:20px;line-height:1.9">' +
        '<li><b>Từ trên xuống dưới</b> — viết nét trên trước.</li>' +
        '<li><b>Từ trái qua phải</b> — viết nét trái trước.</li>' +
        '<li>Nét <b>ngang</b> viết trước nét <b>dọc</b> (trong chữ kanji).</li>' +
        '<li>Viết nét <b>đứng thẳng, sạch sẽ</b>, điểm dừng rõ ràng.</li>' +
        '<li>Khi gặp ký tự ghép hai bộ phận: viết <b>phần trên/trái trước</b>, phần dưới/phải sau.</li>' +
      '</ul>' +
    '</div>' +
    '<div class="card" style="text-align:center" id="drawTarget">' +
      '<div style="font-size:1.2rem;color:#888">Hãy vẽ lại chữ này:</div>' +
      '<div style="font-size:4rem;margin:6px 0" >' + currentChar.jap + '</div>' +
      '<div class="rom" style="font-size:1.2rem;color:#888">' + currentChar.rom + '</div>' +
    '</div>' +
    '<div class="card" style="text-align:center">' +
      '<div class="draw-wrap">' +
        '<canvas id="guideCanvas" width="' + DRAW_SIZE + '" height="' + DRAW_SIZE + '"></canvas>' +
        '<canvas id="drawCanvas" width="' + DRAW_SIZE + '" height="' + DRAW_SIZE + '"></canvas>' +
      '</div>' +
      '<div style="margin-top:12px">' +
        '<button class="btn small" onclick="clearCanvas()">🗑 Xóa hết</button>' +
        '<button class="btn small wrong-btn" onclick="nextChar(false)">↪ Chữ khác</button>' +
        '<button class="btn small correct-btn" onclick="checkDrawing()">✓ Kiểm tra</button>' +
      '</div>' +
      '<div id="drawResult" style="font-size:1.3rem;margin-top:10px"></div>' +
    '</div>');

  userCanvas = document.getElementById("drawCanvas");
  userCtx = userCanvas.getContext("2d");
  userCtx.lineWidth = 14;
  userCtx.lineCap = "round";
  userCtx.lineJoin = "round";
  userCtx.strokeStyle = "#333";
  drawGuide();

  const pos = (e) => {
    const r = userCanvas.getBoundingClientRect();
    const ev = e.touches ? e.touches[0] : e;
    return { x: (ev.clientX - r.left) * (DRAW_SIZE / r.width),
             y: (ev.clientY - r.top) * (DRAW_SIZE / r.height) };
  };
  userCanvas.addEventListener("mousedown", e => { isDrawing = true; userCtx.beginPath(); const p = pos(e); userCtx.moveTo(p.x, p.y); });
  userCanvas.addEventListener("mousemove", e => { if (!isDrawing) return; const p = pos(e); userCtx.lineTo(p.x, p.y); userCtx.stroke(); });
  window.addEventListener("mouseup", () => isDrawing = false);
  userCanvas.addEventListener("touchstart", e => { e.preventDefault(); isDrawing = true; userCtx.beginPath(); const p = pos(e); userCtx.moveTo(p.x, p.y); });
  userCanvas.addEventListener("touchmove", e => { e.preventDefault(); if (!isDrawing) return; const p = pos(e); userCtx.lineTo(p.x, p.y); userCtx.stroke(); });
  userCanvas.addEventListener("touchend", () => isDrawing = false);
}
window.renderDraw = renderDraw;

function drawGuide() {
  const guide = document.getElementById("guideCanvas");
  if (!guide) return;
  const gctx = guide.getContext("2d");
  gctx.clearRect(0, 0, DRAW_SIZE, DRAW_SIZE);

  // Mã hex 5 ký tự của ký tự hiện tại
  const hex = currentChar.jap.codePointAt(0).toString(16).padStart(5, "0");
  const strokes = STROKES[hex];

  if (strokes && strokes.length) {
    // Canvas gốc của KanjiVG là 109x109
    const s = DRAW_SIZE / 109;
    gctx.setTransform(s, 0, 0, s, 0, 0);
    gctx.lineWidth = 3;
    gctx.lineCap = "round";
    gctx.lineJoin = "round";
    gctx.strokeStyle = "#7d7d7d";
    // Khối bounding box để tính điểm đặt số
    for (let i = 0; i < strokes.length; i++) {
      const p = new Path2D(strokes[i]);
      gctx.stroke(p);
    }
    // Vẽ số thứ tự nét tại điểm bắt đầu (điểm M đầu tiên)
    gctx.setTransform(1, 0, 0, 1, 0, 0);
    for (let i = 0; i < strokes.length; i++) {
      const start = pathStart(strokes[i], s);
      drawStrokeNumber(gctx, start.x, start.y, i + 1);
    }
  } else {
    // Fallback: vẽ chữ mờ fill nếu không có dữ liệu nét
    gctx.textAlign = "center"; gctx.textBaseline = "middle";
    gctx.font = "170px 'Yu Gothic', 'MS Mincho', 'Hiragino Mincho ProN', serif";
    gctx.fillStyle = "#cfcfcf";
    gctx.fillText(currentChar.jap, DRAW_SIZE / 2, DRAW_SIZE / 2 + 10);
  }
}

// Lấy tọa độ bắt đầu (lệnh M đầu tiên) của path
function pathStart(d, scale) {
  const m = d.match(/M\s*(-?[\d.]+),?\s*(-?[\d.]+)/);
  if (m) return { x: parseFloat(m[1]) * scale, y: parseFloat(m[2]) * scale };
  return { x: DRAW_SIZE / 2, y: DRAW_SIZE / 2 };
}

function drawStrokeNumber(ctx, x, y, num) {
  ctx.beginPath();
  ctx.arc(x, y, 11, 0, Math.PI * 2);
  ctx.fillStyle = "#ff5252";
  ctx.fill();
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#fff";
  ctx.font = "bold 13px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(num, x, y + 0.5);
}

function randomChar() {
  const set = DRAW_SETS[drawSet];
  const list = set.list;
  const c = list[Math.floor(Math.random() * list.length)];
  if (drawSet === "kanji") {
    return { jap: c.kanji, rom: c.kana + " (" + c.mean + ")" };
  }
  return c;
}

function setDrawSet(k) {
  drawSet = k;
  sessionStorage.setItem("jap_drawset", k);
  renderDraw();
}
window.setDrawSet = setDrawSet;

function clearCanvas() {
  userCtx.clearRect(0, 0, DRAW_SIZE, DRAW_SIZE);
  document.getElementById("drawResult").textContent = "";
}

function binarize(data) {
  const bin = new Uint8Array(data.length / 4);
  for (let i = 0, j = 0; i < data.length; i += 4, j++) {
    const alpha = data[i + 3];
    const lum = 0.3 * data[i] + 0.6 * data[i + 1] + 0.1 * data[i + 2];
    bin[j] = (alpha > 40 && lum < 200) ? 1 : 0;
  }
  return bin;
}

// Cắt khung chứa nét chữ rồi thu về lưới size x size để dễ so sánh
function normalize(bin, size) {
  let minX = DRAW_SIZE, minY = DRAW_SIZE, maxX = -1, maxY = -1;
  for (let y = 0; y < DRAW_SIZE; y++) {
    for (let x = 0; x < DRAW_SIZE; x++) {
      if (bin[y * DRAW_SIZE + x]) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < 0) return null;
  const bw = maxX - minX + 1, bh = maxY - minY + 1;
  const grid = new Uint8Array(size * size);
  for (let gy = 0; gy < size; gy++) {
    for (let gx = 0; gx < size; gx++) {
      const sx = Math.min(DRAW_SIZE - 1, minX + Math.floor((gx + 0.5) * bw / size));
      const sy = Math.min(DRAW_SIZE - 1, minY + Math.floor((gy + 0.5) * bh / size));
      if (bin[sy * DRAW_SIZE + sx]) grid[gy * size + gx] = 1;
    }
  }
  return grid;
}

function similarity(a, b) {
  const n = a.length;
  let inter = 0, sum = 0;
  for (let i = 0; i < n; i++) {
    const va = a[i], vb = b[i];
    sum += va + vb;
    if (va && vb) inter++;
  }
  return sum === 0 ? 0 : (2 * inter) / sum;
}

function checkDrawing() {
  if (!userCtx) return;
  const target = document.createElement("canvas");
  target.width = DRAW_SIZE; target.height = DRAW_SIZE;
  const tctx = target.getContext("2d");
  tctx.textAlign = "center"; tctx.textBaseline = "middle";
  tctx.font = "170px 'Yu Gothic', 'MS Mincho', 'Hiragino Mincho ProN', serif";
  tctx.fillText(currentChar.jap, DRAW_SIZE / 2, DRAW_SIZE / 2 + 10);

  const uBin = binarize(userCtx.getImageData(0, 0, DRAW_SIZE, DRAW_SIZE).data);
  const tBin = binarize(tctx.getImageData(0, 0, DRAW_SIZE, DRAW_SIZE).data);
  const uGrid = normalize(uBin, 48);
  const tGrid = normalize(tBin, 48);

  let score = 0;
  if (uGrid && tGrid) {
    score = similarity(uGrid, tGrid);
  } else if (uGrid) {
    score = 0;
  }

  const result = document.getElementById("drawResult");
  const pct = Math.round(score * 100);
  const pass = score >= 0.30;
  result.innerHTML = pass
    ? '✅ Đúng! Độ khớp ' + pct + '% — rất tốt!'
    : '❌ Chưa đúng (khớp ' + pct + '%). Vẽ đè lên nét mờ cho khớp nhé.';
  result.style.color = pass ? "#2e7d32" : "#d32f2f";
}

window.checkDrawing = checkDrawing;
window.clearCanvas = clearCanvas;

function nextChar(fromCheck) {
  currentChar = randomChar();
  clearCanvas();
  drawGuide();
  const card = document.getElementById("drawTarget");
  if (card) {
    card.innerHTML =
      '<div style="font-size:1.2rem;color:#888">Hãy vẽ lại chữ này:</div>' +
      '<div style="font-size:4rem;margin:6px 0">' + currentChar.jap + '</div>' +
      '<div class="rom" style="font-size:1.2rem;color:#888">' + currentChar.rom + '</div>';
  }
}
window.nextChar = nextChar;

// ===== Trắc nghiệm =====
function renderQuizMenu() {
  app.innerHTML = heading("Trắc nghiệm N5", '') +
    '<div class="card">' +
      '<p>Chọn một chủ đề để luyện tập (mỗi lượt 10 câu ngẫu nhiên):</p>' +
      '<div class="tabs">' +
        '<button onclick="startQuiz(\'hira\')">Hiragana</button>' +
        '<button onclick="startQuiz(\'kata\')">Katakana</button>' +
        '<button onclick="startQuiz(\'vocab\')">Từ vựng</button>' +
        '<button onclick="startQuiz(\'kanji\')">Kanji</button>' +
      '</div>' +
    '</div>';
}
window.renderQuizMenu = renderQuizMenu;

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function startQuiz(type, customPool) {
  let qs;
  if (type === "hira") qs = HIRAGANA.map(x => ({ q: x.jap, a: x.rom, kind: "hira" }));
  else if (type === "kata") qs = KATAKANA.map(x => ({ q: x.jap, a: x.rom, kind: "kata" }));
  else if (type === "vocab") {
    const pool = customPool
      ? customPool
      : (vocabLesson === 0 ? VOCAB_MINNA : VOCAB_MINNA.filter(v => v.lesson === vocabLesson));
    qs = pool.map(x => ({ q: x.jap, a: x.mean, kind: "vocab", emoji: vocabEmoji(x), kana: x.kana }));
  }
  else qs = KANJI.map(x => ({ q: x.kanji, a: x.mean, kind: "kanji" }));

  sessionStorage.setItem("jap_quiz", JSON.stringify(shuffle(qs)));
  sessionStorage.setItem("jap_qindex", "0");
  sessionStorage.setItem("jap_score", "0");
  sessionStorage.setItem("jap_wrong", JSON.stringify([]));
  renderQuestion();
}
window.startQuiz = startQuiz;

function renderQuestion() {
  const qs = JSON.parse(sessionStorage.getItem("jap_quiz") || "[]");
  const idx = parseInt(sessionStorage.getItem("jap_qindex") || "0");

  if (idx >= qs.length) {
    const score = parseInt(sessionStorage.getItem("jap_score") || "0");
    const total = qs.length;
    const wrongs = JSON.parse(sessionStorage.getItem("jap_wrong") || "[]");
    const msg = score === total ? "Hoàn hảo! Bạn giỏi lắm! 🌟"
      : score >= total / 2 ? "Khá tốt, làm thêm nhé! 😊"
      : "Chưa ổn, đừng nản, cứ học tiếp! 💪";
    app.innerHTML = heading("Kết quả",
      '<div class="card">' +
        '<div style="text-align:center;font-size:2.5rem">' + score + ' / ' + total + '</div>' +
        '<p style="text-align:center;font-size:1.2rem;color:#2e7d32">' + msg + '</p>' +
        '<div style="text-align:center"><button class="btn" onclick="renderQuizMenu()">Làm bài khác</button></div>' +
      '</div>' +
      (wrongs.length > 0
        ? '<div class="card"><h3>❌ Những câu bạn chọn sai (' + wrongs.length + ')</h3>' +
          wrongs.map(w =>
            '<div class="wrong-review">' +
              '<span class="wr-q">' + w.q + '</span>' +
              (w.emoji ? '<span class="wr-emoji">' + w.emoji + '</span>' : '') +
              '<span class="wr-line"><b>✅ Đúng:</b> ' + w.a + '</span>' +
              '<span class="wr-line wrong-txt"><b>❌ Bạn chọn:</b> ' + w.picked + '</span>' +
            '</div>'
          ).join("") +
        '</div>'
        : '<div class="card" style="text-align:center;color:#2e7d32">🎉 Không có câu nào sai!</div>'));
    return;
  }

  const q = qs[idx];
  const wrongs = shuffle(qs.map(x => x.a).filter(a => a !== q.a)).slice(0, 3);
  const choices = shuffle([q.a].concat(wrongs));

  app.innerHTML = heading("Trắc nghiệm N5",
    '<div class="progress">Câu ' + (idx + 1) + ' / ' + qs.length +
    ' • Đúng: ' + (sessionStorage.getItem("jap_score") || "0") + '</div>' +
    '<div class="card" id="quizArea">' +
      '<div class="text-align" style="text-align:center;color:#888">' +
        (q.kind === "vocab" ? "Nghĩa của từ sau là gì?" : "Ký tự này đọc là gì?") +
      '</div>' +
      (q.kind === "vocab" && q.emoji ? '<div class="quiz-emoji">' + q.emoji + '</div>' : '') +
      '<div class="text-align" style="text-align:center;margin:10px 0">' +
        '<div style="font-size:3rem;line-height:1.2">' + q.q + '</div>' +
        (q.kind === "vocab" && q.kana ? '<div style="font-size:1.4rem;color:#666;margin-top:4px">' + q.kana + '</div>' : '') +
        (q.kind === "vocab"
          ? '<button class="spk quiz-spk" onclick="speak(\'' + q.q + '\',\'' + (q.kana ? q.kana : q.q) + '\')" title="Nghe phát âm">🔊</button>'
          : '') +
      '</div>' +
      choices.map((c, i) => '<button class="choice" data-ans="' + c + '">' + String.fromCharCode(65 + i) + '. ' + c + '</button>').join("") +
    '</div>');

  app.querySelectorAll(".choice").forEach(btn => {
    btn.addEventListener("click", () => {
      const chosen = btn.dataset.ans;
      if (chosen === q.a) {
        btn.classList.add("correct");
        sessionStorage.setItem("jap_score", String(parseInt(sessionStorage.getItem("jap_score") || "0") + 1));
      } else {
        btn.classList.add("wrong");
        const wrongs = JSON.parse(sessionStorage.getItem("jap_wrong") || "[]");
        wrongs.push({ q: q.q, a: q.a, picked: chosen, emoji: q.emoji || "" });
        sessionStorage.setItem("jap_wrong", JSON.stringify(wrongs));
      }
      app.querySelectorAll(".choice").forEach(o => {
        if (o.dataset.ans === q.a) o.classList.add("correct");
        o.disabled = true;
      });
      // Hiện nút chuyển câu, không tự nhảy
      const nav = document.createElement("div");
      nav.style.cssText = "text-align:center;margin-top:16px";
      const next = document.createElement("button");
      next.className = "btn";
      next.textContent = (idx + 1 >= qs.length) ? "Xem kết quả 🏁" : "Câu tiếp theo";
      next.onclick = () => {
        sessionStorage.setItem("jap_qindex", String(idx + 1));
        renderQuestion();
      };
      nav.appendChild(next);
      app.querySelector("#quizArea").appendChild(nav);
    });
  });
}
window.renderQuestion = renderQuestion;

// ===== Luyện nghe (Nghe) =====
let listenLesson = 0;
let listenQs = [];
let listenIdx = 0;
let listenScore = 0;
let listenWrong = [];

function renderListen() {
  const btnTxt = function(l) {
    return '<button class="' + (listenLesson === l ? "active" : "") + '" onclick="setListenLesson(' + l + ')">' + (l === 0 ? "Tất cả" : "Bài " + l) + '</button>';
  };
  const tabHtml = '<div class="tabs">' + btnTxt(0) +
    Array.from({ length: 25 }, (_, i) => btnTxt(i + 1)).join("") +
    '</div>';

  app.innerHTML = heading("Luyện nghe N5 (Minna bài 1-25)", tabHtml) +
    '<div class="card">' +
      '<p>Bài tập nghe dùng giọng đọc tiếng Nhật (Web Speech API). Nghe từ rồi chọn đúng nghĩa:</p>' +
      '<div style="text-align:center"><button class="btn" onclick="startListen()">🎧 Bắt đầu luyện nghe</button></div>' +
    '</div>';
}
window.renderListen = renderListen;

function setListenLesson(l) {
  listenLesson = l;
  renderListen();
}
window.setListenLesson = setListenLesson;

function startListen() {
  let pool = listenLesson === 0 ? VOCAB_MINNA : VOCAB_MINNA.filter(v => v.lesson === listenLesson);
  if (pool.length < 4) pool = VOCAB_MINNA;
  listenQs = shuffle(pool).slice(0, 10);
  listenIdx = 0;
  listenScore = 0;
  listenWrong = [];
  renderListenQuestion();
}
window.startListen = startListen;

function renderListenQuestion() {
  if (listenIdx >= listenQs.length) {
    const total = listenQs.length;
    const msg = listenScore === total ? "Rất giỏi! 🎧🌟"
      : listenScore >= total / 2 ? "Khá tốt, tập thêm nhé! 😊"
      : "Cần luyện thêm, đừng nản! 💪";
    app.innerHTML = heading("Kết quả luyện nghe",
      '<div class="card">' +
        '<div style="text-align:center;font-size:2.5rem">' + listenScore + ' / ' + total + '</div>' +
        '<p style="text-align:center;font-size:1.2rem;color:#2e7d32">' + msg + '</p>' +
        '<div style="text-align:center"><button class="btn" onclick="renderListen()">Luyện lại bài khác</button></div>' +
      '</div>' +
      (listenWrong.length > 0
        ? '<div class="card"><h3>❌ Những từ bạn nghe nhầm (' + listenWrong.length + ')</h3>' +
          listenWrong.map(w =>
            '<div class="vocab">' +
              '<button class="spk" onclick="speak(\'' + w.kana + '\')">🔊</button>' +
              '<span class="jap">' + w.jap + '</span>' +
              '<span class="read">' + w.kana + '</span>' +
              '<span class="mean">' + w.a + '</span>' +
            '</div>'
          ).join("") +
        '</div>' : ''));
  return;
}

  const q = listenQs[listenIdx];
  const wrongs = shuffle(listenQs.map(x => x.kana).filter(a => a !== q.kana)).slice(0, 3);
  const choices = shuffle([q.kana].concat(wrongs));

  app.innerHTML = heading("Luyện nghe",
    '<div class="progress">Câu ' + (listenIdx + 1) + ' / ' + listenQs.length +
    ' • Đúng: ' + listenScore + '</div>' +
    '<div class="card" id="listenArea">' +
      '<div style="text-align:center;color:#888">Nhấn nút để nghe, rồi chọn từ nghe được:</div>' +
      '<div style="text-align:center;margin:14px 0">' +
        '<button class="btn correct-btn" onclick="speak(\'' + q.kana + '\')">🔊 Nghe lại</button>' +
      '</div>' +
      '<div style="text-align:center;font-size:1.4rem;margin-bottom:12px">' + q.jap + '</div>' +
      '<div style="text-align:center;color:#777;margin-bottom:8px">→ chọn cách đọc đúng</div>' +
      choices.map((c, i) => '<button class="choice" data-ans="' + c + '">' + String.fromCharCode(65 + i) + '. ' + c + '</button>').join("") +
    '</div>');

  app.querySelectorAll(".choice").forEach(btn => {
    btn.addEventListener("click", () => {
      const chosen = btn.dataset.ans;
      const correct = chosen === q.kana;
      if (correct) listenScore++;
      else listenWrong.push({ jap: q.jap, kana: q.kana, a: q.kana, picked: chosen });
      app.querySelectorAll(".choice").forEach(o => {
        if (o.dataset.ans === q.kana) o.classList.add("correct");
        o.disabled = true;
      });
      if (!correct) btn.classList.add("wrong");
      const navEl = document.createElement("div");
      navEl.style.cssText = "text-align:center;margin-top:16px";
      const next = document.createElement("button");
      next.className = "btn";
      next.textContent = (listenIdx + 1 >= listenQs.length) ? "Xem kết quả 🏁" : "Câu tiếp theo";
      next.onclick = () => { listenIdx++; renderListenQuestion(); };
      navEl.appendChild(next);
      app.querySelector("#listenArea").appendChild(navEl);
    });
  });
}

// ===== Khởi động =====
renderNav();
const startSec = sessionStorage.getItem("jap_section") || "hira";
sections.filter(s => s.id === startSec)[0].run();