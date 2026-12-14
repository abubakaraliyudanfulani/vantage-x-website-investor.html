
/* =========================================
   VANTAGE X GROUP LTD.
   3D DIGITAL HEADQUARTERS
   MANSION ENGINE
========================================= */

import * as THREE from
  "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";

import { GLTFLoader } from
  "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/loaders/GLTFLoader.js";

const canvas = document.getElementById("mansionCanvas");
const sceneContainer = document.getElementById("mansionScene");

if (!canvas || !sceneContainer) {
  console.info("VANTAGE X 3D experience is not present on this page.");
} else {
  initializeMansion();
}

function initializeMansion() {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let renderer;
  let animationFrame;
  let mansionModel = null;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#080808");

  const camera = new THREE.PerspectiveCamera(
    45,
    sceneContainer.clientWidth / sceneContainer.clientHeight,
    0.1,
    1000
  );

  camera.position.set(0, 5, 18);

  try {
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance"
    });
  } catch (error) {
    showFallback();
    return;
  }

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, 2)
  );

  renderer.setSize(
    sceneContainer.clientWidth,
    sceneContainer.clientHeight
  );

  renderer.outputColorSpace = THREE.SRGBColorSpace;

  /* LIGHTING */

  const ambientLight = new THREE.AmbientLight(
    0xffffff,
    1.5
  );

  scene.add(ambientLight);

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

  /* TEMPORARY ARCHITECTURAL PLACEHOLDER */

  const groundGeometry = new THREE.PlaneGeometry(
    100,
    100
  );

  const groundMaterial = new THREE.MeshStandardMaterial({
    color: "#151515",
    roughness: 0.9
  });

  const ground = new THREE.Mesh(
    groundGeometry,
    groundMaterial
  );

  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.1;
  scene.add(ground);

  /* LOAD THE FUTURE MANSION MODEL */

  const loader = new GLTFLoader();

  loader.load(
    "assets/vantage-mansion.glb",

    function (gltf) {
      mansionModel = gltf.scene;

      mansionModel.position.set(0, 0, 0);
      mansionModel.scale.set(1, 1, 1);

      scene.add(mansionModel);

      sceneContainer.classList.add("vx-scene-ready");
    },

    undefined,

    function () {
      console.info(
        "Mansion model is not installed yet. The 3D scene remains in fallback mode."
      );
    }
  );

  /* RESPONSIVE CAMERA */

  function resizeScene() {
    const width = sceneContainer.clientWidth;
    const height = Math.max(
      sceneContainer.clientHeight,
      400
    );

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, 2)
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
    sceneContainer.classList.add("vx-scene-fallback");
    sceneContainer.setAttribute(
      "data-3d-status",
      "unsupported"
    );
  }

  /* CLEANUP */

  window.addEventListener("pagehide", function () {
    cancelAnimationFrame(animationFrame);
    window.removeEventListener("resize", resizeScene);

    renderer.dispose();

    if (mansionModel) {
      mansionModel.traverse(function (object) {
        if (object.geometry) object.geometry.dispose();

        if (object.material) {
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];

          materials.forEach(function (material) {
            material.dispose();
          });
        }
      });
    }
  });
}
