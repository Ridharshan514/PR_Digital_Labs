// js/threejs-hero.js — Deep Space Starfield + Nebula Background
document.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById('hero-canvas');
    const heroSection = document.getElementById('hero');
    if (!canvas || !heroSection) return;

    const ctx = canvas.getContext('2d');
    const isMobile = window.innerWidth < 768;

    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    // ─── Mouse Parallax ──────────────────────────────────────────────────────
    let mouseX = W / 2;
    let mouseY = H / 2;
    let targetMouseX = W / 2;
    let targetMouseY = H / 2;

    window.addEventListener('mousemove', (e) => {
        targetMouseX = e.clientX;
        targetMouseY = e.clientY;
    });

    // ─── Stars ───────────────────────────────────────────────────────────────
    const STAR_COUNT = isMobile ? 280 : 600;
    const stars = [];

    function randomBetween(a, b) { return a + Math.random() * (b - a); }

    // Star colors: whites, blues, teals, purples
    const starPalette = ['#FFFFFF', '#C8E6FF', '#A0D4FF', '#B8B0FF', '#E0D0FF', '#80C8FF', '#00CFFF'];

    for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
            x: Math.random() * W,
            y: Math.random() * H,
            baseX: 0, baseY: 0,    // set after
            r: randomBetween(0.3, isMobile ? 1.4 : 2.0),
            opacity: randomBetween(0.3, 1.0),
            opacityDir: Math.random() > 0.5 ? 1 : -1,
            twinkleSpeed: randomBetween(0.003, 0.012),
            parallaxDepth: randomBetween(0.01, 0.06),   // deeper = more movement
            color: starPalette[Math.floor(Math.random() * starPalette.length)],
            glowSize: Math.random() > 0.85 ? randomBetween(3, 8) : 0,  // bright stars get glow
        });
    }

    // Store base positions
    stars.forEach(s => { s.baseX = s.x; s.baseY = s.y; });

    // ─── Nebula Blobs ────────────────────────────────────────────────────────
    const nebulaBlobs = [
        { x: W * 0.15, y: H * 0.25, rx: W * 0.38, ry: H * 0.38, color: '75, 0, 180',   opacity: 0.18, speed: 0.00018, phase: 0 },
        { x: W * 0.80, y: H * 0.20, rx: W * 0.32, ry: H * 0.32, color: '0, 80, 200',    opacity: 0.22, speed: 0.00025, phase: 1.2 },
        { x: W * 0.55, y: H * 0.75, rx: W * 0.40, ry: H * 0.35, color: '0, 160, 220',   opacity: 0.14, speed: 0.00020, phase: 2.4 },
        { x: W * 0.30, y: H * 0.80, rx: W * 0.28, ry: H * 0.28, color: '120, 0, 200',   opacity: 0.12, speed: 0.00015, phase: 3.6 },
        { x: W * 0.90, y: H * 0.70, rx: W * 0.22, ry: H * 0.30, color: '0, 207, 255',   opacity: 0.10, speed: 0.00030, phase: 0.8 },
    ];

    // ─── Shooting Stars ──────────────────────────────────────────────────────
    const shootingStars = [];
    let shootingTimer = 0;

    function spawnShootingStar() {
        shootingStars.push({
            x: randomBetween(W * 0.1, W * 0.9),
            y: randomBetween(0, H * 0.5),
            len: randomBetween(80, 200),
            speed: randomBetween(8, 18),
            angle: randomBetween(20, 50) * Math.PI / 180,
            opacity: 1,
            width: randomBetween(0.8, 2),
            life: 1.0,
            decay: randomBetween(0.012, 0.025),
        });
    }

    // ─── Draw Helpers ─────────────────────────────────────────────────────────
    function drawNebula(time) {
        nebulaBlobs.forEach(blob => {
            const pulse = 1 + Math.sin(time * blob.speed * 1000 + blob.phase) * 0.06;
            const bx = blob.x + Math.sin(time * blob.speed * 800 + blob.phase) * 30;
            const by = blob.y + Math.cos(time * blob.speed * 900 + blob.phase) * 20;

            const grad = ctx.createRadialGradient(bx, by, 0, bx, by, blob.rx * pulse);
            grad.addColorStop(0,   `rgba(${blob.color}, ${blob.opacity})`);
            grad.addColorStop(0.5, `rgba(${blob.color}, ${blob.opacity * 0.4})`);
            grad.addColorStop(1,   `rgba(${blob.color}, 0)`);

            ctx.save();
            ctx.scale(1, blob.ry / blob.rx);
            ctx.beginPath();
            ctx.arc(bx, by * (blob.rx / blob.ry), blob.rx * pulse, 0, Math.PI * 2);
            ctx.fillStyle = grad;
            ctx.fill();
            ctx.restore();
        });
    }

    function drawStars(time) {
        const dx = (mouseX - W / 2);
        const dy = (mouseY - H / 2);

        stars.forEach(s => {
            // Twinkle
            s.opacity += s.twinkleSpeed * s.opacityDir;
            if (s.opacity > 1.0) { s.opacity = 1.0; s.opacityDir = -1; }
            if (s.opacity < 0.2) { s.opacity = 0.2; s.opacityDir = 1; }

            // Parallax offset
            const px = s.baseX - dx * s.parallaxDepth;
            const py = s.baseY - dy * s.parallaxDepth;

            // Glow for bright stars
            if (s.glowSize > 0) {
                const glow = ctx.createRadialGradient(px, py, 0, px, py, s.glowSize * 2);
                glow.addColorStop(0,   `rgba(180, 210, 255, ${s.opacity * 0.5})`);
                glow.addColorStop(0.4, `rgba(100, 180, 255, ${s.opacity * 0.15})`);
                glow.addColorStop(1,   'rgba(0,0,0,0)');
                ctx.beginPath();
                ctx.arc(px, py, s.glowSize * 2, 0, Math.PI * 2);
                ctx.fillStyle = glow;
                ctx.fill();
            }

            // Star dot
            ctx.beginPath();
            ctx.arc(px, py, s.r, 0, Math.PI * 2);
            ctx.fillStyle = s.color;
            ctx.globalAlpha = s.opacity;
            ctx.fill();
            ctx.globalAlpha = 1;
        });
    }

    function drawShootingStars() {
        for (let i = shootingStars.length - 1; i >= 0; i--) {
            const s = shootingStars[i];
            s.life -= s.decay;
            if (s.life <= 0) { shootingStars.splice(i, 1); continue; }

            s.x += Math.cos(s.angle) * s.speed;
            s.y += Math.sin(s.angle) * s.speed;

            const tailX = s.x - Math.cos(s.angle) * s.len;
            const tailY = s.y - Math.sin(s.angle) * s.len;

            const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
            grad.addColorStop(0,   `rgba(255, 255, 255, 0)`);
            grad.addColorStop(0.6, `rgba(180, 220, 255, ${s.life * 0.5})`);
            grad.addColorStop(1,   `rgba(255, 255, 255, ${s.life})`);

            ctx.beginPath();
            ctx.moveTo(tailX, tailY);
            ctx.lineTo(s.x, s.y);
            ctx.strokeStyle = grad;
            ctx.lineWidth = s.width;
            ctx.stroke();

            // Head flash
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.width * 1.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255,255,255,${s.life * 0.9})`;
            ctx.fill();
        }
    }

    // Subtle vignette — darkens the edges to focus the center
    function drawVignette() {
        const grad = ctx.createRadialGradient(W/2, H/2, H * 0.25, W/2, H/2, H * 0.9);
        grad.addColorStop(0, 'rgba(0,0,0,0)');
        grad.addColorStop(1, 'rgba(0,0,8, 0.72)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);
    }

    // ─── Animation Loop ───────────────────────────────────────────────────────
    let animFrameId;
    let lastTime = 0;

    function animate(timestamp) {
        animFrameId = requestAnimationFrame(animate);
        const time = timestamp / 1000;
        const dt = time - lastTime;
        lastTime = time;

        // Smooth mouse
        mouseX += (targetMouseX - mouseX) * 0.05;
        mouseY += (targetMouseY - mouseY) * 0.05;

        // Clear with deep space base color
        ctx.fillStyle = '#03050F';
        ctx.fillRect(0, 0, W, H);

        // Layers: nebula → stars → shooting stars → vignette
        drawNebula(time);
        drawStars(time);

        // Shooting stars — spawn on timer
        shootingTimer += dt;
        if (shootingTimer > randomBetween(2.5, 5)) {
            spawnShootingStar();
            shootingTimer = 0;
        }
        drawShootingStars();
        drawVignette();
    }

    animate(0);

    // Visibility pause
    const observer = new IntersectionObserver((entries) => {
        if (!entries[0].isIntersecting) {
            cancelAnimationFrame(animFrameId);
        } else {
            animate(0);
        }
    }, { threshold: 0.1 });
    observer.observe(heroSection);

    // Resize
    window.addEventListener('resize', () => {
        W = window.innerWidth;
        H = window.innerHeight;
        canvas.width = W;
        canvas.height = H;
        mouseX = W / 2;
        mouseY = H / 2;
        targetMouseX = W / 2;
        targetMouseY = H / 2;
        // Re-scatter stars
        stars.forEach(s => {
            s.x = Math.random() * W;
            s.y = Math.random() * H;
            s.baseX = s.x;
            s.baseY = s.y;
        });
        // Update nebula positions
        nebulaBlobs[0].x = W * 0.15; nebulaBlobs[0].y = H * 0.25; nebulaBlobs[0].rx = W * 0.38; nebulaBlobs[0].ry = H * 0.38;
        nebulaBlobs[1].x = W * 0.80; nebulaBlobs[1].y = H * 0.20; nebulaBlobs[1].rx = W * 0.32; nebulaBlobs[1].ry = H * 0.32;
        nebulaBlobs[2].x = W * 0.55; nebulaBlobs[2].y = H * 0.75; nebulaBlobs[2].rx = W * 0.40; nebulaBlobs[2].ry = H * 0.35;
        nebulaBlobs[3].x = W * 0.30; nebulaBlobs[3].y = H * 0.80; nebulaBlobs[3].rx = W * 0.28; nebulaBlobs[3].ry = H * 0.28;
        nebulaBlobs[4].x = W * 0.90; nebulaBlobs[4].y = H * 0.70; nebulaBlobs[4].rx = W * 0.22; nebulaBlobs[4].ry = H * 0.30;
    });

    // Remove old 3D hero live stats (not relevant anymore)
    const statsTicker = document.querySelector('.live-stats-ticker');
    if (statsTicker) statsTicker.style.display = 'none';

    const interactionHint = document.querySelector('.interaction-hint');
    if (interactionHint) interactionHint.style.display = 'none';

    const depthIndicator = document.querySelector('.scroll-depth-indicator');
    if (depthIndicator) depthIndicator.style.display = 'none';
});
