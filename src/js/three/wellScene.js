import { createStage, addLights } from './stage.js';

/*
  Cut-away of a producing well: rock strata split around a cased well, an ESP pump
  on the tubing, perforations in the oil reservoir and particles of fluid travelling
  from the rock, into the casing, up the tubing and out of the wellhead flowline.
  setProgress(f) moves the camera continuously along a list of parts (driven by scroll position),
  blending position, target and glow between neighbouring parts so nothing ever jumps.
*/
export function mountWell(canvas) {
  const stage = createStage(canvas, { fov: 32 });
  const { THREE, scene, camera } = stage;
  addLights(scene);

  const world = new THREE.Group();
  scene.add(world);

  const mat = (color, extra = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0.02, flatShading: true, ...extra });
  const metal = (color, extra = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness: 0.32, metalness: 0.85, ...extra });

  // ---------- strata ----------
  // [name, thickness, colour]; top of the block is y = 3, bottom y = -5
  const layers = [
    ['soil', 0.6, 0xb48a5e],
    ['sandstone', 1.0, 0x9a7656],
    ['shale', 1.2, 0x56606a],
    ['limestone', 0.9, 0x8b897d],
    ['cap rock', 0.8, 0x3c434b],
    ['gas', 0.6, 0xc4a04a],
    ['oil', 1.2, 0x2c2118],
    ['water', 0.9, 0x1d5d86],
    ['basement', 0.8, 0x4a3b2d],
  ];
  const W = 3.6; // half width
  const D = 2.4; // depth
  const gap = 0.5; // half width of the cut around the well
  const strata = new THREE.Group();
  const reservoirMeshes = [];
  let y = 3;
  layers.forEach(([name, h, color], i) => {
    const m = mat(color);
    if (name === 'oil') reservoirMeshes.push(m);
    // a small fault: the right-hand side is dropped slightly below the cap rock
    const drop = i >= 4 ? -0.12 : 0;
    const left = new THREE.Mesh(new THREE.BoxGeometry(W - gap, h, D), m);
    left.position.set(-(gap + (W - gap) / 2), y - h / 2, -D / 2 + 0.3);
    const right = new THREE.Mesh(new THREE.BoxGeometry(W - gap, h, D), m);
    right.position.set(gap + (W - gap) / 2, y - h / 2 + drop, -D / 2 + 0.3);
    const back = new THREE.Mesh(new THREE.BoxGeometry(gap * 2, h, D - 0.9), m);
    back.position.set(0, y - h / 2, -D / 2 - 0.15);
    strata.add(left, right, back);
    y -= h;
  });
  world.add(strata);

  // thin bright edge on the top surface to separate ground from sky
  const ground = new THREE.Mesh(new THREE.BoxGeometry(W * 2, 0.04, D), mat(0xd9b27c));
  ground.position.set(0, 3.02, -D / 2 + 0.3);
  world.add(ground);

  // ---------- well ----------
  const parts = {};
  const half = (r, h, material) =>
    new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 40, 1, true, Math.PI / 2, Math.PI), material);

  const cementMat = mat(0xb9b5ab, { side: THREE.DoubleSide });
  const cement = half(0.44, 7.0, cementMat);
  cement.position.y = 3 - 3.5;
  const casingMat = metal(0x9fb0bd, { side: THREE.DoubleSide, emissive: 0x287fc2, emissiveIntensity: 0 });
  const casing = half(0.34, 7.0, casingMat);
  casing.position.y = 3 - 3.5;
  parts.casing = { mesh: casing, mat: casingMat };
  world.add(cement, casing);

  const tubingMat = metal(0xcdd6dd, { emissive: 0x0d9949, emissiveIntensity: 0 });
  const tubing = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 4.4, 24), tubingMat);
  tubing.position.y = 3.4 - 2.2;
  parts.tubing = { mesh: tubing, mat: tubingMat };
  world.add(tubing);

  // couplings along the tubing
  for (let i = 0; i < 6; i++) {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 24), metal(0x8796a3));
    c.position.y = 2.6 - i * 0.62;
    world.add(c);
  }

  // packer
  const packer = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.22, 32), mat(0x1c2329));
  packer.position.y = -0.45;
  const packerBand = new THREE.Mesh(new THREE.CylinderGeometry(0.315, 0.315, 0.05, 32), mat(0x0d9949, { emissive: 0x0d9949, emissiveIntensity: 0.4 }));
  packerBand.position.y = -0.45;
  world.add(packer, packerBand);

  // ESP string: pump (green), intake, seal, motor (blue)
  const esp = new THREE.Group();
  const espMats = [];
  const espParts = [
    [0.15, 0.55, 0x0d9949],
    [0.13, 0.12, 0x9aa6b0],
    [0.15, 0.28, 0x6c7a86],
    [0.16, 0.6, 0x287fc2],
  ];
  let ey = -1.0;
  espParts.forEach(([r, h, color]) => {
    const m = metal(color, { metalness: 0.6, roughness: 0.38, emissive: color, emissiveIntensity: 0.05 });
    espMats.push(m);
    const p = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28), m);
    p.position.y = ey - h / 2;
    ey -= h + 0.02;
    esp.add(p);
  });
  world.add(esp);
  parts.pump = { mesh: esp, mats: espMats };

  // perforation tunnels in the oil zone
  const perfMat = new THREE.MeshBasicMaterial({ color: 0xffb35c, transparent: true, opacity: 0.85 });
  const perfs = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    for (const side of [-1, 1]) {
      const t = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.7, 10), perfMat);
      t.rotation.z = side * Math.PI / 2;
      t.position.set(side * 0.72, -2.35 - i * 0.2 + (side > 0 ? -0.12 : 0), 0);
      perfs.add(t);
    }
  }
  world.add(perfs);
  parts.reservoir = { mats: reservoirMeshes, extra: perfMat };

  // ---------- wellhead / christmas tree ----------
  const head = new THREE.Group();
  const steel = metal(0x5f6f7c);
  const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.16, 36), steel);
  flange.position.y = 3.1;
  const spool = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.0, 28), metal(0x6f808d, { emissive: 0x0d9949, emissiveIntensity: 0 }));
  spool.position.y = 3.65;
  const cross = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 1.0, 20), steel);
  cross.rotation.z = Math.PI / 2;
  cross.position.y = 3.7;
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.12, 28), steel);
  cap.position.y = 4.2;
  const gauge = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 16), metal(0xe8eef2));
  gauge.position.y = 4.4;
  head.add(flange, spool, cross, cap, gauge);
  const wheels = [];
  for (const [x, yy, z] of [[0, 3.4, 0.26], [-0.45, 3.7, 0.2], [0.45, 3.7, 0.2]]) {
    const w = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.03, 10, 28), mat(0x0d9949, { emissive: 0x0d9949, emissiveIntensity: 0.25 }));
    w.position.set(x, yy, z);
    wheels.push(w);
    head.add(w);
  }
  // flowline to the right
  const flow = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.1, 18), metal(0x8a9aa7));
  flow.rotation.z = Math.PI / 2;
  flow.position.set(2.05, 3.7, 0);
  head.add(flow);
  world.add(head);
  parts.wellhead = { mesh: head, mat: spool.material };

  // ---------- fluid particles ----------
  const paths = [];
  const v = (x, yy, z = 0) => new THREE.Vector3(x, yy, z);
  for (const side of [-1, 1]) {
    for (const lane of [0, 1, 2]) {
      const sy = -2.45 - lane * 0.3;
      paths.push(
        new THREE.CatmullRomCurve3([
          v(side * 2.6, sy, 0.05), v(side * 1.2, sy + 0.05, 0.05), v(side * 0.25, sy + 0.1),
          v(side * 0.12, -2.0), v(0.05 * side, -1.6), v(0, -0.9), v(0, 0.6), v(0, 2.2), v(0, 3.7),
          v(0.6, 3.7), v(3.6, 3.7),
        ]),
      );
    }
  }
  const COUNT = 420;
  const positions = new Float32Array(COUNT * 3);
  const colors = new Float32Array(COUNT * 3);
  const seeds = Array.from({ length: COUNT }, () => ({ path: (Math.random() * paths.length) | 0, t: Math.random(), speed: 0.045 + Math.random() * 0.03 }));
  const amber = new THREE.Color(0xffa64d);
  const green = new THREE.Color(0x2fe07f);
  const blue = new THREE.Color(0x5ab4ff);
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const sprite = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.35, 'rgba(255,255,255,0.7)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();
  const points = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({ size: 0.11, map: sprite, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  world.add(points);
  const tmp = new THREE.Vector3();
  const col = new THREE.Color();
  const updateParticles = (dt) => {
    for (let i = 0; i < COUNT; i++) {
      const s = seeds[i];
      s.t += s.speed * dt;
      if (s.t > 1) s.t -= 1;
      paths[s.path].getPointAt(s.t, tmp);
      positions[i * 3] = tmp.x;
      positions[i * 3 + 1] = tmp.y;
      positions[i * 3 + 2] = tmp.z + 0.02;
      // amber in the rock, green inside the well, blue on the surface flowline
      if (s.t < 0.25) col.copy(amber).lerp(green, s.t / 0.25);
      else if (s.t < 0.85) col.copy(green).lerp(blue, (s.t - 0.25) / 0.6);
      else col.copy(blue);
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    pGeo.attributes.position.needsUpdate = true;
    pGeo.attributes.color.needsUpdate = true;
  };
  updateParticles(0);

  // ---------- camera ----------
  const presets = {
    overview: { pos: [9, 4.2, 17.5], look: [0, -0.4, 0] },
    wellhead: { pos: [3.2, 4.6, 5.2], look: [0.4, 3.6, 0] },
    casing: { pos: [3.4, 1.6, 5.8], look: [0, 0.8, 0] },
    tubing: { pos: [-2.6, 1.8, 5.0], look: [0, 1.2, 0] },
    pump: { pos: [2.6, -0.8, 4.4], look: [0, -1.4, 0] },
    reservoir: { pos: [-3.4, -2.0, 5.6], look: [0, -2.8, 0] },
  };
  const V = (a) => new THREE.Vector3(...a);
  const pre = Object.fromEntries(Object.entries(presets).map(([k, v]) => [k, { pos: V(v.pos), look: V(v.look) }]));

  let path = ['overview'];
  let progress = 0;
  const camPos = pre.overview.pos.clone();
  const camLook = pre.overview.look.clone();
  const goalPos = new THREE.Vector3();
  const goalLook = new THREE.Vector3();
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const pointer = new THREE.Vector2();
  const pointerGoal = new THREE.Vector2();

  // Narrow canvases pull the camera back so the subject stays in frame.
  let fit = 1;
  let close = 1.5;
  stage.onResize = (w, h) => {
    const r = w / h;
    fit = r < 0.6 ? 1.9 : r < 0.8 ? 1.45 : r < 1.1 ? 1.15 : 1;
    // small canvases (phones) keep close-ups a little wider so each part is seen whole
    close = (w < 600 ? 1.85 : 1.5) * Math.sqrt(fit);
  };
  const framed = (key, out, target) => {
    const scale = key === 'overview' ? fit : close;
    return out.copy(pre[key].pos).sub(pre[key].look).multiplyScalar(scale).add(pre[key].look) && target.copy(pre[key].look);
  };
  const smooth = (t) => t * t * (3 - 2 * t);

  // every material that can glow, with its resting emissive level
  const glowMats = {};
  for (const [key, p] of Object.entries(parts)) {
    glowMats[key] = [p.mat, ...(p.mats || [])].filter((m) => m && m.emissive);
    glowMats[key].forEach((m) => {
      m.userData.base = m.emissiveIntensity;
      if (m.emissive.getHex() === 0) m.emissive.setHex(0x0d9949);
    });
  }

  const look2 = new THREE.Vector3();
  stage.onFrame((time, dt) => {
    // goal = blend of the two path stops around the current scroll progress
    const f = Math.min(Math.max(progress, 0), path.length - 1);
    const i = Math.min(Math.floor(f), path.length - 2);
    const t = path.length > 1 ? smooth(f - Math.max(i, 0)) : 0;
    const k0 = path[Math.max(i, 0)];
    const k1 = path[Math.min(Math.max(i, 0) + 1, path.length - 1)];
    framed(k0, a, goalLook);
    framed(k1, b, look2);
    goalPos.copy(a).lerp(b, t);
    goalLook.lerp(look2, t);

    // frame-rate independent damping: same feel at 60, 120 or 30 fps
    const k = stage.still ? 1 : 1 - Math.exp(-dt * 4.5);
    camPos.lerp(goalPos, k);
    camLook.lerp(goalLook, k);
    camera.position.copy(camPos);
    camera.lookAt(camLook);

    if (!stage.still) {
      pointer.lerp(pointerGoal, 1 - Math.exp(-dt * 3));
      world.rotation.y = Math.sin(time * 0.18) * 0.16 + pointer.x * 0.12;
      world.rotation.x = pointer.y * 0.04;
      updateParticles(dt);
      wheels.forEach((w, n) => (w.rotation.z = time * (0.4 + n * 0.1)));
    }

    // glow follows the same blend as the camera
    const pulse = stage.still ? 0.6 : 0.55 + Math.sin(time * 2.4) * 0.15;
    for (const [key, mats] of Object.entries(glowMats)) {
      const w = (key === k0 ? 1 - t : 0) + (key === k1 && k1 !== k0 ? t : 0);
      for (const m of mats) {
        const target = Math.max(m.userData.base, w * pulse);
        m.emissiveIntensity += (target - m.emissiveIntensity) * (stage.still ? 1 : 1 - Math.exp(-dt * 6));
      }
    }
  });

  // mouse-only parallax: touch scrolling must never tilt the scene
  if (!stage.still) {
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      pointerGoal.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    }, { passive: true });
  }

  return {
    /** keys: ordered camera stops, e.g. ['overview', 'reservoir', 'pump', ...] */
    setPath(keys) {
      path = keys.filter((key) => pre[key]);
    },
    /** fractional index into the path (0 = first stop, 1.5 = halfway between 2nd and 3rd) */
    setProgress(f) {
      progress = f;
      if (stage.still) stage.renderOnce();
    },
  };
}
