/* ============================================================
   Scratch Lab - block drawing + a tiny stage that can run scripts
   ------------------------------------------------------------
   Scripts are written as plain text, one block per line:

     ev when 🏁 clicked
     ctl repeat (4)
       mo move (100) steps
       mo turn ↻ (90) degrees

   The first word is the block family (colour):
     ev events · mo motion · lo looks · so sound · ctl control
     se sensing · op operators · va variables · li lists
     my my blocks · pen pen
   Inside a block:
     (10)            round number input
     [hello]         text input  ([#ff0000] shows a colour swatch,
                                  [costume2 v] shows a dropdown)
     (op join ...)   a reporter block dropped inside the input
     {op ... }       a pointy true/false (boolean) block
   Indenting a line puts it inside the C-block above it.
   A line "ctl else" splits an if/else block.
   ============================================================ */

const BLOCK_CATS = {
  ev: { name: "Events", color: "#ffbf00", dark: "#cc9900" },
  mo: { name: "Motion", color: "#4c97ff", dark: "#3373cc" },
  lo: { name: "Looks", color: "#9966ff", dark: "#774dcb" },
  so: { name: "Sound", color: "#cf63cf", dark: "#bd42bd" },
  ctl: { name: "Control", color: "#ffab19", dark: "#cf8b17" },
  se: { name: "Sensing", color: "#5cb1d6", dark: "#2e8eb8" },
  op: { name: "Operators", color: "#59c059", dark: "#389438" },
  va: { name: "Variables", color: "#ff8c1a", dark: "#db6e00" },
  li: { name: "Lists", color: "#ff661a", dark: "#e64d00" },
  my: { name: "My Blocks", color: "#ff6680", dark: "#ff3355" },
  pen: { name: "Pen", color: "#0fbd8c", dark: "#0b8e69" },
};
const CAT_RE = /^(ev|mo|lo|so|ctl|se|op|va|li|my|pen)\s+/;
const C_RE = /^(repeat|forever|if|repeat until)\b/;

/* ---------- parsing ---------- */

function findClose(str, i, open, close) {
  let depth = 0;
  for (let j = i; j < str.length; j++) {
    if (str[j] === open) depth++;
    else if (str[j] === close) { depth--; if (depth === 0) return j; }
  }
  return str.length - 1;
}

// Break the inside of a block into text pieces and inputs.
function parseInline(text) {
  const parts = [];
  let buf = "";
  const flush = () => { if (buf.trim()) parts.push({ t: "text", v: buf.trim() }); buf = ""; };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "(" || ch === "[" || ch === "{") {
      const close = { "(": ")", "[": "]", "{": "}" }[ch];
      const end = findClose(text, i, ch, close);
      const inner = text.slice(i + 1, end);
      flush();
      if (ch === "[") {
        parts.push({ t: "str", v: inner });
      } else {
        const m = inner.match(CAT_RE);
        if (m) parts.push({ t: ch === "(" ? "rep" : "bool", cat: m[1], parts: parseInline(inner.slice(m[0].length)) });
        else if (ch === "(") parts.push({ t: "num", v: inner });
        else parts.push({ t: "bool", cat: null, parts: [] });
      }
      i = end;
    } else buf += ch;
  }
  flush();
  return parts;
}

