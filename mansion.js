
/* ==========================================
   VANTAGE X GROUP LTD.
   CINEMATIC 3D MANSION EXPERIENCE
========================================== */

import * as THREE from
  "https://esm.sh/three@0.180.0";

const canvas = document.getElementById("mansionCanvas");
const container = document.getElementById("mansionScene");

const enterButton = document.getElementById("enterHeadquarters");
const skipButton = document.getElementById("skipMansionIntro");

const scene = new THREE.Scene();
scene.background = new THREE.Color("#080808");
scene.fog = new THREE.Fog("#080808", 25, 85);

const camera = new THREE.PerspectiveCamera(
  42,
  1,
  0.1,
  200
);

camera.position.set(0, 7, 38);
camera.lookAt(0, 5, 0);

let renderer;

try {
  renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    powerPreference: "high-performance"
  });
} catch (error) {
  console.error("3D rendering unavailable:", error);
  container.dataset.status = "unavailable";
}

if (renderer) {
  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, 1.5)
  );

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  scene.add(
    new THREE.AmbientLight(0xffffff, 1.2)
  );

  const moonlight = new THREE.DirectionalLight(
    0xd9d5ce,
    2
  );

  moonlight.position.set(-12, 20, 15);
  scene.add(moonlight);

  const goldLight = new THREE.PointLight(
    0xd6b779,
    120,
    55
  );

  goldLight.position.set(0, 8, 12);
  scene.add(goldLight);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.MeshStandardMaterial({
      color: "#111111",
      roughness: 0.85
    })
  );

  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.1;
  scene.add(ground);

  function resizeScene() {
    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
  }

  window.addEventListener("resize", resizeScene);
  resizeScene();
}
