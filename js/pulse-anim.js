(function() {
  var container = document.getElementById('pulseContainer');
  if (!container) return;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(50, container.offsetWidth / container.offsetHeight, 0.1, 100);
  camera.position.set(0, 0, 12);

  var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(container.offsetWidth, container.offsetHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  var textureLoader = new THREE.TextureLoader();
  var matcapTexture = textureLoader.load('img/matcap.jpeg');

  var geometry = new THREE.CylinderGeometry(1, 1, 0.2, 64);
  var material = new THREE.MeshMatcapMaterial({ matcap: matcapTexture });

  var group = new THREE.Group();
  group.rotation.z = Math.PI / 4;

  var innerGroup = new THREE.Group();
  innerGroup.rotation.z = Math.PI / 2;
  group.add(innerGroup);

  var meshes = [];
  for (var i = 0; i < 10; i++) {
    var mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(0, 0.5 * i, 2);
    innerGroup.add(mesh);
    meshes.push(mesh);
  }

  var bb = new THREE.Box3().setFromObject(group);
  var center = bb.getCenter(new THREE.Vector3());
  group.position.sub(center);

  scene.add(group);

  meshes.forEach(function(mesh, index) {
    gsap.to(mesh.scale, {
      x: 0.3,
      z: 0.3,
      delay: 0.25 * index,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      duration: 1
    });
  });

  function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', function() {
    var w = container.offsetWidth;
    var h = container.offsetHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
})();
