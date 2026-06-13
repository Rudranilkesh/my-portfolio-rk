/**
 * Three.js 3D Name Animation with GSAP Integration
 * Creates an interactive 3D animation with hover effects
 */

let scene, camera, renderer, meshes = [];
let mouseX = 0, mouseY = 0;
let targetRotationX = 0, targetRotationY = 0;

// Initialize Three.js Scene
function initThreeJS() {
  const container = document.getElementById('canvas-container');
  
  if (!container) {
    console.error('Canvas container not found');
    return;
  }

  // Scene setup
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xfffdf5);
  
  // Update background when theme changes
  const updateSceneBackground = () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    scene.background.setHex(isDark ? 0x0a0a0a : 0xffffff);
    
    // Update lighting for theme
    if (window.sceneLights) {
      window.sceneLights.ambientLight.intensity = isDark ? 0.7 : 0.8;
      window.sceneLights.directionalLight.intensity = isDark ? 0.9 : 1.0;
      window.sceneLights.accentLight.intensity = isDark ? 0.6 : 0.8;
    }
    
    // Update mesh materials
    meshes.forEach(mesh => {
      if (mesh.userData.material) {
        mesh.userData.material.metalness = isDark ? 0.4 : 0.6;
        mesh.userData.material.roughness = isDark ? 0.3 : 0.2;
        mesh.userData.material.emissiveIntensity = isDark ? 0.3 : 0.5;
      }
    });
  };
  
  // Watch for theme changes
  const observer = new MutationObserver(updateSceneBackground);
  observer.observe(document.documentElement, { attributes: true });

  // Camera setup
  const width = container.clientWidth;
  const height = container.clientHeight;
  camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
  camera.position.z = 150;

  // Renderer setup
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.shadowMap.enabled = true;
  container.appendChild(renderer.domElement);

  // Lighting setup
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.9);
  directionalLight.position.set(100, 100, 100);
  directionalLight.castShadow = true;
  scene.add(directionalLight);

  // Accent light for 3D effect
  const accentLight = new THREE.PointLight(0xff00ee, 0.6);
  accentLight.position.set(-100, 50, 100);
  scene.add(accentLight);

  // Store lights for theme switching
  window.sceneLights = { ambientLight, directionalLight, accentLight };

  // Create geometric 3D objects instead of text
  createGeometricMeshes();

  // Mouse tracking
  document.addEventListener('mousemove', onMouseMove);
  window.addEventListener('resize', onWindowResize);

  // Start animation loop
  animate();
}

// Create geometric 3D objects
function createGeometricMeshes() {
  // Detect theme
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  
  // Create multiple rotating boxes to form a visual pattern
  const colors = [0x0000ee, 0xffd93d, 0xff00ee, 0x06b6d4, 0xf97316];
  const positions = [
    { x: -60, y: 0, z: 0 },
    { x: -30, y: 0, z: 0 },
    { x: 0, y: 0, z: 0 },
    { x: 30, y: 0, z: 0 },
    { x: 60, y: 0, z: 0 }
  ];

  positions.forEach((pos, index) => {
    const geometry = new THREE.BoxGeometry(25, 25, 25);
    
    // Adjust material properties based on theme
    const material = new THREE.MeshStandardMaterial({
      color: colors[index],
      metalness: isDark ? 0.4 : 0.6,  // Higher metalness in light mode for better visibility
      roughness: isDark ? 0.3 : 0.2,  // Lower roughness in light mode for more shine
      emissive: colors[index],
      emissiveIntensity: isDark ? 0.3 : 0.5,  // Higher emissive in light mode
      wireframe: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(pos.x, pos.y, pos.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    
    // Store rotation data
    mesh.userData.rotationSpeed = 0.002 + Math.random() * 0.003;
    mesh.userData.floatSpeed = 2 + index * 0.3;
    mesh.userData.originalY = pos.y;
    mesh.userData.material = material; // Store material for theme updates

    // Floating animation
    gsap.to(mesh.position, {
      y: pos.y + 30,
      duration: 3 + index * 0.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    meshes.push(mesh);
    scene.add(mesh);
  });
}


// Mouse move tracking
function onMouseMove(event) {
  mouseX = (event.clientX / window.innerWidth) * 2 - 1;
  mouseY = -(event.clientY / window.innerHeight) * 2 + 1;

  targetRotationY = mouseX * 0.5;
  targetRotationX = mouseY * 0.3;

  // Trigger GSAP animation on name text on hover
  const animatedName = document.getElementById('animated-name');
  const canvasContainer = document.getElementById('canvas-container');
  const rect = canvasContainer.getBoundingClientRect();
  
  if (event.clientX >= rect.left && event.clientX <= rect.right &&
      event.clientY >= rect.top && event.clientY <= rect.bottom) {
    gsap.to(animatedName, {
      scale: 1.05,
      duration: 0.3,
      ease: 'power2.out',
    });
  }
}

// Animation loop
function animate() {
  requestAnimationFrame(animate);

  if (meshes.length > 0) {
    meshes.forEach((mesh, index) => {
      // Smooth rotation based on mouse position with staggered effect
      mesh.rotation.x += (targetRotationX - mesh.rotation.x) * 0.08;
      mesh.rotation.y += (targetRotationY - mesh.rotation.y) * 0.08;

      // Continuous rotation
      mesh.rotation.z += mesh.userData.rotationSpeed * (index % 2 === 0 ? 1 : -1);
    });
  }

  renderer.render(scene, camera);
}

// Handle window resize
function onWindowResize() {
  const container = document.getElementById('canvas-container');
  const width = container.clientWidth;
  const height = container.clientHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initThreeJS);
} else {
  // Wait a tick to ensure container is ready
  setTimeout(initThreeJS, 100);
}
