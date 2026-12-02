import { createStage, addLights } from './stage.js';

/* Low-poly beam pump: crank turns, pitman arms push the walking beam, horsehead lifts the rod. */
export function mountPumpjack(canvas) {
  const stage = createStage(canvas, { fov: 30 });
  const { THREE, scene, camera } = stage;
  addLights(scene);
  const sun = new THREE.PointLight(0xffa25a, 40, 40, 1.4);
  sun.position.set(-6, 3, -6);
  scene.add(sun);

  const steel = new THREE.MeshStandardMaterial({ color: 0x33414d, roughness: 0.55, metalness: 0.7 });
  const green = new THREE.MeshStandardMaterial({ color: 0x0d9949, roughness: 0.45, metalness: 0.4 });
  const blue = new THREE.MeshStandardMaterial({ color: 0x287fc2, roughness: 0.4, metalness: 0.45 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1a232b, roughness: 0.8, metalness: 0.3 });
  const rodMat = new THREE.MeshStandardMaterial({ color: 0xd8e0e6, roughness: 0.2, metalness: 1 });

  const rig = new THREE.Group();
  scene.add(rig);
  const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  const cyl = (r, h, m, seg = 20) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m);

  // ground pad and skid
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 0.06, 64), new THREE.MeshStandardMaterial({ color: 0x15232e, roughness: 0.9, transparent: true, opacity: 0.45 }));
  pad.position.y = -0.03;
  const padRing = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.025, 8, 96), new THREE.MeshBasicMaterial({ color: 0x0d9949 }));
  padRing.rotation.x = Math.PI / 2;
  rig.add(padRing);
  rig.add(pad);
  const skid = box(5.2, 0.22, 1.2, dark);
  skid.position.set(0.4, 0.11, 0);
  rig.add(skid);

  // samson post (A-frame)
  const PIVOT = new THREE.Vector3(0, 3.2, 0);
  for (const z of [-0.45, 0.45]) {
    for (const x of [-0.55, 0.55]) {
      const leg = cyl(0.06, 3.2, steel, 10);
      const foot = new THREE.Vector3(x, 0.2, z);
      const top = new THREE.Vector3(0, PIVOT.y, z * 0.35);
      leg.position.copy(foot).add(top).multiplyScalar(0.5);
      leg.lookAt(top);
      leg.rotateX(Math.PI / 2);
      leg.scale.y = foot.distanceTo(top) / 3.2;
      rig.add(leg);
    }
  }
  for (const yy of [1.0, 1.9]) {
    const rung = box(0.04, 0.04, 0.9 - yy * 0.2, steel);
    rung.position.set(-0.55 + yy * 0.17, yy, 0);
    rig.add(rung);
  }

  // walking beam + horsehead (pivots at PIVOT)
  const beam = new THREE.Group();
  beam.position.copy(PIVOT);
  rig.add(beam);
  const beamBar = box(4.0, 0.26, 0.24, green);
  beamBar.position.x = -0.3;
  beam.add(beamBar);
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.55);
  shape.absarc(0, -0.2, 0.75, Math.PI / 2, -Math.PI / 2, true);
  shape.lineTo(0, -0.95);
  shape.lineTo(0.35, -0.5);
  shape.lineTo(0.35, 0.3);
  shape.lineTo(0, 0.55);
  const horse = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.36, bevelEnabled: false }), blue);
  horse.rotation.y = Math.PI;
  horse.position.set(-2.3, 0.1, 0.18);
  beam.add(horse);
  const bearing = cyl(0.16, 0.5, steel);
  bearing.rotation.x = Math.PI / 2;
  bearing.position.copy(PIVOT);
  rig.add(bearing);

  // gearbox, motor, cranks + counterweights
  const CRANK = new THREE.Vector3(1.85, 1.15, 0);
  const gearbox = box(0.9, 0.8, 0.8, dark);
  gearbox.position.set(CRANK.x, 0.62, 0);
  const motor = cyl(0.26, 0.7, blue);
  motor.rotation.x = Math.PI / 2;
  motor.position.set(2.8, 0.55, 0);
  const belt = box(0.9, 0.12, 0.08, dark);
  belt.position.set(2.35, 0.95, 0.42);
  rig.add(gearbox, motor, belt);
  const cranks = [];
  for (const z of [-0.5, 0.5]) {
    const c = new THREE.Group();
    c.position.set(CRANK.x, CRANK.y, z);
    const arm = box(1.5, 0.16, 0.1, steel);
    arm.position.x = 0.15;
    const weight = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.14, 32, 1, false, 0, Math.PI), green);
    weight.rotation.x = Math.PI / 2;
    weight.rotation.y = Math.PI / 2;
    weight.position.x = -0.45;
    c.add(arm, weight);
    rig.add(c);
    cranks.push(c);
  }
  const pitmen = [-0.58, 0.58].map((z) => {
    const p = cyl(0.04, 1, steel, 8);
    p.userData.z = z;
    rig.add(p);
    return p;
  });

  // wellhead + polished rod
  const wh = cyl(0.2, 0.5, steel);
  wh.position.set(-2.6, 0.45, 0);
  const tee = cyl(0.08, 0.8, steel);
  tee.rotation.z = Math.PI / 2;
  tee.position.set(-2.6, 0.5, 0);
  rig.add(wh, tee);
  const rod = cyl(0.025, 1, rodMat, 8);
  rig.add(rod);

  camera.position.set(-6, 3.5, 8.8);
  const look = new THREE.Vector3(0.1, 1.85, 0);
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));

  const pin = new THREE.Vector3();
  const rear = new THREE.Vector3();
  const place = (mesh, a, b) => {
    mesh.position.copy(a).add(b).multiplyScalar(0.5);
    mesh.scale.y = a.distanceTo(b);
    mesh.lookAt(b);
    mesh.rotateX(Math.PI / 2);
  };

  stage.onFrame((time) => {
    const theta = stage.still ? 0.9 : time * 1.3;
    const phi = Math.sin(theta) * 0.24;
    beam.rotation.z = -phi;
    cranks.forEach((c) => (c.rotation.z = theta));
    // pitman: from crank pin to the rear of the beam
    rear.set(1.6 * Math.cos(phi), -1.6 * Math.sin(phi), 0).add(PIVOT);
    pitmen.forEach((p) => {
      pin.set(CRANK.x + Math.cos(theta) * 0.8, CRANK.y + Math.sin(theta) * 0.8, p.userData.z);
      place(p, pin, rear.clone().setZ(p.userData.z));
    });
    // rod hangs from the horsehead face
    const frontY = PIVOT.y + 2.3 * Math.sin(phi) - 0.75;
    place(rod, new THREE.Vector3(-2.62, frontY, 0), new THREE.Vector3(-2.62, 0.7, 0));
    rig.rotation.y = stage.still ? -0.35 : -0.35 + Math.sin(time * 0.12) * 0.2;
    camera.lookAt(look);
  });

  stage.onResize = (w, h) => {
    const narrow = w / h < 1;
    camera.position.set(-6, 3.5, narrow ? 12.5 : 8.8);
  };
}