// Turn script text into a tree of blocks.
function parseScript(src) {
  const lines = src.split("\n").filter((l) => l.trim());
  const root = { children: [] };
  const stack = [{ indent: -1, node: root, list: root.children }];
  for (const line of lines) {
    const indent = line.match(/^\s*/)[0].length;
    const body = line.trim();
    while (stack.length > 1 && indent <= stack[stack.length - 1].indent) {
      // "else" belongs to the C-block at the same indent
      if (body === "ctl else" && indent === stack[stack.length - 1].indent && stack[stack.length - 1].node.text.startsWith("if")) break;
      stack.pop();
    }
    const top = stack[stack.length - 1];
    if (body === "ctl else" && top.node.text && top.node.text.startsWith("if")) {
      top.node.elseChildren = [];
      top.list = top.node.elseChildren;
      continue;
    }
    // a whole-line reporter or boolean, shown on its own
    if (/^[({]/.test(body)) {
      top.list.push({ standalone: true, parts: parseInline(body) });
      continue;
    }
    const m = body.match(CAT_RE);
    const cat = m ? m[1] : "mo";
    const text = m ? body.slice(m[0].length) : body;
    const node = { cat, text, parts: parseInline(text), children: null };
    if (cat === "ctl" && C_RE.test(text)) node.children = [];
    top.list.push(node);
    if (node.children) stack.push({ indent, node, list: node.children });
  }
  return root.children;
}

/* ---------- drawing blocks as HTML ---------- */

function escHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function partsHtml(parts) {
  return parts.map((p) => {
    if (p.t === "text") return `<span class="bt">${escHtml(p.v)}</span>`;
    if (p.t === "num") return `<span class="bin num">${escHtml(p.v) || "&nbsp;"}</span>`;
    if (p.t === "str") {
      if (/^#[0-9a-f]{3,6}$/i.test(p.v)) return `<span class="bin swatch" style="background:${p.v}"></span>`;
      if (/ v$/.test(p.v)) return `<span class="bin drop">${escHtml(p.v.slice(0, -2))} ▾</span>`;
      return `<span class="bin str">${escHtml(p.v) || "&nbsp;"}</span>`;
    }
    if (p.t === "rep") return `<span class="rep" style="--c:${BLOCK_CATS[p.cat].color};--d:${BLOCK_CATS[p.cat].dark}">${partsHtml(p.parts)}</span>`;
    if (p.t === "bool") {
      if (!p.cat) return `<span class="bool empty"></span>`;
      return `<span class="bool" style="--c:${BLOCK_CATS[p.cat].color};--d:${BLOCK_CATS[p.cat].dark}">${partsHtml(p.parts)}</span>`;
    }
    return "";
  }).join(" ");
}

function nodeHtml(n) {
  if (n.standalone) return `<div class="standalone">${partsHtml(n.parts)}</div>`;
  const c = BLOCK_CATS[n.cat];
  const style = `style="--c:${c.color};--d:${c.dark}"`;
  const hat = (n.cat === "ev" && /^when /.test(n.text)) || (n.cat === "ctl" && /^when I start/.test(n.text)) || (n.cat === "my" && /^define/.test(n.text));
  if (n.children) {
    let html = `<div class="blk cblk" ${style}><div class="chead">${partsHtml(n.parts)}</div>`;
    html += `<div class="cbody">${n.children.map(nodeHtml).join("") || '<div class="cempty"></div>'}</div>`;
    if (n.elseChildren) {
      html += `<div class="chead mid"><span class="bt">else</span></div>`;
      html += `<div class="cbody">${n.elseChildren.map(nodeHtml).join("") || '<div class="cempty"></div>'}</div>`;
    }
    html += `<div class="cfoot">${n.text.startsWith("forever") ? "" : ""}</div></div>`;
    return html;
  }
  const cap = n.cat === "ctl" && /^(stop all|delete this clone)/.test(n.text);
  return `<div class="blk${hat ? " hat" : ""}${cap ? " cap" : ""}${n.cat === "my" && hat ? " define" : ""}" ${style}>${partsHtml(n.parts)}</div>`;
}

function scriptHtml(src, extraClass = "") {
  return `<div class="script ${extraClass}">${parseScript(src).map(nodeHtml).join("")}</div>`;
}

/* ---------- the mini stage ---------- */
/* A small Scratch-like stage (480 x 360, x from -240..240, y from -180..180)
   that can run motion, pen and a few looks/control blocks. */

class MiniStage {
  constructor(host, opts = {}) {
    this.host = host;
    this.opts = opts;
    host.classList.add("stage-wrap");
    host.innerHTML = `
      <div class="stage-screen">
        <canvas class="pen" width="480" height="360"></canvas>
        <canvas class="spr" width="480" height="360"></canvas>
        <div class="stage-coords">x: <b>0</b> y: <b>0</b></div>
      </div>
      <div class="stage-btns">
        <button class="flag" type="button" title="Run (green flag)">🏁 Run</button>
        <button class="stopbtn" type="button" title="Stop">⏹</button>
        ${opts.grid ? '<label class="gridtog"><input type="checkbox" checked> grid</label>' : ""}
      </div>`;
    this.pen = host.querySelector("canvas.pen").getContext("2d");
    this.spr = host.querySelector("canvas.spr").getContext("2d");
    this.coords = host.querySelector(".stage-coords");
    this.showGrid = !!opts.grid;
    this.costume = 0;
    const tog = host.querySelector(".gridtog input");
    if (tog) tog.onchange = () => { this.showGrid = tog.checked; this.drawSprite(); };
    host.querySelector(".stopbtn").onclick = () => this.stop();
    host.querySelector(".flag").onclick = () => this.run(this.script);
    this.reset();
  }
  setScript(src) { this.script = src; }
  reset() {
    this.stop();
    this.x = this.opts.startX || 0;
    this.y = this.opts.startY || 0;
    this.dir = 90;
    this.penDown = false;
    this.penColor = "#4c97ff";
    this.penSize = 3;
    this.size = 100;
    this.visible = true;
    this.bubble = null;
    this.costume = 0;
    this.pen.clearRect(0, 0, 480, 360);
    this.drawSprite();
  }
  stop() { this.token = (this.token || 0) + 1; }
  sx(x) { return 240 + x; }
  sy(y) { return 180 - y; }
  drawGrid(g) {
    g.save();
    g.strokeStyle = "rgba(76,151,255,.12)";
    g.lineWidth = 1;
    for (let x = -240; x <= 240; x += 40) { g.beginPath(); g.moveTo(this.sx(x), 0); g.lineTo(this.sx(x), 360); g.stroke(); }
    for (let y = -160; y <= 180; y += 40) { g.beginPath(); g.moveTo(0, this.sy(y)); g.lineTo(480, this.sy(y)); g.stroke(); }
    g.strokeStyle = "rgba(76,151,255,.4)";
    g.beginPath(); g.moveTo(0, 180); g.lineTo(480, 180); g.moveTo(240, 0); g.lineTo(240, 360); g.stroke();
    g.fillStyle = "rgba(43,45,66,.45)";
    g.font = "11px sans-serif";
    g.fillText("x", 468, 175); g.fillText("y", 245, 12);
    g.restore();
  }
  drawSprite() {
    const g = this.spr;
    g.clearRect(0, 0, 480, 360);
    if (this.showGrid) this.drawGrid(g);
    this.coords.innerHTML = `x: <b>${Math.round(this.x)}</b> y: <b>${Math.round(this.y)}</b> · direction: <b>${Math.round(this.dir)}</b>`;
    if (!this.visible) return;
    const s = this.size / 100;
    const px = this.sx(this.x), py = this.sy(this.y);
    // direction arrow
    const rad = ((this.dir - 90) * Math.PI) / 180;
    g.save();
    g.translate(px, py);
    g.rotate(rad);
    g.fillStyle = "rgba(255,138,61,.85)";
    g.beginPath();
    g.moveTo(30 * s, 0); g.lineTo(20 * s, -7 * s); g.lineTo(20 * s, 7 * s); g.closePath(); g.fill();
    g.restore();
    g.save();
    g.font = `${Math.round(38 * s)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    const face = this.opts.sprite || ["🐱", "😺"][this.costume % 2];
    if (this.dir < 0 || this.dir > 180) { g.translate(px, py); g.scale(-1, 1); g.fillText(face, 0, 0); }
    else g.fillText(face, px, py);
    g.restore();
    if (this.bubble) {
      g.save();
      g.font = "bold 15px Fredoka, sans-serif";
      const w = Math.max(40, g.measureText(this.bubble).width + 22);
      let bx = Math.min(470 - w, Math.max(10, px + 18)), by = Math.max(8, py - 30 * s - 38);
      g.fillStyle = "#fff"; g.strokeStyle = "#c9c9d6"; g.lineWidth = 2;
      g.beginPath(); g.roundRect(bx, by, w, 32, 14); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(bx + 14, by + 31); g.lineTo(px + 4, py - 18 * s); g.lineTo(bx + 30, by + 31); g.fill();
      g.fillStyle = "#2b2d42"; g.textBaseline = "middle"; g.fillText(this.bubble, bx + 11, by + 16);
      g.restore();
    }
  }
  line(x1, y1, x2, y2) {
    const g = this.pen;
    g.strokeStyle = this.penColor;
    g.lineWidth = this.penSize;
    g.lineCap = "round";
    g.beginPath(); g.moveTo(this.sx(x1), this.sy(y1)); g.lineTo(this.sx(x2), this.sy(y2)); g.stroke();
  }
  async moveTo(nx, ny, token, slow = 1) {
    const dist = Math.hypot(nx - this.x, ny - this.y);
    const steps = Math.max(1, Math.min(40, Math.round((dist / 12) * slow)));
    const sx = this.x, sy = this.y;
    for (let i = 1; i <= steps; i++) {
      if (token !== this.token) return;
      const tx = sx + ((nx - sx) * i) / steps, ty = sy + ((ny - sy) * i) / steps;
      if (this.penDown) this.line(this.x, this.y, tx, ty);
      this.x = tx; this.y = ty;
      this.drawSprite();
      await sleep(16);
    }
  }
  num(part) {
    if (!part) return 0;
    if (part.t === "num" || part.t === "str") return parseFloat(part.v) || 0;
    if (part.t === "rep") {
      const key = part.parts.map((p) => (p.t === "text" ? p.v : "_")).join(" ");
      const args = part.parts.filter((p) => p.t !== "text").map((p) => this.num(p));
      if (key === "pick random _ to _") {
        const [a, b] = args;
        return Math.floor(Math.random() * (Math.max(a, b) - Math.min(a, b) + 1)) + Math.min(a, b);
      }
      if (key === "_ + _") return args[0] + args[1];
      if (key === "_ - _") return args[0] - args[1];
      if (key === "_ * _") return args[0] * args[1];
      if (key === "_ / _") return args[0] / args[1];
      if (key === "x position") return this.x;
      if (key === "y position") return this.y;
    }
    return 0;
  }
  async run(src) {
    if (!src) return;
    this.reset();
    const token = this.token;
    const tree = parseScript(src);
    this.loops = 0;
    try { await this.exec(tree, token); } catch (e) { /* stopped */ }
    if (token === this.token && this.opts.onDone) this.opts.onDone(this);
  }
  async exec(list, token) {
    for (const n of list) {
      if (token !== this.token) throw new Error("stop");
      if (n.standalone) continue;
      const key = n.parts.map((p) => (p.t === "text" ? p.v : "_")).join(" ");
      const a = n.parts.filter((p) => p.t !== "text");
      const N = (i) => this.num(a[i]);
      const rad = (d) => ((90 - d) * Math.PI) / 180;
      switch (key) {
        case "when 🏁 clicked": break;
        case "move _ steps": await this.moveTo(this.x + N(0) * Math.cos(rad(this.dir)), this.y + N(0) * Math.sin(rad(this.dir)), token); break;
        case "turn ↻ _ degrees": this.dir = norm(this.dir + N(0)); this.drawSprite(); await sleep(70); break;
        case "turn ↺ _ degrees": this.dir = norm(this.dir - N(0)); this.drawSprite(); await sleep(70); break;
        case "point in direction _": this.dir = norm(N(0)); this.drawSprite(); await sleep(40); break;
        case "go to x: _ y: _": await this.moveTo(N(0), N(1), token, 0.35); break;
        case "glide _ secs to x: _ y: _": await this.moveTo(N(1), N(2), token, 1.5 * Math.max(0.3, N(0))); break;
        case "change x by _": await this.moveTo(this.x + N(0), this.y, token); break;
        case "change y by _": await this.moveTo(this.x, this.y + N(0), token); break;
        case "set x to _": await this.moveTo(N(0), this.y, token); break;
        case "set y to _": await this.moveTo(this.x, N(0), token); break;
        case "pen down": this.penDown = true; this.line(this.x, this.y, this.x, this.y); break;
        case "pen up": this.penDown = false; break;
        case "erase all": this.pen.clearRect(0, 0, 480, 360); break;
        case "set pen color to _": this.penColor = a[0].v; break;
        case "set pen size to _": this.penSize = N(0); break;
        case "change pen size by _": this.penSize += N(0); break;
        case "stamp": {
          const g = this.pen;
          g.save(); g.globalAlpha = .55;
          g.font = `${Math.round(38 * this.size / 100)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
          g.textAlign = "center"; g.textBaseline = "middle";
          g.fillText(this.opts.sprite || "🐱", this.sx(this.x), this.sy(this.y));
          g.restore();
          await sleep(60);
          break;
        }
        case "say _": this.bubble = a[0].v; this.drawSprite(); break;
        case "say _ for _ seconds": this.bubble = a[0].v; this.drawSprite(); await sleep(N(1) * 1000); this.bubble = null; this.drawSprite(); break;
        case "wait _ seconds": await sleep(N(0) * 1000); break;
        case "show": this.visible = true; this.drawSprite(); break;
        case "hide": this.visible = false; this.drawSprite(); break;
        case "next costume": this.costume++; this.drawSprite(); break;
        case "change size by _": this.size += N(0); this.drawSprite(); break;
        case "set size to _ %": this.size = N(0); this.drawSprite(); break;
        case "repeat _": {
          const times = Math.min(500, N(0));
          for (let i = 0; i < times; i++) { await this.exec(n.children, token); await sleep(0); }
          break;
        }
        case "forever": {
          for (let i = 0; i < 400; i++) { await this.exec(n.children, token); await sleep(0); }
          break;
        }
        default: break;
      }
    }
  }
}
function norm(d) { d = ((d + 180) % 360 + 360) % 360 - 180; return d === -180 ? 180 : d; }
function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

// Some older browsers lack roundRect on canvas.
if (typeof CanvasRenderingContext2D !== "undefined" && !CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) { this.rect(x, y, w, h); };
}
