/**
 * HEARTS, ROSES & TULIPS FLOATING PARTICLES ENGINE
 */

class ParticleEngine {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.numParticles = 45;

        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.init();
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        this.particles = [];
        for (let i = 0; i < this.numParticles; i++) {
            this.particles.push(this.createParticle());
        }
    }

    createParticle() {
        const types = ['heart', 'rose', 'tulip', 'sparkle'];
        const type = types[Math.floor(Math.random() * types.length)];

        return {
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height,
            size: Math.random() * 8 + 6,
            speedY: Math.random() * 0.7 + 0.3,
            speedX: (Math.random() - 0.5) * 0.4,
            rotation: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.03,
            opacity: Math.random() * 0.65 + 0.35,
            pulse: Math.random() * 0.02,
            type: type,
            color: type === 'rose' ? '#f43f5e' : (type === 'tulip' ? '#fb7185' : '#fda4af')
        };
    }

    drawHeart(x, y, size, opacity) {
        this.ctx.save();
        this.ctx.globalAlpha = opacity;
        this.ctx.fillStyle = '#fb7185';
        this.ctx.beginPath();
        const topCurveHeight = size * 0.3;
        this.ctx.moveTo(x, y + topCurveHeight);
        this.ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + topCurveHeight);
        this.ctx.bezierCurveTo(x - size / 2, y + (size + topCurveHeight) / 2, x, y + (size + topCurveHeight) / 1.4, x, y + size * 1.3);
        this.ctx.bezierCurveTo(x, y + (size + topCurveHeight) / 1.4, x + size / 2, y + (size + topCurveHeight) / 2, x + size / 2, y + topCurveHeight);
        this.ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.restore();
    }

    drawRose(x, y, size, opacity, rotation) {
        this.ctx.save();
        this.ctx.translate(x, y);
        this.ctx.rotate(rotation);
        this.ctx.globalAlpha = opacity;
        this.ctx.font = `${size * 1.8}px sans-serif`;
        this.ctx.fillText('🌹', -size / 2, size / 2);
        this.ctx.restore();
    }

    drawTulip(x, y, size, opacity, rotation) {
        this.ctx.save();
        this.ctx.translate(x, y);
        this.ctx.rotate(rotation);
        this.ctx.globalAlpha = opacity;
        this.ctx.font = `${size * 1.8}px sans-serif`;
        this.ctx.fillText('🌷', -size / 2, size / 2);
        this.ctx.restore();
    }

    drawSparkle(x, y, size, opacity) {
        this.ctx.save();
        this.ctx.globalAlpha = opacity;
        this.ctx.fillStyle = '#fbcfe8';
        this.ctx.shadowBlur = 10;
        this.ctx.shadowColor = '#f43f5e';
        this.ctx.beginPath();
        this.ctx.arc(x, y, size * 0.25, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.restore();
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach((p) => {
            p.y -= p.speedY;
            p.x += p.speedX;
            p.rotation += p.rotSpeed;

            p.opacity += p.pulse;
            if (p.opacity > 0.85 || p.opacity < 0.25) {
                p.pulse = -p.pulse;
            }

            if (p.y < -30 || p.x < -30 || p.x > this.canvas.width + 30) {
                Object.assign(p, this.createParticle());
                p.y = this.canvas.height + 20;
            }

            if (p.type === 'heart') {
                this.drawHeart(p.x, p.y, p.size, p.opacity);
            } else if (p.type === 'rose') {
                this.drawRose(p.x, p.y, p.size, p.opacity, p.rotation);
            } else if (p.type === 'tulip') {
                this.drawTulip(p.x, p.y, p.size, p.opacity, p.rotation);
            } else {
                this.drawSparkle(p.x, p.y, p.size, p.opacity);
            }
        });

        requestAnimationFrame(() => this.animate());
    }
}
