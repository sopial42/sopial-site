import * as THREE from 'three';

const canvas = document.getElementById('sky');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const altEl = document.getElementById('alt');
const TOP_Y = 220;
let targetY = 0;

function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const p = max > 0 ? scrollY / max : 0;
  targetY = p * TOP_Y;
  altEl.textContent = String(Math.round(p * 15000)).padStart(4, '0');
  const t = Math.min(1, p * 1.2);
  document.body.style.setProperty('--sky-low', `hsl(${200 - t * 6} 95% ${80 - t * 12}%)`);
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
} catch {
  canvas.remove();
}

if (renderer) {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xbfe6ff, 40, 120);
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 300);
  camera.position.set(0, 0, 30);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x9fc9ef, 2.2));
  const sun = new THREE.DirectionalLight(0xfff3d6, 1.6);
  sun.position.set(30, 60, 40);
  scene.add(sun);

  const cube = new THREE.BoxGeometry(1, 1, 1);
  const cloudMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const clouds = [];

  function makeCloud(x, y, z, scale) {
    const n = 10 + Math.floor(Math.random() * 14);
    const mesh = new THREE.InstancedMesh(cube, cloudMat, n);
    const m = new THREE.Matrix4();
    for (let i = 0; i < n; i++) {
      const s = 1.5 + Math.random() * 2.5;
      const px = Math.round((Math.random() - 0.5) * 10);
      const py = Math.round(Math.random() * 2);
      const pz = Math.round((Math.random() - 0.5) * 4);
      m.compose(new THREE.Vector3(px, py, pz), new THREE.Quaternion(), new THREE.Vector3(s, s * 0.8, s));
      mesh.setMatrixAt(i, m);
    }
    mesh.position.set(x, y, z);
    mesh.scale.setScalar(scale);
    mesh.userData.speed = 0.4 + Math.random() * 0.8;
    scene.add(mesh);
    clouds.push(mesh);
  }

  for (let i = 0; i < 46; i++) {
    makeCloud((Math.random() - 0.5) * 110, Math.random() * (TOP_Y + 30) - 15, -10 - Math.random() * 60, 0.7 + Math.random() * 0.9);
  }

  const box = (w, h, d, color) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color }));

  // Tuyaux façon Flappy, aux altitudes des niveaux
  function makePipe(x, y, up) {
    const g = new THREE.Group();
    const body = box(3, 14, 3, 0x74bf2e);
    const lip = box(3.8, 1.4, 3.8, 0x5ea823);
    body.position.y = up ? -7 : 7;
    lip.position.y = up ? 0.7 : -0.7;
    g.add(body, lip);
    g.position.set(x, y, -22);
    scene.add(g);
  }
  [[40, -36], [80, 36], [125, -36], [165, 36]].forEach(([y, x]) => { makePipe(x, y - 4, true); makePipe(x, y + 6, false); });

  // Oiseau voxel
  const bird = new THREE.Group();
  const body = box(2.2, 1.8, 1.6, 0xffd84a);
  const belly = box(1.2, 0.8, 1.62, 0xfff1a8); belly.position.set(0.2, -0.5, 0);
  const eye = box(0.7, 0.7, 1.7, 0xffffff); eye.position.set(0.7, 0.4, 0);
  const pupil = box(0.3, 0.35, 1.75, 0x1d2433); pupil.position.set(0.9, 0.35, 0);
  const beak = box(0.9, 0.5, 1.2, 0xf7932f); beak.position.set(1.4, -0.2, 0);
  const wing = box(1, 0.6, 1.7, 0xf2c230); wing.position.set(-0.5, -0.1, 0);
  bird.add(body, belly, eye, pupil, beak, wing);
  bird.rotation.y = -0.35;
  const hitbox = new THREE.Mesh(new THREE.SphereGeometry(2.4, 8, 8), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
  bird.add(hitbox);
  scene.add(bird);

  // Clic sur l'oiseau : sursaut + plumes
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const featherGeo = new THREE.BoxGeometry(0.9, 0.16, 0.45);
  const featherColors = [0xffd84a, 0xfff1a8, 0xffffff, 0xf2c230];
  const feathers = [];
  let twitch = 0, hop = 0;
  const blocked = (el) => el.closest('a, button, input, textarea, label, summary, details, form, .card, .level-tile');
  function onBird(e) {
    ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    return raycaster.intersectObject(bird, true).length > 0;
  }
  function poke() {
    twitch = 0.6;
    hop = 3.5;
    const n = 6 + Math.floor(Math.random() * 5);
    for (let i = 0; i < n; i++) {
      const mat = new THREE.MeshLambertMaterial({ color: featherColors[i % featherColors.length], transparent: true });
      const f = new THREE.Mesh(featherGeo, mat);
      f.position.copy(bird.position).add(new THREE.Vector3((Math.random() - 0.5) * 1.5, (Math.random() - 0.5) * 1.2, 0.5));
      f.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      f.userData = {
        vel: new THREE.Vector3((Math.random() - 0.5) * 7, 2 + Math.random() * 4, (Math.random() - 0.2) * 3),
        spin: new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6),
        life: 1.6 + Math.random() * 0.8, phase: Math.random() * 6,
      };
      scene.add(f);
      feathers.push(f);
    }
  }
  addEventListener('pointerdown', (e) => { if (!blocked(e.target) && onBird(e)) poke(); });
  addEventListener('pointermove', (e) => {
    document.documentElement.style.cursor = !blocked(e.target) && onBird(e) ? 'pointer' : '';
  }, { passive: true });

  let camY = 0;

  function resize() {
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    bird.position.x = innerWidth < 640 ? -5 : -13;
  }
  addEventListener('resize', resize);
  resize();

  const clock = new THREE.Clock();
  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    camY += (targetY - camY) * (reduced ? 1 : 0.06);
    camera.position.y = camY;
    if (!reduced) {
      for (const c of clouds) {
        c.position.x += c.userData.speed * dt;
        if (c.position.x > 65) c.position.x = -65;
      }
      wing.rotation.z = Math.sin(t * (twitch > 0 ? 40 : 12)) * (twitch > 0 ? 1.1 : 0.6);
    }
    for (let i = feathers.length - 1; i >= 0; i--) {
      const f = feathers[i], u = f.userData;
      u.life -= dt;
      u.vel.y -= 5 * dt;
      u.vel.y = Math.max(u.vel.y, -2.2);
      u.vel.x *= 0.985;
      f.position.addScaledVector(u.vel, dt);
      f.position.x += Math.sin(t * 5 + u.phase) * 1.2 * dt;
      f.rotation.x += u.spin.x * dt; f.rotation.y += u.spin.y * dt; f.rotation.z += u.spin.z * dt;
      f.material.opacity = Math.min(1, u.life);
      if (u.life <= 0) { scene.remove(f); f.material.dispose(); feathers.splice(i, 1); }
    }
    twitch = Math.max(0, twitch - dt);
    hop = Math.max(0, hop - dt * 9);
    const climbing = targetY - camY;
    bird.position.y = camY - 4 + (reduced ? 0 : Math.sin(t * 2.2) * 0.8) + hop * 0.5;
    bird.position.z = 8;
    const shake = reduced ? 0 : Math.sin(t * 55) * 0.5 * twitch;
    bird.rotation.z = THREE.MathUtils.clamp(climbing * 0.08, -0.4, 0.5) + shake;
    bird.scale.set(1 + 0.25 * twitch, 1 - 0.25 * twitch, 1);
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  frame();
}
