/* =========================================
   VANTAGE X GROUP LTD.
   DIGITAL HEADQUARTERS
   MANSION EXPERIENCE CONTROLLER
========================================= */

import * as THREE from
  "https://esm.sh/three@0.180.0";

import { GLTFLoader } from
  "https://esm.sh/three@0.180.0/examples/jsm/loaders/GLTFLoader.js";

const canvas = document.getElementById("mansionCanvas");
const sceneContainer = document.getElementById("mansionScene");

const enterButton = document.getElementById("enterHeadquarters");
const skipButton = document.getElementById("skipMansionIntro");

const headquarters = document.getElementById("headquarters");

if (canvas && sceneContainer) {
  initializeMansion();
}

function initializeMansion() {
  let renderer;
  let animationFrame;
  let mansionModel = null;
  let sceneReady = false;
  let entered = false;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#080808");

  const sceneWidth = Math.max(
    sceneContainer.clientWidth,
    1
  );

  const sceneHeight = Math.max(
    sceneContainer.clientHeight,
    650
  );

  const sceneWidth = Math.max(
  sceneContainer.clientWidth,
  1
);

const sceneHeight = Math.max(
  sceneContainer.clientHeight,
  650
);

const camera = new THREE.PerspectiveCamera(
  45,
  sceneWidth / sceneHeight,
  0.1,
  1000
);
   

  camera.position.set(0, 5, 18);

  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance"
    });
  } catch (error) {
    showFallback();
    return;
  }

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, 1.5)
  );

  renderer.setSize(
    sceneContainer.clientWidth,
    650
  );

  renderer.outputColorSpace = THREE.SRGBColorSpace;

  /* LIGHTING */

  scene.add(
    new THREE.AmbientLight(0xffffff, 1.5)
  );

  const sunlight = new THREE.DirectionalLight(
    0xffe5b5,
    3
  );

  sunlight.position.set(8, 12, 10);
  scene.add(sunlight);

  const entranceLight = new THREE.PointLight(
    0xd6b779,
    35,
    35
  );

  entranceLight.position.set(0, 4, 5);
  scene.add(entranceLight);

  /* TEMPORARY GROUND */

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(100, 100),
    new THREE.MeshStandardMaterial({
      color: "#151515",
      roughness: 0.9
    })
  );

  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.1;
  scene.add(ground);

  /* LOAD MANSION MODEL */

  const loader = new GLTFLoader();

  loader.load(
    "assets/vantage-mansion.glb",

    function (gltf) {
      mansionModel = gltf.scene;
      scene.add(mansionModel);

      sceneReady = true;

      if (enterButton) {
        enterButton.disabled = false;
        enterButton.textContent = "Enter Headquarters";
      }

      sceneContainer.setAttribute(
        "data-3d-status",
        "ready"
      );
    },

    undefined,

    function (error) {
      console.error("Mansion model loading failed:", error);
      showFallback();
    }
  );

  /* ENTER HEADQUARTERS */

  if (enterButton) {
    enterButton.addEventListener("click", function () {
      if (!sceneReady || entered) return;

      entered = true;

      enterButton.disabled = true;
      enterButton.textContent = "Entering Headquarters...";

      if (headquarters) {
        headquarters.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth"
        });
      }
    });
  }

  /* SKIP INTRO */

  if (skipButton) {
    skipButton.addEventListener("click", function () {
      if (headquarters) {
        headquarters.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth"
        });
      }
    });
  }

  /* RESPONSIVE RENDERING */

  function resizeScene() {
    const width = sceneContainer.clientWidth;
    const height = 650;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, 1.5)
    );
  }

  window.addEventListener("resize", resizeScene);

  /* RENDER LOOP */

  function animate() {
    animationFrame = requestAnimationFrame(animate);

    if (mansionModel && !reducedMotion) {
      mansionModel.rotation.y += 0.0003;
    }

    renderer.render(scene, camera);
  }

  animate();

  /* FALLBACK */

  function showFallback() {
    sceneContainer.setAttribute(
      "data-3d-status",
      "unavailable"
    );

    if (enterButton) {
      enterButton.disabled = true;
      enterButton.textContent = "3D Experience Unavailable";
    }
  }

  /* CLEANUP */

  window.addEventListener("pagehide", function () {
    cancelAnimationFrame(animationFrame);
    window.removeEventListener("resize", resizeScene);

    renderer.dispose();
  });
}

