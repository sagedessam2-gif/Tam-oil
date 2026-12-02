import * as THREE from 'three';

import { reducedMotion } from '../motion.js';

export { reducedMotion };

/**
 * Shared renderer setup for every 3D scene on the site.
 * - DPR capped at 2, sized to the canvas' parent with a ResizeObserver
 * - render loop runs only while the canvas is on screen and the tab is visible
 * - with reduced motion, renders a single still frame (and again on resize)
 */
export function createStage(canvas, { fov = 35, near = 0.1, far = 100 } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fov, 1, near, far);
  const timer = new THREE.Timer();
  timer.connect(document);
  const still = reducedMotion();

  let frameFn = () => {};
  let visible = false;
  let raf = 0;

  const host = canvas.parentElement;
  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    stage.onResize?.(width, height);
    if (still || !visible) renderOnce();
  };

  const renderOnce = () => {
    timer.update();
    frameFn(timer.getElapsed(), 0);
    renderer.render(scene, camera);
  };

  const loop = (ts) => {
    raf = requestAnimationFrame(loop);
    timer.update(ts);
    const dt = Math.min(timer.getDelta(), 0.05);
    frameFn(timer.getElapsed(), dt);
    renderer.render(scene, camera);
  };

  const start = () => {
    if (still || raf) return;
    timer.update();
    raf = requestAnimationFrame(loop);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  new ResizeObserver(resize).observe(host);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    visible && !document.hidden ? start() : stop();
  }, { rootMargin: '100px' }).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : visible && start()));

  const stage = {
    THREE,
    renderer,
    scene,
    camera,
    still,
    onResize: null,
    onFrame(fn) {
      frameFn = fn;
      resize();
      renderOnce();
      canvas.classList.add('is-ready');
    },
    renderOnce,
  };
  return stage;
}

/** Standard light rig shared by the scenes, tinted with the brand colours. */
export function addLights(scene, { green = 0x0d9949, blue = 0x287fc2 } = {}) {
  scene.add(new THREE.HemisphereLight(0xcfe6ff, 0x1a120b, 1.1));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(5, 8, 6);
  scene.add(key);
  const rimBlue = new THREE.PointLight(blue, 30, 30, 1.6);
  rimBlue.position.set(-6, 2, -3);
  scene.add(rimBlue);
  const rimGreen = new THREE.PointLight(green, 24, 30, 1.6);
  rimGreen.position.set(6, -4, 4);
  scene.add(rimGreen);
  return { key, rimBlue, rimGreen };
}
