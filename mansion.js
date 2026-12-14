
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
let mansion;
let gold;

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

/* ==========================================
   VANTAGE X — MANSION ARCHITECTURE
========================================== */

if (renderer) {
  mansion = new THREE.Group();
  scene.add(mansion);

  const blackStone = new THREE.MeshStandardMaterial({
    color: "#171717",
    roughness: 0.32,
    metalness: 0.45
  });

  const darkGlass = new THREE.MeshStandardMaterial({
    color: "#15191c",
    roughness: 0.12,
    metalness: 0.65
  });

  gold = new THREE.MeshStandardMaterial({
    color: "#D6B779",
    metalness: 0.75,
    roughness: 0.22
  });

  const windowLight = new THREE.MeshStandardMaterial({
    color: "#FFE1A3",
    emissive: "#D69C42",
    emissiveIntensity: 1.8
  });

  function buildingPart(
    width,
    height,
    depth,
    x,
    y,
    z,
    material
  ) {
    const part = new THREE.Mesh(
      new THREE.BoxGeometry(width, height, depth),
      material
    );

    part.position.set(x, y, z);
    mansion.add(part);

    return part;
  }

  // MAIN CENTRAL BUILDING
  buildingPart(15, 8, 8, 0, 4, 0, blackStone);
  buildingPart(15, 0.35, 8.5, 0, 8.1, 0, gold);

  // LEFT AND RIGHT WINGS
  buildingPart(8, 5.5, 7, -11.5, 2.75, 0, blackStone);
  buildingPart(8, 5.5, 7, 11.5, 2.75, 0, blackStone);

  buildingPart(8, 0.3, 7.5, -11.5, 5.6, 0, gold);
  buildingPart(8, 0.3, 7.5, 11.5, 5.6, 0, gold);

  // UPPER CENTRAL FLOOR
  buildingPart(10, 4.5, 6, 0, 10.3, 0, blackStone);

  // CENTRAL ROOFLINE
  buildingPart(11, 0.35, 7, 0, 12.6, 0, gold);

  // FRONT WINDOWS
  for (let side of [-1, 1]) {
    for (let level of [2.8, 9.8]) {
      for (let position of [-3, 3]) {
        buildingPart(
          1.8,
          2.4,
          0.12,
          position,
          level,
          4.08,
          windowLight
        );
      }
    }
  }

  // WING WINDOWS
  for (let side of [-1, 1]) {
    for (let position of [-12, -10, 10, 12]) {
      buildingPart(
        1.1,
        2.1,
        0.12,
        position,
        2.8,
        3.56,
        windowLight
      );
    }
  }

  // GRAND ENTRANCE FRAME
  buildingPart(4.5, 5.2, 0.5, 0, 2.6, 4.35, gold);
  buildingPart(3.8, 4.7, 0.25, 0, 2.35, 4.65, darkGlass);

  // FRONT ENTRANCE STEPS
  for (let step = 0; step < 5; step++) {
    buildingPart(
      7 + step * 1.3,
      0.3,
      1.2,
      0,
      0.2 + step * 0.3,
      5.2 + step * 1.1,
      blackStone
    );
  }

  // GOLD LIGHTING AT THE ENTRANCE
  const entranceGlow = new THREE.PointLight(
    0xffd58a,
    100,
    20
  );

  entranceGlow.position.set(0, 4, 7);
  mansion.add(entranceGlow);
}

/* ==========================================
   VANTAGE X — GRAND DOUBLE ENTRANCE DOORS
========================================== */

let leftDoor;
let rightDoor;

if (renderer) {
  const doorMaterial = new THREE.MeshStandardMaterial({
    color: "#241B12",
    roughness: 0.28,
    metalness: 0.65
  });

  const doorWidth = 1.8;
  const doorHeight = 4.4;
  const doorDepth = 0.25;

  leftDoor = new THREE.Group();
  rightDoor = new THREE.Group();

  leftDoor.position.set(-doorWidth, 0.2, 4.85);
  rightDoor.position.set(doorWidth, 0.2, 4.85);

  const leftPanel = new THREE.Mesh(
    new THREE.BoxGeometry(
      doorWidth,
      doorHeight,
      doorDepth
    ),
    doorMaterial
  );

  const rightPanel = new THREE.Mesh(
    new THREE.BoxGeometry(
      doorWidth,
      doorHeight,
      doorDepth
    ),
    doorMaterial
  );

  leftPanel.position.x = doorWidth / 2;
  rightPanel.position.x = -doorWidth / 2;

  leftDoor.add(leftPanel);
  rightDoor.add(rightPanel);

  mansion.add(leftDoor);
  mansion.add(rightDoor);

  // Gold door handles
  const handleGeometry = new THREE.SphereGeometry(
    0.09,
    16,
    16
  );

  const leftHandle = new THREE.Mesh(
    handleGeometry,
    gold
  );

  const rightHandle = new THREE.Mesh(
    handleGeometry,
    gold
  );

  leftHandle.position.set(1.5, 2.1, 0.18);
  rightHandle.position.set(-1.5, 2.1, 0.18);

  leftDoor.add(leftHandle);
  rightDoor.add(rightHandle);
}

/* ==========================================
   VANTAGE X — CINEMATIC ANIMATION
========================================== */

if (renderer && leftDoor && rightDoor) {
  const clock = new THREE.Clock();

  let animationTime = 0;
  let entranceReady = false;
  let hasEntered = false;

  const animationDuration = 8;

  if (enterButton) {
    enterButton.disabled = true;
    enterButton.textContent = "Preparing Headquarters...";
    enterButton.style.opacity = "0";
    enterButton.style.pointerEvents = "none";
  }

  function revealEntrance() {
    entranceReady = true;

    if (enterButton) {
      enterButton.disabled = false;
      enterButton.textContent = "ENTER VANTAGE X";
      enterButton.style.opacity = "1";
      enterButton.style.pointerEvents = "auto";
    }
  }

  function finishAnimation() {
    animationTime = animationDuration;

    camera.position.set(0, 7, 25);
    camera.lookAt(0, 5, 0);

    leftDoor.rotation.y = -1.15;
    rightDoor.rotation.y = 1.15;

    revealEntrance();
  }

  function animate() {
    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.05);

    if (!entranceReady) {
      animationTime += delta;

      const progress = Math.min(
        animationTime / animationDuration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      camera.position.z = 38 - (13 * eased);
      camera.position.y = 7 - (0.5 * eased);
      camera.lookAt(0, 5, 0);

      const doorProgress = Math.max(
        0,
        Math.min((progress - 0.55) / 0.45, 1)
      );

      const doorOpening = doorProgress * doorProgress *
        (3 - 2 * doorProgress);

      leftDoor.rotation.y = -1.15 * doorOpening;
      rightDoor.rotation.y = 1.15 * doorOpening;

      if (progress >= 1) {
        revealEntrance();
      }
    }

    renderer.render(scene, camera);
  }

  animate();

  if (enterButton) {
    enterButton.addEventListener("click", function () {
      if (!entranceReady || hasEntered) return;

      hasEntered = true;
      enterButton.textContent = "WELCOME TO VANTAGE X";

      window.location.href = "home.html";
    });
  }

  if (skipButton) {
    skipButton.addEventListener("click", finishAnimation);
  }
}
