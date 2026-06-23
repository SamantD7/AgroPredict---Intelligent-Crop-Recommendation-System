// src/components/BackgroundAnimation.jsx
import React, { useEffect, useRef } from 'react';
import './BackgroundAnimation.css';

export default function BackgroundAnimation({ theme }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse coordinates to apply a wind force
    const mouse = { x: -1000, y: -1000, vx: 0, vy: 0, lastX: 0, lastY: 0 };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.vx = mouse.x - mouse.lastX;
      mouse.vy = mouse.y - mouse.lastY;
      mouse.lastX = mouse.x;
      mouse.lastY = mouse.y;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
      mouse.vx = 0;
      mouse.vy = 0;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Particle Classes
    class Leaf {
      constructor() {
        this.reset();
        this.y = Math.random() * height; // initial distribution
      }

      reset() {
        this.x = Math.random() * width;
        this.y = height + Math.random() * 50;
        this.size = Math.random() * 12 + 6;
        this.speedY = -(Math.random() * 0.6 + 0.3);
        this.speedX = Math.random() * 0.4 - 0.2;
        this.angle = Math.random() * Math.PI * 2;
        this.rotationSpeed = Math.random() * 0.02 - 0.01;
        this.swaySpeed = Math.random() * 0.01 + 0.005;
        this.swayAmount = Math.random() * 20 + 10;
        this.swayOffset = Math.random() * 100;
        this.opacity = Math.random() * 0.4 + 0.2;
        // Random leaf green/autumn tones
        const greens = ['#10b981', '#34d399', '#059669', '#a3e635', '#eab308'];
        this.color = greens[Math.floor(Math.random() * greens.length)];
      }

      update() {
        this.y += this.speedY;
        this.angle += this.rotationSpeed;
        
        // Sway calculation
        const sway = Math.sin((this.y * this.swaySpeed) + this.swayOffset) * (this.swayAmount / 100);
        this.x += this.speedX + sway;

        // Interaction with mouse
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          const force = (150 - dist) / 150;
          this.x += (dx / dist) * force * 5 + mouse.vx * 0.2;
          this.y += (dy / dist) * force * 5 + mouse.vy * 0.2;
        }

        // Bound check
        if (this.y < -this.size || this.x < -this.size || this.x > width + this.size) {
          this.reset();
        }
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        
        // Draw organic leaf shape using Bezier curves
        ctx.beginPath();
        ctx.moveTo(0, -this.size);
        ctx.quadraticCurveTo(this.size * 0.6, -this.size * 0.5, 0, this.size);
        ctx.quadraticCurveTo(-this.size * 0.6, -this.size * 0.5, 0, -this.size);
        ctx.closePath();
        ctx.fill();

        // Draw central vein
        ctx.strokeStyle = theme === 'dark' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -this.size);
        ctx.lineTo(0, this.size);
        ctx.stroke();

        ctx.restore();
      }
    }

    class Seed {
      constructor() {
        this.reset();
        this.y = Math.random() * height;
      }

      reset() {
        this.x = Math.random() * width;
        this.y = height + Math.random() * 100;
        this.size = Math.random() * 3 + 1;
        this.speedY = -(Math.random() * 0.8 + 0.4);
        this.speedX = Math.random() * 0.3 - 0.15;
        this.opacity = Math.random() * 0.6 + 0.3;
        this.pulseSpeed = Math.random() * 0.05 + 0.02;
        this.pulseOffset = Math.random() * Math.PI;
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;

        // Interaction with mouse
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const force = (120 - dist) / 120;
          this.x += (dx / dist) * force * 4 + mouse.vx * 0.1;
          this.y += (dy / dist) * force * 4 + mouse.vy * 0.1;
        }

        if (this.y < -this.size || this.x < -this.size || this.x > width + this.size) {
          this.reset();
        }
      }

      draw() {
        const pulseOpacity = this.opacity * (0.6 + Math.sin(Date.now() * this.pulseSpeed + this.pulseOffset) * 0.4);
        ctx.save();
        ctx.globalAlpha = pulseOpacity;
        ctx.fillStyle = theme === 'dark' ? '#34d399' : '#10b981';
        
        if (theme === 'dark') {
          // Glow effect in dark mode
          ctx.shadowBlur = 8;
          ctx.shadowColor = '#34d399';
        }
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Instantiation
    const leafCount = Math.min(Math.floor(width / 35), 45);
    const seedCount = Math.min(Math.floor(width / 25), 60);
    const particles = [];

    for (let i = 0; i < leafCount; i++) {
      particles.push(new Leaf());
    }
    for (let i = 0; i < seedCount; i++) {
      particles.push(new Seed());
    }

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Decelerate mouse velocity slightly
      mouse.vx *= 0.95;
      mouse.vy *= 0.95;

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Cleanups
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return <canvas ref={canvasRef} className="background-canvas" />;
}
