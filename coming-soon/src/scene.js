// Studacad coming-soon: 3D study objects floating around the report card.
// Source file. The page loads the bundled build in ../scene.js (see README.md).
import {
  WebGLRenderer, Scene, PerspectiveCamera, HemisphereLight, DirectionalLight,
  MeshStandardMaterial, Mesh, Group, BoxGeometry, CylinderGeometry, ConeGeometry,
  TorusGeometry, TubeGeometry, CatmullRomCurve3, Vector3, Shape, ExtrudeGeometry,
  PMREMGenerator, NeutralToneMapping,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const report = document.querySelector(".report");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const canvas = document.createElement("canvas");
canvas.id = "scene";
canvas.setAttribute("aria-hidden", "true");

let renderer;
try {
  // A still scene renders only on demand, so it keeps its last frame.
  renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power", preserveDrawingBuffer: reduce });
} catch {
  renderer = null; // No WebGL: the page stays as it is.
}

if (renderer && report) start();

function start() {
  document.body.prepend(canvas);
  document.documentElement.classList.add("has-scene");
  renderer.toneMapping = NeutralToneMapping;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  scene.add(new HemisphereLight(0xffffff, 0xdbeafe, 1.1));
  const sun = new DirectionalLight(0xffffff, 2.0);
  sun.position.set(4, 7, 9);
  scene.add(sun);

  const camera = new PerspectiveCamera(35, 1, 0.1, 100);
  const DIST = 14;
  camera.position.set(0, 0, DIST);

  // ---------- Objects, drawn from the brand palette ----------
  const NAVY = 0x0d052f, BLUE = 0xdbeafe, YELLOW = 0xffc43d, WHITE = 0xffffff;
  const mat = (color, roughness = 0.5) => new MeshStandardMaterial({ color, roughness, metalness: 0.02 });

  function slab(w, h, d, r, color) {
    const s = new Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    const g = new ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 5, curveSegments: 10 });
    g.center();
    return new Mesh(g, mat(color));
  }
  function book() {
    const g = new Group();
    const cover = slab(1.62, 2.15, 0.3, 0.06, NAVY);
    const pages = new Mesh(new BoxGeometry(1.48, 2.02, 0.26), mat(WHITE, 0.8));
    pages.position.x = 0.09;
    const band = new Mesh(new BoxGeometry(1.66, 0.24, 0.36), mat(YELLOW));
    band.position.y = 0.58;
    const ribbon = new Mesh(new BoxGeometry(0.12, 0.6, 0.02), mat(YELLOW));
    ribbon.position.set(0.35, -1.25, 0.05);
    g.add(cover, pages, band, ribbon);
    return g;
  }
  function pencil() {
    const g = new Group();
    const body = new Mesh(new CylinderGeometry(0.13, 0.13, 2.3, 6), mat(YELLOW, 0.4));
    const wood = new Mesh(new ConeGeometry(0.13, 0.38, 6), mat(0xf1d6ab, 0.7));
    wood.position.y = -1.34;
    wood.rotation.x = Math.PI;
    const lead = new Mesh(new ConeGeometry(0.045, 0.13, 6), mat(NAVY));
    lead.position.y = -1.56;
    lead.rotation.x = Math.PI;
    const ferrule = new Mesh(new CylinderGeometry(0.14, 0.14, 0.16, 16), mat(0xc9d3e3, 0.3));
    ferrule.position.y = 1.23;
    const eraser = new Mesh(new CylinderGeometry(0.13, 0.13, 0.2, 16), mat(NAVY));
    eraser.position.y = 1.41;
    g.add(body, wood, lead, ferrule, eraser);
    return g;
  }
  function playTile() {
    const g = new Group();
    g.add(slab(1.55, 1.12, 0.22, 0.24, NAVY));
    const t = new Shape();
    t.moveTo(-0.17, -0.25); t.lineTo(0.29, 0); t.lineTo(-0.17, 0.25); t.lineTo(-0.17, -0.25);
    const tri = new Mesh(new ExtrudeGeometry(t, { depth: 0.07, bevelEnabled: false }), mat(YELLOW));
    tri.position.z = 0.15;
    g.add(tri);
    return g;
  }
  function quizTile() {
    const g = new Group();
    g.add(slab(1.22, 1.22, 0.22, 0.28, BLUE));
    const tick = new CatmullRomCurve3([new Vector3(-0.3, 0.02, 0.18), new Vector3(-0.08, -0.22, 0.18), new Vector3(0.33, 0.25, 0.18)], false, "catmullrom", 0);
    g.add(new Mesh(new TubeGeometry(tick, 24, 0.065, 10), mat(NAVY)));
    return g;
  }
  function paper() {
    const g = new Group();
    g.add(slab(1.25, 1.65, 0.05, 0.05, 0xffffff));
    g.children[0].material.color.set(0xf8fbff);
    for (let i = 0; i < 4; i++) {
      const line = new Mesh(new BoxGeometry(i === 0 ? 0.55 : 0.8, 0.07, 0.02), mat(i === 0 ? NAVY : 0xc9d3e3));
      line.position.set(i === 0 ? -0.12 : 0, 0.5 - i * 0.28, 0.05);
      g.add(line);
    }
    return g;
  }
  function coin() {
    const g = new Group();
    const disc = new Mesh(new CylinderGeometry(0.62, 0.62, 0.15, 56), mat(YELLOW, 0.35));
    disc.rotation.x = Math.PI / 2;
    const rim = new Mesh(new TorusGeometry(0.44, 0.035, 10, 56), mat(0xe2a520, 0.35));
    rim.position.z = 0.08;
    g.add(disc, rim);
    return g;
  }

  // Anchors are relative to the report card: side, position along the edge
  // (0..1), how far the object pokes out (in object widths), size, depth.
  const wide = [
    { make: book, side: "left", at: 0.12, out: 0.78, size: 1.0, depth: 0.9, rot: [0.3, 0.95, 0.12] },
    { make: pencil, side: "left", at: 0.5, out: 0.8, size: 0.9, depth: 1.1, rot: [0.1, 0.2, 0.95] },
    { make: coin, side: "left", at: 0.86, out: 0.75, size: 0.75, depth: 1.0, rot: [0.4, 0.6, 0] },
    { make: playTile, side: "right", at: 0.1, out: 0.78, size: 0.95, depth: 0.95, rot: [-0.15, -0.45, 0.14] },
    { make: quizTile, side: "right", at: 0.48, out: 0.78, size: 0.85, depth: 1.05, rot: [0.2, -0.3, -0.18] },
    { make: paper, side: "right", at: 0.86, out: 0.75, size: 0.9, depth: 0.85, rot: [0.15, -0.5, -0.2] },
  ];
  const narrow = [
    { make: book, side: "top", at: 0.14, out: 0.62, size: 0.7, depth: 0.95, rot: [0.35, 0.9, 0.35] },
    { make: coin, side: "top", at: 0.5, out: 0.72, size: 0.5, depth: 1.05, rot: [0.5, 0.5, 0] },
    { make: playTile, side: "top", at: 0.86, out: 0.66, size: 0.66, depth: 0.9, rot: [-0.25, -0.45, -0.2] },
  ];

  const items = [...wide, ...narrow].map((spec, i) => {
    const obj = spec.make();
    obj.visible = false;
    scene.add(obj);
    return { spec, obj, phase: i * 1.37, push: new Vector3(), pushV: new Vector3(), base: new Vector3(), set: wide.includes(spec) ? "wide" : "narrow" };
  });

  // ---------- Layout: pixels to world units at z = 0 ----------
  let vw = 0, vh = 0, wpp = 0, card = null, mode = "wide";
  function measure() {
    vw = innerWidth; vh = innerHeight;
    const dpr = Math.min(devicePixelRatio || 1, vw < 700 ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(vw, vh, false);
    camera.aspect = vw / vh;
    camera.updateProjectionMatrix();
    wpp = (2 * Math.tan((camera.fov * Math.PI) / 360) * DIST) / vh;
    const saved = report.style.transform;
    report.style.transform = "none";
    const r = report.getBoundingClientRect();
    report.style.transform = saved;
    card = { left: r.left, right: r.right, top: r.top + scrollY, height: r.height, width: r.width };
    mode = vw < 760 ? "narrow" : "wide";
    const gutter = Math.max(0, (vw - r.width) / 2);
    const unitPx = mode === "wide" ? Math.min(185, Math.max(100, gutter * 1.05)) : Math.min(130, vw * 0.32);
    for (const it of items) {
      it.obj.visible = it.set === mode;
      const s = it.spec, sizePx = unitPx * s.size, sizeW = sizePx * wpp;
      it.obj.scale.setScalar(sizeW / 1.8);
      let px, py;
      if (s.side === "left") { px = card.left - sizePx * (s.out - 0.5); py = card.top + card.height * s.at; }
      else if (s.side === "right") { px = card.right + sizePx * (s.out - 0.5); py = card.top + card.height * s.at; }
      else { px = card.left + card.width * s.at; py = card.top + sizePx * (0.5 - s.out); }
      it.px = px; it.py = py;
    }
  }

  // ---------- Motion ----------
  const pointer = { x: -9999, y: -9999, nx: 0, ny: 0, active: false };
  const look = { x: 0, y: 0 };
  addEventListener("pointermove", (e) => {
    pointer.x = e.clientX; pointer.y = e.clientY;
    pointer.nx = e.clientX / vw - 0.5; pointer.ny = e.clientY / vh - 0.5;
    pointer.active = e.pointerType === "mouse";
  }, { passive: true });
  document.addEventListener("pointerleave", () => { pointer.x = pointer.y = -9999; });

  const tilt = { x: 0, y: 0, vx: 0, vy: 0 };
  const t0 = performance.now();
  let last = t0, raf = 0;

  function frame(now) {
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    const t = (now - t0) / 1000;
    const still = reduce;

    look.x += (pointer.nx - look.x) * (still ? 1 : 0.05);
    look.y += (pointer.ny - look.y) * (still ? 1 : 0.05);

    let anyVisible = false;
    const pw = new Vector3((pointer.x - vw / 2) * wpp, -(pointer.y - vh / 2) * wpp, 0);
    items.forEach((it, i) => {
      if (!it.obj.visible) return;
      const s = it.spec;
      // Arrive from depth, one after another.
      const k = still ? 1 : Math.min(1, Math.max(0, (t - 0.25 - i * 0.12) / 1.5));
      const e = 1 - Math.pow(1 - k, 4);
      // Scroll-locked to the card, with a touch of depth parallax.
      const sy = it.py - scrollY * (0.92 + s.depth * 0.08);
      it.base.set((it.px - vw / 2) * wpp, -(sy - vh / 2) * wpp, (s.depth - 1) * 3 - (1 - e) * 7);
      if (!still) {
        // Fluid nudge away from the pointer, settling on a spring.
        const d = it.base.distanceTo(pw), r = it.obj.scale.x * 2.4;
        const target = new Vector3();
        if (pointer.active && d < r) target.subVectors(it.base, pw).setZ(0).normalize().multiplyScalar((r - d) * 0.45);
        it.pushV.addScaledVector(new Vector3().subVectors(target, it.push), 60 * dt).multiplyScalar(1 - 9 * dt);
        it.push.addScaledVector(it.pushV, dt);
      }
      const bob = still ? 0 : Math.sin(t * 0.8 + it.phase) * 0.12 * it.obj.scale.x * 2;
      it.obj.position.set(it.base.x + it.push.x + look.x * 0.5 * s.depth, it.base.y + it.push.y + bob - look.y * 0.4 * s.depth, it.base.z);
      const spin = still ? 0 : t * 0.22 * (i % 2 ? 1 : -1);
      it.obj.rotation.set(
        s.rot[0] + (still ? 0 : Math.sin(t * 0.5 + it.phase) * 0.2) + look.y * 0.5 + it.push.y * 0.6,
        s.rot[1] + Math.sin(spin) * 0.6 + look.x * 0.6 + it.push.x * 0.6,
        s.rot[2],
      );
      const screenY = vh / 2 - it.obj.position.y / wpp;
      if (screenY > -200 && screenY < vh + 200) anyVisible = true;
    });

    // The card leans gently toward the pointer.
    if (!still && pointer.active) {
      tilt.vx += (-pointer.ny * 5 - tilt.x) * 70 * dt; tilt.vx *= 1 - 11 * dt; tilt.x += tilt.vx * dt;
      tilt.vy += (pointer.nx * 6 - tilt.y) * 70 * dt; tilt.vy *= 1 - 11 * dt; tilt.y += tilt.vy * dt;
      report.style.transform = `rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(2)}deg)`;
    }

    if (anyVisible) renderer.render(scene, camera);
    if (!still) raf = requestAnimationFrame(frame);
  }

  function once() { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
  measure();
  addEventListener("resize", () => { measure(); if (reduce) once(); });
  if (reduce) addEventListener("scroll", once, { passive: true });
  document.fonts?.ready.then(() => { measure(); if (reduce) once(); });
  raf = requestAnimationFrame((now) => { frame(now); canvas.classList.add("on"); });
}
