import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LastPage = () => {
  const [showText, setShowText] = useState(false);
  const text = "Happy Birthday Madam Ji! May your life be filled with love, joy, and endless blessings. Your kindness and wisdom inspire us all. Here's to many more years of happiness and cherished memories together.";
  const [displayedText, setDisplayedText] = useState('');
  const starCanvasRef = useRef(null);
  const petalsCanvasRef = useRef(null);
  const fireworksCanvasRef = useRef(null);

  // Star class for twinkling stars
  class Star {
    constructor(canvas) {
      this.canvas = canvas;
      this.reset();
    }

    reset() {
      this.x = Math.random() * this.canvas.width;
      this.y = Math.random() * this.canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.maxSize = this.size + Math.random() * 2;
      this.opacity = Math.random() * 0.5 + 0.3;
      this.glowFactor = Math.random() * 15 + 5;
      this.speed = Math.random() * 0.05 + 0.01;
      this.growing = Math.random() > 0.5;
      this.color = {
        r: 255,
        g: Math.floor(Math.random() * 100) + 155,
        b: Math.floor(Math.random() * 155) + 100
      };
    }

    update() {
      if (this.growing) {
        this.size += this.speed;
        if (this.size >= this.maxSize) {
          this.growing = false;
        }
      } else {
        this.size -= this.speed;
        if (this.size <= 0.5) {
          this.growing = true;
        }
      }

      if (Math.random() < 0.01) {
        this.color.g = Math.floor(Math.random() * 100) + 155;
        this.color.b = Math.floor(Math.random() * 155) + 100;
      }

      if (Math.random() < 0.001) {
        this.reset();
      }
    }

    draw(ctx) {
      const glow = ctx.createRadialGradient(
        this.x, this.y, 0,
        this.x, this.y, this.size * this.glowFactor
      );

      glow.addColorStop(0, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity})`);
      glow.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * this.glowFactor, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Petal class for falling rose petals
  class Petal {
    constructor(canvas) {
      this.canvas = canvas;
      this.reset();
    }

    reset() {
      this.x = Math.random() * this.canvas.width;
      this.y = -20;
      this.size = Math.random() * 15 + 8;
      this.speedY = Math.random() * 1 + 0.5;
      this.speedX = Math.random() * 2 - 1;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = Math.random() * 2 - 1;
      this.opacity = Math.random() * 0.5 + 0.5;
      this.color = {
        r: Math.floor(Math.random() * 55) + 200,
        g: Math.floor(Math.random() * 50),
        b: Math.floor(Math.random() * 80) + 50
      };
    }

    update() {
      this.y += this.speedY;
      this.x += Math.sin(this.y * 0.01) + this.speedX;
      this.rotation += this.rotationSpeed;

      if (this.y > this.canvas.height) {
        this.reset();
      }
    }

    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation * Math.PI / 180);

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(
        this.size / 2, -this.size / 4,
        this.size, -this.size / 2,
        0, -this.size
      );
      ctx.bezierCurveTo(
        -this.size, -this.size / 2,
        -this.size / 2, -this.size / 4,
        0, 0
      );

      const gradient = ctx.createLinearGradient(0, 0, 0, -this.size);
      gradient.addColorStop(0, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity})`);
      gradient.addColorStop(1, `rgba(${this.color.r - 30}, ${this.color.g}, ${this.color.b + 20}, ${this.opacity * 0.7})`);
      ctx.fillStyle = gradient;
      ctx.fill();

      ctx.restore();
    }
  }

  // Firework particle class
  class FireworkParticle {
    constructor(x, y, color) {
      this.x = x;
      this.y = y;
      this.color = color;
      this.radius = Math.random() * 3 + 1;
      this.velocity = {
        x: (Math.random() - 0.5) * 8,
        y: (Math.random() - 0.5) * 8
      };
      this.gravity = 0.04;
      this.friction = 0.97;
      this.opacity = 1;
      this.life = Math.random() * 60 + 80;
      this.remainingLife = this.life;
    }

    update() {
      this.velocity.y += this.gravity;
      this.velocity.x *= this.friction;
      this.velocity.y *= this.friction;

      this.x += this.velocity.x;
      this.y += this.velocity.y;

      this.remainingLife--;
      this.opacity = this.remainingLife / this.life;
    }

    draw(ctx) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity})`;
      ctx.fill();

      const glow = ctx.createRadialGradient(
        this.x, this.y, 0,
        this.x, this.y, this.radius * 4
      );

      glow.addColorStop(0, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity * 0.7})`);
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius * 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Heart-shaped firework
  class HeartFirework {
    constructor(canvas) {
      this.canvas = canvas;
      this.x = Math.random() * canvas.width;
      this.y = canvas.height;
      this.destination = {
        x: Math.random() * (canvas.width * 0.8) + canvas.width * 0.1,
        y: Math.random() * (canvas.height * 0.5) + canvas.height * 0.1
      };
      this.velocity = {
        x: (this.destination.x - this.x) / 100,
        y: (this.destination.y - this.y) / 100
      };
      this.particles = [];
      this.color = {
        r: Math.floor(Math.random() * 55) + 200,
        g: Math.floor(Math.random() * 50),
        b: Math.floor(Math.random() * 80) + 50
      };
      this.trail = [];
      this.exploded = false;
    }

    update() {
      if (!this.exploded) {
        this.x += this.velocity.x;
        this.y += this.velocity.y;

        this.trail.push({
          x: this.x,
          y: this.y,
          opacity: 1
        });

        for (let i = 0; i < this.trail.length; i++) {
          this.trail[i].opacity -= 0.025;
          if (this.trail[i].opacity <= 0) {
            this.trail.splice(i, 1);
            i--;
          }
        }

        const distance = Math.sqrt(
          Math.pow(this.x - this.destination.x, 2) +
          Math.pow(this.y - this.destination.y, 2)
        );

        if (distance < 10 || this.y <= this.destination.y) {
          this.explode();
        }
      } else {
        for (let i = 0; i < this.particles.length; i++) {
          this.particles[i].update();
          if (this.particles[i].remainingLife <= 0) {
            this.particles.splice(i, 1);
            i--;
          }
        }
      }
    }

    explode() {
      this.exploded = true;

      const heartPoints = [];
      const totalPoints = 150;

      for (let i = 0; i < totalPoints; i++) {
        const angle = (i / totalPoints) * Math.PI * 2;
        const heartX = 16 * Math.pow(Math.sin(angle), 3);
        const heartY = -(13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle));

        heartPoints.push({
          x: heartX * 3,
          y: heartY * 3
        });
      }

      for (let i = 0; i < heartPoints.length; i++) {
        const particle = new FireworkParticle(this.x, this.y, this.color);
        particle.velocity.x = heartPoints[i].x * (Math.random() * 0.1 + 0.05);
        particle.velocity.y = heartPoints[i].y * (Math.random() * 0.1 + 0.05);
        this.particles.push(particle);
      }
    }

    draw(ctx) {
      if (!this.exploded) {
        for (let i = 0; i < this.trail.length; i++) {
          ctx.beginPath();
          ctx.arc(this.trail[i].x, this.trail[i].y, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.trail[i].opacity})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgb(${this.color.r}, ${this.color.g}, ${this.color.b})`;
        ctx.fill();
      } else {
        for (let i = 0; i < this.particles.length; i++) {
          this.particles[i].draw(ctx);
        }
      }
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowText(true);
    }, 2000); // 2 second delay
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (showText) {
      let i = 0;
      const typingInterval = setInterval(() => {
        if (i < text.length) {
          const nextChar = text[i];
          if (nextChar !== undefined) {
            setDisplayedText((prev) => prev + nextChar);
          }
          i++;
        } else {
          clearInterval(typingInterval);
        }
      }, 100);

      return () => clearInterval(typingInterval);
    }
  }, [showText, text]);


  useEffect(() => {
    const starCanvas = starCanvasRef.current;
    const petalsCanvas = petalsCanvasRef.current;
    const fireworksCanvas = fireworksCanvasRef.current;

    if (!starCanvas || !petalsCanvas || !fireworksCanvas) return;

    const starCtx = starCanvas.getContext('2d');
    const petalsCtx = petalsCanvas.getContext('2d');
    const fireworksCtx = fireworksCanvas.getContext('2d');

    const resizeCanvas = () => {
      starCanvas.width = window.innerWidth;
      starCanvas.height = window.innerHeight;
      petalsCanvas.width = window.innerWidth;
      petalsCanvas.height = window.innerHeight;
      fireworksCanvas.width = window.innerWidth;
      fireworksCanvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Create stars
    const stars = [];
    for (let i = 0; i < 200; i++) {
      stars.push(new Star(starCanvas));
    }

    // Create petals
    const petals = [];
    for (let i = 0; i < 50; i++) {
      petals.push(new Petal(petalsCanvas));
    }

    // Create fireworks
    const heartFireworks = [];

    const createHeartFirework = () => {
      if (Math.random() < 0.02) {
        heartFireworks.push(new HeartFirework(fireworksCanvas));
      }
    };

    const animate = () => {
      // Clear canvases
      starCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
      petalsCtx.clearRect(0, 0, petalsCanvas.width, petalsCanvas.height);
      fireworksCtx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

      // Update and draw stars
      stars.forEach(star => {
        star.update();
        star.draw(starCtx);
      });

      // Update and draw petals
      petals.forEach(petal => {
        petal.update();
        petal.draw(petalsCtx);
      });

      // Create and update fireworks
      createHeartFirework();
      for (let i = 0; i < heartFireworks.length; i++) {
        heartFireworks[i].update();
        heartFireworks[i].draw(fireworksCtx);

        if (heartFireworks[i].exploded && heartFireworks[i].particles.length === 0) {
          heartFireworks.splice(i, 1);
          i--;
        }
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #000000ff 0%, #000000ff 50%, #000000ff 100%)'
      }}
    >
      {/* Canvas layers */}
      <canvas
        ref={starCanvasRef}
        className="fixed top-0 left-0 w-full h-full pointer-events-none"
        style={{ zIndex: 1 }}
      />
      <canvas
        ref={petalsCanvasRef}
        className="fixed top-0 left-0 w-full h-full pointer-events-none"
        style={{ zIndex: 2 }}
      />
      <canvas
        ref={fireworksCanvasRef}
        className="fixed top-0 left-0 w-full h-full pointer-events-none"
        style={{ zIndex: 3 }}
      />

      {/* Background gradients */}
      <div className="fixed inset-0 z-0 blur-[120px] opacity-20" style={{
        backgroundImage: "radial-gradient(circle at 20% 25%, rgba(255, 99, 165, 0.6), transparent 40%)",
      }} />

      <div className="fixed inset-0 z-0 blur-[120px] opacity-20" style={{
        backgroundImage: "radial-gradient(circle at 80% 80%, rgba(99, 102, 241, 0.6), transparent 40%)",
      }} />

      <div className="fixed inset-0 z-0 blur-[160px] opacity-10" style={{
        backgroundImage: "radial-gradient(circle at 50% 50%, rgba(228, 193, 255, 0.4), transparent 40%)",
      }} />

      <AnimatePresence>
        {showText && (
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="italic text-white text-4xl md:text-6xl lg:text-8xl font-bold text-center z-10 relative px-4"

            style={{
              fontFamily: 'Dancing Script, cursive',
              textShadow: '0 0 10px rgba(255, 255, 255, 0.5)',
              fontWeight: 700
            }}
          >
            {displayedText}
          </motion.h1>
        )}
      </AnimatePresence>
    </motion.div>
  );
};



export default LastPage;

