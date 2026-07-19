/**
 * THREE.JS 3D SCENE - HEARTS & ROSES CELEBRATION
 */

class ThreeDSceneManager {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.objects = [];
        this.initialized = false;
    }

    initBackground3D(canvasId) {
        const canvas = document.getElementById(canvasId);
        if (!canvas || typeof THREE === 'undefined') return;

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.z = 15;

        this.renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Soft Pastel Lights
        const ambientLight = new THREE.AmbientLight(0xfbcfe8, 0.9);
        this.scene.add(ambientLight);

        const pointLight = new THREE.PointLight(0xf43f5e, 2, 50);
        pointLight.position.set(5, 5, 5);
        this.scene.add(pointLight);

        // Create 3D Floating Hearts & Stars
        this.create3DHeartsAndStars();

        window.addEventListener('resize', () => this.onWindowResize());
        this.animate();
        this.initialized = true;
    }

    create3DHeartsAndStars() {
        // Heart Shape
        const heartShape = new THREE.Shape();
        heartShape.moveTo(0, 0);
        heartShape.bezierCurveTo(0, 0.5, 0.5, 1, 1, 1);
        heartShape.bezierCurveTo(1.5, 1, 2, 0.5, 2, 0);
        heartShape.bezierCurveTo(2, -0.5, 1, -1.2, 0, -2);
        heartShape.bezierCurveTo(-1, -1.2, -2, -0.5, -2, 0);
        heartShape.bezierCurveTo(-2, 0.5, -1.5, 1, -1, 1);
        heartShape.bezierCurveTo(-0.5, 1, 0, 0.5, 0, 0);

        const extrudeSettings = { depth: 0.3, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.1, bevelThickness: 0.1 };
        const heartGeo = new THREE.ExtrudeGeometry(heartShape, extrudeSettings);
        
        const pinkMat = new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.2, metalness: 0.1 });
        const roseGoldMat = new THREE.MeshStandardMaterial({ color: 0xfb7185, roughness: 0.3, metalness: 0.2 });

        for (let i = 0; i < 18; i++) {
            const mesh = new THREE.Mesh(heartGeo, i % 2 === 0 ? pinkMat : roseGoldMat);

            mesh.position.x = (Math.random() - 0.5) * 32;
            mesh.position.y = (Math.random() - 0.5) * 32;
            mesh.position.z = (Math.random() - 0.5) * 20;

            const scale = Math.random() * 0.22 + 0.12;
            mesh.scale.set(scale, scale, scale);

            mesh.rotation.x = Math.random() * Math.PI;
            mesh.rotation.y = Math.random() * Math.PI;

            mesh.userData = {
                rotSpeedX: (Math.random() - 0.5) * 0.02,
                rotSpeedY: (Math.random() - 0.5) * 0.02,
                floatSpeedY: Math.random() * 0.01 + 0.005
            };

            this.scene.add(mesh);
            this.objects.push(mesh);
        }
    }

    onWindowResize() {
        if (!this.camera || !this.renderer) return;
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        if (!this.renderer || !this.scene || !this.camera) return;

        this.objects.forEach(obj => {
            obj.rotation.x += obj.userData.rotSpeedX;
            obj.rotation.y += obj.userData.rotSpeedY;
            obj.position.y += obj.userData.floatSpeedY;

            if (obj.position.y > 15) {
                obj.position.y = -15;
            }
        });

        this.renderer.render(this.scene, this.camera);
        requestAnimationFrame(() => this.animate());
    }

    trigger3DBirthdayEntrance(onComplete) {
        const modal = document.createElement('div');
        modal.id = 'modal-3d-entrance';
        modal.className = 'modal-overlay';
        modal.style.zIndex = '2000';

        modal.innerHTML = `
            <div style="text-align: center; color: #fff; max-width: 500px; padding: 2.5rem; background: rgba(15,23,42,0.95); border: 2px solid var(--rose-gold); border-radius: 30px; backdrop-filter: blur(25px); box-shadow: 0 0 50px rgba(244,63,94,0.4); animation: fadeIn 0.8s ease;">
                <div style="font-size: 4rem; margin-bottom: 1rem;" class="heartbeat">👑🌹✨</div>
                <h1 style="font-family: var(--font-serif); font-size: 2.3rem; color: var(--rose-gold); margin-bottom: 0.5rem;">HAPPY BIRTHDAY DAKSHITA! 🎉</h1>
                <p style="font-size: 1.05rem; color: var(--pink-soft); margin-bottom: 1.5rem; line-height: 1.6;">
                    Wishing you the happiest birthday filled with endless smiles, flowers, and all my love! ❤️
                </p>
                <button id="btn-enter-world" class="btn-primary" style="font-size: 1.15rem; padding: 1rem 2rem; border-radius: 20px;">
                    ✨ Enter My Birthday World ✨
                </button>
            </div>
        `;

        document.body.appendChild(modal);

        document.getElementById('btn-enter-world').addEventListener('click', () => {
            audioManager.playFanfare();
            modal.style.opacity = '0';
            modal.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                modal.remove();
                if (onComplete) onComplete();
            }, 500);
        });
    }
}

const threeDManager = new ThreeDSceneManager();
