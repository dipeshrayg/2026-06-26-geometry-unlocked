document.addEventListener('DOMContentLoaded', () => {
  // Setup scene, camera, and renderer
  const canvas = document.getElementById('webgl-canvas');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, canvas.width / canvas.height, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
  renderer.setSize(canvas.width, canvas.height);
  renderer.shadowMap.enabled = true;
  renderer.setClearColor(0x111111);

  // Lighting setup
  const ambientLight = new THREE.AmbientLight(0x404040, 1.5); // Soft white light
  scene.add(ambientLight);
  const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
  directionalLight.position.set(5, 10, 7.5);
  directionalLight.castShadow = true;
  scene.add(directionalLight);

  // Geometry definitions
  const geometries = {
    cube: new THREE.BoxGeometry(1, 1, 1),
    sphere: new THREE.SphereGeometry(0.75, 32, 32),
    cone: new THREE.ConeGeometry(0.75, 1.5, 32),
    torus: new THREE.TorusGeometry(0.75, 0.3, 16, 100)
  };

  // Material
  const material = new THREE.MeshStandardMaterial({ color: 0x00ffff, metalness: 0.7, roughness: 0.3 });

  // Default mesh
  let currentMesh = new THREE.Mesh(geometries.cube, material);
  currentMesh.castShadow = true;
  scene.add(currentMesh);

  // Camera position
  camera.position.z = 5;

  // State
  const state = {
    rotation: 0,
    scale: 1,
    shape: 'cube'
  };

  // UI elements
  const shapeSelector = document.getElementById('shape-selector');
  const rotationSlider = document.getElementById('rotation-slider');
  const rotationValue = document.getElementById('rotation-value');
  const scaleSlider = document.getElementById('scale-slider');
  const scaleValue = document.getElementById('scale-value');

  // Function to update geometry
  function updateGeometry(shape) {
    // Remove current mesh and replace with new geometry
    scene.remove(currentMesh);
    if (currentMesh.geometry) {
      currentMesh.geometry.dispose();
    }
    currentMesh = new THREE.Mesh(geometries[shape], material);
    currentMesh.castShadow = true;
    currentMesh.rotation.y = THREE.MathUtils.degToRad(state.rotation);
    currentMesh.scale.set(state.scale, state.scale, state.scale);
    scene.add(currentMesh);
  }

  // Function to animate the scene
  function animate() {
    requestAnimationFrame(animate);

    // Apply rotation and scale state
    currentMesh.rotation.y = THREE.MathUtils.degToRad(state.rotation);
    currentMesh.scale.set(state.scale, state.scale, state.scale);

    renderer.render(scene, camera);
  }

  // Event listeners
  shapeSelector.addEventListener('change', (e) => {
    state.shape = e.target.value;
    updateGeometry(state.shape); // Update geometry when shape is changed
  });

  rotationSlider.addEventListener('input', (e) => {
    state.rotation = +e.target.value;
    rotationValue.textContent = `${state.rotation}°`;
  });

  scaleSlider.addEventListener('input', (e) => {
    state.scale = +e.target.value;
    scaleValue.textContent = state.scale.toFixed(1);
  });

  // Start animation loop
  animate();
});