import './style.css';
import * as THREE from 'three';

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#bg'),
    antialias: true,
});
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);

// Cube
const cubeGeo = new THREE.BoxGeometry(3, 3, 3);
const cubeTex = new THREE.TextureLoader().load('/image.png');
const cubeMat = new THREE.MeshBasicMaterial({ map: cubeTex });
const cube = new THREE.Mesh(cubeGeo, cubeMat);
scene.add(cube);

// Donut
const donutGeo = new THREE.TorusGeometry(10, 3, 16, 100);
const donutTex = new THREE.TextureLoader().load('/image2.jpeg');
const donutMat = new THREE.MeshBasicMaterial({ map: donutTex });
const donut = new THREE.Mesh(donutGeo, donutMat);
scene.add(donut);

// Stars
function addStar() {
    const geo = new THREE.SphereGeometry(0.25, 24, 24);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const star = new THREE.Mesh(geo, mat);

    const [x, y, z] = Array(3)
        .fill()
        .map(() => THREE.MathUtils.randFloatSpread(200));

    star.position.set(x, y, z);
    scene.add(star);
}

Array(200).fill().forEach(addStar);

// Camera position
camera.position.z = 15;

// Scroll animation
function moveCamera() {
    const t = document.body.getBoundingClientRect().top;

    cube.rotation.y += 0.1;
    cube.rotation.z += 0.1;

    camera.position.z = 15 + t * -0.01;
}
document.body.onscroll = moveCamera;

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    donut.rotation.x += 0.05;
    donut.rotation.y += 0.05;

    renderer.render(scene, camera);
}

animate();

// Resize handling
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
