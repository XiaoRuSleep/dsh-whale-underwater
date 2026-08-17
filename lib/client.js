window.__ModuleLoader__.load({
  id: "dsh-whale-underwater",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var React = require("react");

    const name = "whale-underwater";
    const inject = ["slots", "timer"];

    const CLR = {
      deep: "#0a2f5c",
      mid: "#12539b",
      light: "#1f6fc4",
      sand: "#e0a94f",
      sandD: "#c8913a",
      sea: "#2ecc71",
      seaD: "#1e8449",
      coral: "#e74c3c",
      coralD: "#b03a2e",
      rock: "#5d7fa3",
      rockD: "#46628a",
      bubble: "#bfe3ff",
      whale: "#3b82f6",
      whaleM: "#60a5fa",
      whaleD: "#1d4ed8",
      belly: "#dbeafe",
      eye: "#111827",
      blush: "#f472b6",
      fishY: "#f1c40f",
      fishR: "#e74c3c",
      spark: "#ffffff",
        jelly: "#9b59b6",
        jellyL: "#c39bd3",
        crab: "#e67e22",
        crabD: "#ca6f1e",
        star: "#f39c12",
        starD: "#d68910",
    };

    function px(g, x, y, c, s) {
      g.fillStyle = c;
      g.fillRect(Math.round(x * s), Math.round(y * s), Math.max(1, Math.round(s) + 1), Math.max(1, Math.round(s) + 1));
    }

    function drawFish(g, x, y, dir, c, s) {
      px(g, x, y, c, s);
      px(g, x + dir, y, c, s);
      px(g, x + dir, y - 1, c, s);
      px(g, x - dir, y, c, s);
      px(g, x - dir * 2, y + (Math.sin(x) > 0 ? 0 : 1), c, s);
      px(g, x - dir * 2, y + 1, c, s);
      px(g, x + dir, y + 1, CLR.spark, s);
    }

      function drawBubble(g, x, y, s, big) {
        px(g, x, y, CLR.bubble, s);
        if (!big) return;
        px(g, x + 2, y, CLR.bubble, s);
        px(g, x, y + 2, CLR.bubble, s);
        px(g, x + 2, y + 2, CLR.bubble, s);
        px(g, x + 1, y, CLR.bubble, s);
        px(g, x + 1, y + 2, CLR.bubble, s);
        px(g, x, y + 1, CLR.bubble, s);
        px(g, x + 2, y + 1, CLR.bubble, s);
      }

      function drawCoralBig(g, x, y, s, seed) {
        const h = 8 + (seed % 3) * 2;
        px(g, x, y - 1, CLR.coralD, s);
        px(g, x, y - 2, CLR.coral, s);
        px(g, x, y - 3, CLR.coral, s);
        px(g, x - 1, y - 4, CLR.coral, s);
        px(g, x + 1, y - 4, CLR.coral, s);
        px(g, x - 2, y - 5, CLR.coralD, s);
        px(g, x + 2, y - 5, CLR.coralD, s);
        px(g, x - 2, y - 6, CLR.coral, s);
        px(g, x + 2, y - 6, CLR.coral, s);
        px(g, x, y - 5, CLR.coral, s);
        px(g, x - 1, y - 7, CLR.coralD, s);
        px(g, x + 1, y - 7, CLR.coralD, s);
        if (h > 10) px(g, x, y - 8, CLR.coral, s);
      }

      function drawRockBig(g, x, y, s, seed) {
        px(g, x, y - 1, CLR.rock, s);
        px(g, x + 1, y - 1, CLR.rock, s);
        px(g, x - 1, y - 2, CLR.rock, s);
        px(g, x, y - 2, CLR.rockD, s);
        px(g, x + 1, y - 2, CLR.rockD, s);
        px(g, x, y - 3, CLR.rock, s);
        px(g, x - 1, y - 1, CLR.rockD, s);
      }

      function drawJelly(g, x, y, t, i, s) {
        const bob = Math.sin(t * 0.04 + i * 2) * 1.2;
        const yy = y + bob;
        px(g, x, yy - 1, CLR.jelly, s);
        px(g, x - 1, yy - 1, CLR.jelly, s);
        px(g, x + 1, yy - 1, CLR.jelly, s);
        px(g, x - 1, yy, CLR.jelly, s);
        px(g, x + 1, yy, CLR.jelly, s);
        px(g, x, yy, CLR.jellyL, s);
        for (let k = 0; k < 3; k++) {
          const tx = x - 1 + k;
          const ty = yy + 1 + (((t * 0.1 + k * 1.3 + i) % 2) < 1 ? 0 : 1);
          px(g, tx, ty, CLR.jellyL, s);
          px(g, tx, ty + 1, CLR.jellyL, s);
        }
      }

      function drawCrab(g, x, y, t, i, s) {
        const off = Math.sin(t * 0.03 + i) * 2;
        const xx = x + off;
        px(g, xx, y, CLR.crab, s);
        px(g, xx + 1, y, CLR.crab, s);
        px(g, xx, y + 1, CLR.crabD, s);
        px(g, xx + 1, y + 1, CLR.crabD, s);
        px(g, xx - 1, y, CLR.crab, s);
        px(g, xx + 2, y, CLR.crab, s);
        px(g, xx - 1, y - 1, CLR.crabD, s);
        px(g, xx + 2, y - 1, CLR.crabD, s);
        px(g, xx, y - 1, CLR.eye, s);
        px(g, xx + 1, y - 1, CLR.eye, s);
      }

      function drawStar(g, x, y, t, i, s) {
        px(g, x, y, CLR.star, s);
        px(g, x - 1, y, CLR.star, s);
        px(g, x + 1, y, CLR.star, s);
        px(g, x, y - 1, CLR.star, s);
        px(g, x, y + 1, CLR.star, s);
        px(g, x - 1, y - 1, CLR.starD, s);
        px(g, x + 1, y + 1, CLR.starD, s);
        px(g, x + 1, y - 1, CLR.starD, s);
        px(g, x - 1, y + 1, CLR.starD, s);
      }


    function drawWhale(g, cx, cy, t, mode, s, wander) {
      let ox = 0, oy = 0, bob = 0;
      let tailA = Math.sin(t * 0.12);
      let spout = true, closed = false;
      if (mode === "swim") { bob = Math.sin(t * 0.25) * 1.2 + Math.sin(t * 0.09) * 0.6; ox = Math.sin(t * 0.12) * 5 + Math.sin(t * 0.043) * 3; }
      else if (mode === "float") { bob = Math.sin(t * 0.06) * 0.8; tailA = Math.sin(t * 0.05) * 0.4; }
      else if (mode === "circle") { const tri = 1 - Math.abs(((t * 0.05) % 4) - 2); ox = 7 * (tri * 2 - 1); oy = Math.sin(t * 0.08) * 2; tailA = Math.sin(t * 0.15) * (((t * 0.05) % 4) < 2 ? 1 : -1); }
        else if (mode === "wander") { if (wander) { ox = wander.x; oy = wander.y; } bob = Math.sin(t * 0.1) * 0.6; tailA = Math.sin(t * 0.2) * 0.7; }
      else if (mode === "sleep") { oy = 2; spout = false; closed = true; tailA = 0; }
      const wink = !closed && (t % 130) < 5;
      const bw = 18, bh = 10;
      const bx = cx + ox - bw / 2, by = cy + oy - bh / 2 + bob;
      for (let y = 0; y < bh; y++) {
        for (let x = 0; x < bw; x++) {
          const nx = (x - (bw - 4) / 2) / (bw / 2);
          const ny = (y - (bh - 1) / 2) / (bh / 2);
          const rx = 1 - Math.max(0, nx) * 0.4;
          if ((nx / rx) * (nx / rx) + ny * ny <= 1) {
            let c = CLR.whale;
            if (ny > 0.3) c = CLR.belly;
            else if (ny > 0.05) c = CLR.whale;
            else if (nx < -0.3) c = CLR.whaleD;
            else c = CLR.whaleM;
            px(g, bx + x, by + y, c, s);
          }
        }
      }
      const ex = bx + 5, ey = by + 3;
      if (wink || closed) {
        px(g, ex + 1, ey + 1, CLR.whaleD, s);
        px(g, ex + 2, ey + 1, CLR.whaleD, s);
      } else {
        px(g, ex, ey, CLR.spark, s);
        px(g, ex + 1, ey, CLR.spark, s);
        px(g, ex, ey + 1, CLR.spark, s);
        px(g, ex + 1, ey + 1, CLR.eye, s);
        px(g, ex + 2, ey, CLR.eye, s);
        px(g, ex + 1, ey, CLR.spark, s);
      }
      px(g, ex, ey - 2, CLR.whaleD, s);
      px(g, ex + 1, ey - 3, CLR.whaleD, s);
      px(g, ex + 2, ey + 2, CLR.blush, s);
      px(g, ex + 3, ey + 2, CLR.blush, s);
      px(g, bx + 4, by + 7, CLR.whaleD, s);
      px(g, bx + 5, by + 7, CLR.whaleD, s);
      px(g, bx + 3, by + 6, CLR.whaleD, s);
      px(g, bx + 10, by - 1, CLR.whaleD, s);
      px(g, bx + 11, by - 1, CLR.whaleD, s);
      px(g, bx + 10, by - 2, CLR.whaleD, s);
      px(g, bx + 4, by + 8, CLR.whaleM, s);
      px(g, bx + 5, by + 8, CLR.whaleM, s);
      const ty = cy + oy + bob;
      const tx = cx + ox + bw / 2 - 1;
      px(g, tx, ty - 1, CLR.whaleD, s);
      px(g, tx, ty, CLR.whaleD, s);
      px(g, tx + 1, ty - 2 + (tailA > 0 ? 1 : 0), CLR.whale, s);
      px(g, tx + 2, ty - 3 + (tailA > 0 ? 1 : 0), CLR.whale, s);
      px(g, tx + 1, ty + 1 + (tailA > 0 ? 0 : 1), CLR.whale, s);
      px(g, tx + 2, ty + 2 + (tailA > 0 ? 0 : 1), CLR.whale, s);
        if (mode === "swim" || mode === "wander") {
          for (let k = 0; k < 3; k++) {
            const age = (t * 0.3 + k * 0.8) % 3;
            if (age < 2.2) {
              const bx2 = tx - 1 - k * 1.6;
              const by2 = ty + Math.sin(t * 0.2 - k) * 1;
              drawBubble(g, bx2, by2, s, k % 2 === 1);
            }
          }
        }
      if (spout) {
        const ph = t % 40;
        if (ph < 18) {
          const sp = cy + oy + bob - bh / 2 - 2 - (ph < 9 ? 1 : 0);
          px(g, cx + ox + 2, sp, CLR.bubble, s);
          px(g, cx + ox + 2, sp - 1, CLR.bubble, s);
          px(g, cx + ox + 1, sp - 2, CLR.spark, s);
          px(g, cx + ox + 3, sp - 2, CLR.spark, s);
          px(g, cx + ox + 2, sp - 2, CLR.spark, s);
        }
      }
      if (mode === "sleep") {
        
          for (let k = 0; k < 3; k++) {
            const zk = by - 3 - ((t * 0.25 + k * 2.4) % 7) - k * 1.2;
            const zx = cx + ox + 5 + k * 2;
            px(g, zx, zk, CLR.bubble, s);
            px(g, zx + 1, zk, CLR.bubble, s);
            px(g, zx, zk + 1, CLR.bubble, s);
            px(g, zx + 1, zk + 2, CLR.bubble, s);
            px(g, zx, zk + 2, CLR.bubble, s);
          }
        
        
        
        
        
      }
    }

    function UnderwaterScene(props) {
      const [tick, setTick] = React.useState(0);
      const tRef = React.useRef(0);
      const modeRef = React.useRef("float");
      const modeUntilRef = React.useRef(0);
      const runningRef = React.useRef(false);
      const canvasRef = React.useRef(null);
        const wanderTargetsRef = React.useRef([]);
        const wanderIndexRef = React.useRef(0);
        const wanderPosRef = React.useRef({ x: 0, y: 0 });
          const fishPosRef = React.useRef([]);
      const running = props.useSession ? props.useSession(s => s.running) : false;
      runningRef.current = !!running;
      React.useEffect(() => {
          const startWander = () => {
            const cv = canvasRef.current;
            const cw = cv ? cv.clientWidth || 640 : 640;
            const ch = cv ? cv.clientHeight || 96 : 96;
            const blk = Math.max(2, Math.floor(cw / 260));
            const gw = Math.max(80, Math.floor(cw / blk));
            const gh = Math.max(18, Math.floor(ch / blk));
            const count = 3 + Math.floor(Math.random() * 3);
            const targets = [];
            for (let i = 0; i < count; i++) {
              targets.push([gw * (0.15 + Math.random() * 0.7), gh * (0.2 + Math.random() * 0.6)]);
            }
            targets.push([gw / 2, gh / 2]);
            wanderTargetsRef.current = targets;
            wanderIndexRef.current = 0;
            wanderPosRef.current = { x: gw / 2, y: gh / 2 };
          };
        const d = appCtx.interval(() => {
          const now = tRef.current + 1;
          tRef.current = now;
          if (runningRef.current) {
            if (modeRef.current !== "swim") modeRef.current = "swim";
          } else {
            if (modeRef.current === "swim" || modeUntilRef.current === 0 || now > modeUntilRef.current) {
              const r = Math.random();
              if (r < 0.30) modeRef.current = "float";
                else if (r < 0.55) modeRef.current = "circle";
                else if (r < 0.80) { modeRef.current = "wander"; startWander(); }
                else modeRef.current = "sleep";
              modeUntilRef.current = now + 180 + Math.floor(Math.random() * 160);
            }
          }
            if (modeRef.current === "wander") {
              const targets = wanderTargetsRef.current;
              if (!targets.length) startWander();
              else {
                const pos = wanderPosRef.current;
                const target = targets[Math.min(wanderIndexRef.current, targets.length - 1)];
                const dx = target[0] - pos.x;
                const dy = target[1] - pos.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 0.6) {
                  pos.x = target[0]; pos.y = target[1];
                  if (wanderIndexRef.current < targets.length - 1) wanderIndexRef.current++;
                } else {
                  const step = 0.22;
                  pos.x += dx / dist * step;
                  pos.y += dy / dist * step;
                }
              }
            }
          setTick(now);
        }, 50);
        return d;
      }, []);
      React.useEffect(() => {
        const cv = canvasRef.current;
        if (!cv) return;
        const t = tRef.current;
        const mode = modeRef.current;
        const cw = cv.clientWidth || 640;
        const ch = cv.clientHeight || 96;
        if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
        const g = cv.getContext("2d");
        const block = Math.max(2, Math.floor(cw / 260));
        const gridW = Math.max(80, Math.floor(cw / block));
        const gridH = Math.max(18, Math.floor(ch / block));
        const s = cv.width / gridW;
        const bgOff = mode === "swim" ? (((t * 0.5 + Math.sin(t * 0.043) * 6) % gridW) + gridW) % gridW : 0;
        const wrap = (x) => ((x % gridW) + gridW) % gridW;
        g.clearRect(0, 0, cv.width, cv.height);
        for (let y = 0; y < gridH; y++) {
          g.fillStyle = y < 4 ? CLR.deep : y < 9 ? CLR.mid : CLR.light;
          g.fillRect(0, y * s, cv.width, Math.ceil(s));
        }
        g.fillStyle = "rgba(191,227,255,0.07)";
        for (let i = 0; i < 6; i++) {
          const x0 = wrap(i * 47 + t * 0.25 + bgOff) - 12;
          g.fillRect(x0 * s, 0, s * 3, cv.height);
        }
        g.fillStyle = CLR.sand;
        g.fillRect(0, (gridH - 4) * s, cv.width, 4 * s);
        g.fillStyle = CLR.sandD;
        for (let x = 0; x < gridW; x += 3) {
          const xx = wrap(x + bgOff);
          const yy = gridH - 4 + (((x * 9 + t * 1.5 + bgOff * 2) % 5) < 1 ? 1 : 0);
          px(g, xx, yy, CLR.sandD, s);
        }
        const weeds = [[4, 18, 0], [7, 22, 1], [10, 16, 2], [20, 20, 0], [24, 24, 1], [gridW - 30, 19, 2], [gridW - 26, 23, 0], [gridW - 22, 17, 1], [40, 21, 0], [44, 25, 1], [gridW - 12, 18, 2], [gridW - 8, 20, 0]];
        for (let wi = 0; wi < weeds.length; wi++) {
          const wx = wrap(weeds[wi][0] + bgOff), wh2 = weeds[wi][1], wp = weeds[wi][2] || 0;
          for (let i = 0; i < wh2; i++) {
            const sway = Math.sin(t * 0.07 + i * 0.55 + wi * 0.7 + wp) * (1.2 + (wi % 2) * 0.8);
            px(g, wx + sway, gridH - 4 - i, i % 2 === 0 ? CLR.sea : CLR.seaD, s);
          }
        }
        for (let i = 0; i < 5; i++) {
          const rx = wrap(10 + i * 28 + bgOff);
          px(g, rx, gridH - 5, CLR.coral, s);
          px(g, rx, gridH - 6, CLR.coral, s);
          px(g, rx - 1, gridH - 7, CLR.coralD, s);
          px(g, rx + 1, gridH - 7, CLR.coral, s);
        }
          const bigCorals = [[8, 0], [gridW - 20, 1], [Math.floor(gridW * 0.5), 2], [34, 3]];
          for (let i = 0; i < bigCorals.length; i++) {
            drawCoralBig(g, wrap(bigCorals[i][0] + bgOff), gridH - 4, s, bigCorals[i][1]);
          }
        for (let i = 0; i < 5; i++) {
          const rx = wrap(28 + i * 36 + bgOff);
          px(g, rx, gridH - 5, CLR.rock, s);
          px(g, rx + 1, gridH - 5, CLR.rock, s);
          px(g, rx, gridH - 6, CLR.rockD, s);
        }
          const bigRocks = [[18, 0], [gridW - 32, 1], [Math.floor(gridW * 0.35), 2], [gridW - 8, 3], [Math.floor(gridW * 0.72), 4]];
          for (let i = 0; i < bigRocks.length; i++) {
            drawRockBig(g, wrap(bigRocks[i][0] + bgOff), gridH - 4, s, bigRocks[i][1]);
          }
        for (let i = 0; i < 10; i++) {
          const bx = (i * 37 + 7) % gridW;
          const by = gridH - 4 - ((t * (i % 2 === 0 ? 0.55 : 0.4) + i * 21) % (gridH - 7));
          drawBubble(g, bx, by, s, i % 2 === 1);
        }
          if (fishPosRef.current.length !== 5) {
            fishPosRef.current = [];
            for (let fi = 0; fi < 5; fi++) fishPosRef.current.push((fi * 63) % (gridW + 16));
          }
        for (let i = 0; i < 5; i++) {
          const speedBase = 0.35 + ((i * 0.23) % 0.45);
            let speed = speedBase * (1 + 0.25 * Math.sin(t * 0.01 * (i + 1)));
              if (speed > 0.85) speed = 0.85;
            if (((t + i * 40) % 200) < 30) speed = 0.08;
          fishPosRef.current[i] = (fishPosRef.current[i] + speed) % (gridW + 16);
            const fx = fishPosRef.current[i] - 8;
          const fy = 3 + i * 3;
          const dir = (i % 2 === 0) ? 1 : -1;
          drawFish(g, fx, fy, dir, i === 1 ? CLR.fishR : CLR.fishY, s);
        }
          const jellies = [[20, 5, 0], [gridW - 30, 8, 1], [Math.floor(gridW * 0.6), 4, 2]];
          for (let i = 0; i < jellies.length; i++) {
            drawJelly(g, wrap(jellies[i][0] + bgOff), jellies[i][1], t, i, s);
          }
          const crabs = [[12, 0], [gridW - 18, 1], [Math.floor(gridW * 0.45), 2]];
          for (let i = 0; i < crabs.length; i++) {
            drawCrab(g, wrap(crabs[i][0] + bgOff), gridH - 4, t, i, s);
          }
          const stars = [[25, 0], [gridW - 26, 1], [Math.floor(gridW * 0.7), 2]];
          for (let i = 0; i < stars.length; i++) {
            drawStar(g, wrap(stars[i][0] + bgOff), gridH - 3, t, i, s);
          }
        const cx = gridW / 2, cy = gridH / 2 + 1;
        let wander = null;
          if (mode === "wander") {
            const pos = wanderPosRef.current;
            wander = { x: pos.x - cx, y: pos.y - cy };
          }
          drawWhale(g, cx, cy, t, mode, s, wander);
      }, [tick]);
      return React.createElement("canvas", {
        ref: canvasRef,
        style: {
          position: "absolute", inset: 0, width: "100%", height: "100%",
          imageRendering: "pixelated", borderRadius: 22,
          pointerEvents: "none", userSelect: "none", zIndex: 0, opacity: 0.25,
        },
      });
    }

    let appCtx = null;

    function apply(ctx) {
      appCtx = ctx;
      const slots = ctx.get("slots");
      if (slots === undefined) return;
      slots.inject("conversation.input.left", () => slots.register(
        { name: "conversation.input.left", id: "whale-deco", order: 100, label: "海底景观" },
        (props) => React.createElement(UnderwaterScene, { useSession: props.useSession }),
      ));
    }

    exports.apply = apply;
    exports.inject = inject;
    exports.name = name;
    return module.exports;
  }
});
