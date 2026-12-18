import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext.js';

export default function AuroraCanvas() {
    const canvasRef = useRef(null);
    const { isDark } = useTheme();
    const isDarkRef = useRef(isDark);

    useEffect(() => {
        isDarkRef.current = isDark;
    }, [isDark]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let width, height, animationId;
        let particles = [];
        const mouse = { x: null, y: null, radius: 170 };

        const initParticles = () => {
            const count = Math.min(85, Math.max(35, Math.floor((width * height) / 19000)));
            particles = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.45,
                vy: (Math.random() - 0.5) * 0.45,
                r: Math.random() * 2 + 1.2,
                hue: Math.random() > 0.5 ? 0 : 1,
            }));
        };

        const resize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            initParticles();
        };

        const onMouseMove = (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };

        const onMouseLeave = () => {
            mouse.x = null;
            mouse.y = null;
        };

        const draw = () => {
            ctx.clearRect(0, 0, width, height);
            const dark = isDarkRef.current;
            const maxDist = 145;

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                if (mouse.x !== null && mouse.y !== null) {
                    const dx = mouse.x - p.x;
                    const dy = mouse.y - p.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < mouse.radius && dist > 1) {
                        p.x += (dx / dist) * 0.35;
                        p.y += (dy / dist) * 0.35;
                        const alpha = (1 - dist / mouse.radius) * (dark ? 0.38 : 0.28);
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.strokeStyle = dark ? `rgba(56, 189, 248, ${alpha})` : `rgba(37, 99, 235, ${alpha})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < maxDist) {
                        const alpha = (1 - dist / maxDist) * (dark ? 0.22 : 0.18);
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle =
                            p.hue === 0
                                ? dark ? `rgba(56, 189, 248, ${alpha})` : `rgba(2, 132, 199, ${alpha})`
                                : dark ? `rgba(129, 140, 248, ${alpha})` : `rgba(99, 102, 241, ${alpha})`;
                        ctx.lineWidth = 0.85;
                        ctx.stroke();
                    }
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle =
                    p.hue === 0
                        ? dark ? 'rgba(56, 189, 248, 0.78)' : 'rgba(2, 132, 199, 0.65)'
                        : dark ? 'rgba(129, 140, 248, 0.75)' : 'rgba(99, 102, 241, 0.62)';
                ctx.fill();
            }

            animationId = requestAnimationFrame(draw);
        };

        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseleave', onMouseLeave);
        resize();
        draw();

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseleave', onMouseLeave);
        };
    }, []);

    return (
        <>
            <div className="aurora-bg" aria-hidden="true" />
            <canvas ref={canvasRef} id="nodeCanvas" aria-hidden="true" />
        </>
    );
}