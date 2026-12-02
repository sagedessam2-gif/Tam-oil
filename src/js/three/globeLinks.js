import { createStage } from './stage.js';

/*
  Dotted globe centred on Egypt. Arcs run from each partner's home base (only where it is
  known) into Egypt, with a pulse travelling along each arc.
*/
const EGYPT = [30.03, 31.24]; // Cairo

export function mountGlobe(canvas, origins) {
  const stage = createStage(canvas, { fov: 30 });
  const { THREE, scene, camera } = stage;
  const R = 2;

  const toVec = ([lat, lon], r = R) => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
  };

  const globe = new THREE.Group();
  scene.add(globe);

  // core sphere
  globe.add(new THREE.Mesh(
    new THREE.SphereGeometry(R * 0.985, 64, 48),
    new THREE.MeshBasicMaterial({ color: 0x07182a }),
  ));
  // atmosphere rim
  globe.add(new THREE.Mesh(
    new THREE.SphereGeometry(R * 1.12, 64, 48),
    new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: { c: { value: new THREE.Color(0x287fc2) } },
      vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: 'uniform vec3 c; varying vec3 vN; void main(){ float i = pow(0.72 - dot(vN, vec3(0,0,1.)), 3.0); gl_FragColor = vec4(c, clamp(i,0.,1.)); }',
    }),
  ));

  // dotted latitude/longitude field (fibonacci sphere)
  const N = 2600;
  const dots = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = Math.PI * (3 - Math.sqrt(5)) * i;
    dots.set([Math.cos(t) * r * R, y * R, Math.sin(t) * r * R], i * 3);
  }
  const dotGeo = new THREE.BufferGeometry();
  dotGeo.setAttribute('position', new THREE.BufferAttribute(dots, 3));
  globe.add(new THREE.Points(dotGeo, new THREE.PointsMaterial({ color: 0x3d7fb0, size: 0.035, transparent: true, opacity: 0.9 })));

  // Egypt marker
  const home = toVec(EGYPT);
  const marker = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), new THREE.MeshBasicMaterial({ color: 0x2fe07f }));
  marker.position.copy(home);
  globe.add(marker);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.08, 0.1, 40), new THREE.MeshBasicMaterial({ color: 0x2fe07f, transparent: true, side: THREE.DoubleSide }));
  ring.position.copy(home).multiplyScalar(1.002);
  ring.lookAt(home.clone().multiplyScalar(2));
  globe.add(ring);

  // arcs (deduplicated origins)
  const unique = [...new Map(origins.map((o) => [o.join(','), o])).values()];
  const arcs = unique.map((o, i) => {
    const a = toVec(o);
    const mid = a.clone().add(home).multiplyScalar(0.5);
    const lift = 1 + a.distanceTo(home) * 0.32;
    mid.setLength(R * lift);
    const curve = new THREE.QuadraticBezierCurve3(a, mid, home);
    const line = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 64, 0.008, 6),
      new THREE.MeshBasicMaterial({ color: 0x5aa9e6, transparent: true, opacity: 0.55 }),
    );
    globe.add(line);
    const base = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 10), new THREE.MeshBasicMaterial({ color: 0x5aa9e6 }));
    base.position.copy(a);
    globe.add(base);
    const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 10), new THREE.MeshBasicMaterial({ color: 0x2fe07f }));
    globe.add(pulse);
    return { curve, pulse, offset: i / unique.length };
  });

  // face Egypt towards the camera, tilted slightly so the arcs from the west are visible
  const baseRotY = -Math.atan2(home.x, home.z) + 0.75;
  globe.rotation.set(0.32, baseRotY, 0);
  camera.position.set(0, 0.4, 11.5);
  camera.lookAt(0, 0, 0);
  stage.onResize = (w, h) => camera.position.setZ(w / h < 1 ? 14 : 11.5);

  stage.onFrame((time) => {
    globe.rotation.y = baseRotY + (stage.still ? 0 : Math.sin(time * 0.15) * 0.25);
    const s = 1 + ((time * 0.8) % 1) * 1.6;
    ring.scale.setScalar(s);
    ring.material.opacity = 1 - ((time * 0.8) % 1);
    arcs.forEach(({ curve, pulse, offset }) => {
      pulse.position.copy(curve.getPoint(stage.still ? 0.6 : (time * 0.25 + offset) % 1));
    });
  });
}
