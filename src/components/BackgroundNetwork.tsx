"use client";

import { useEffect, useRef } from "react";

const codeLines = [
  "const data = analyze(dataset);",
  "SELECT * FROM analytics;",
  "model.fit(X_train, y_train);",
  "df.groupby('sector').mean();",
  "prediction = model.predict(X);",
  "accuracy_score(y_test, prediction);",
  "import pandas as pd",
  "import numpy as np",
  "POWER_BI_ANALYTICS",
  "MACHINE_LEARNING",
  "DATA_PIPELINE",
  "AI_SYSTEM_READY",
];

const labels = [
  "PYTHON",
  "SQL",
  "AI",
  "ML",
  "DATA",
  "POWER BI",
  "PANDAS",
  "NUMPY",
  "STREAMLIT",
];

export default function BackgroundNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    let animationFrame = 0;

    const mouse = {
      x: -1000,
      y: -1000,
    };

    // -----------------------------
    // Resize
    // -----------------------------

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // -----------------------------
    // Mouse
    // -----------------------------

    const mouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };

    const mouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    // -----------------------------
    // Nodes
    // -----------------------------

    const nodes = Array.from({ length: 75 }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      radius: Math.random() * 2.2 + 1.5,
      label:
        index % 9 === 0
          ? labels[Math.floor(Math.random() * labels.length)]
          : "",
    }));

    // -----------------------------
    // Floating code
    // -----------------------------

    const floatingCode = Array.from({ length: 16 }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      speed: 0.12 + Math.random() * 0.22,
      opacity: 0.04 + Math.random() * 0.06,
      text: codeLines[index % codeLines.length],
    }));

    // -----------------------------
    // Data particles
    // -----------------------------

    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      size: Math.random() * 1.5 + 0.5,
    }));

    // -----------------------------
    // Draw
    // -----------------------------

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // --------------------------------
      // Background glow
      // --------------------------------

      const gradient = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        0,
        width * 0.5,
        height * 0.45,
        Math.max(width, height) * 0.65
      );

      gradient.addColorStop(0, "rgba(34, 211, 238, 0.055)");
      gradient.addColorStop(0.45, "rgba(34, 211, 238, 0.018)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // --------------------------------
      // Grid
      // --------------------------------

      const gridSize = 70;

      ctx.lineWidth = 0.5;
      ctx.strokeStyle = "rgba(34, 211, 238, 0.045)";

      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // --------------------------------
      // Floating code
      // --------------------------------

      ctx.font = "13px monospace";

      floatingCode.forEach((item) => {
        ctx.fillStyle = `rgba(34, 211, 238, ${item.opacity})`;

        ctx.fillText(item.text, item.x, item.y);

        item.y -= item.speed;

        if (item.y < -30) {
          item.y = height + 30;
          item.x = Math.random() * width;
        }
      });

      // --------------------------------
      // Node connections
      // --------------------------------

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];

          const dx = a.x - b.x;
          const dy = a.y - b.y;

          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 180) {
            const opacity = (1 - distance / 180) * 0.18;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);

            ctx.strokeStyle = `rgba(34, 211, 238, ${opacity})`;
            ctx.lineWidth = 0.7;

            ctx.stroke();
          }
        }
      }

      // --------------------------------
      // Mouse network
      // --------------------------------

      nodes.forEach((node) => {
        const dx = node.x - mouse.x;
        const dy = node.y - mouse.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 220) {
          const opacity = (1 - distance / 220) * 0.35;

          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(mouse.x, mouse.y);

          ctx.strokeStyle = `rgba(34, 211, 238, ${opacity})`;
          ctx.lineWidth = 1;

          ctx.stroke();
        }
      });

      // --------------------------------
      // Nodes
      // --------------------------------

      nodes.forEach((node) => {
        const dx = node.x - mouse.x;
        const dy = node.y - mouse.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        const active = distance < 160;

        // Glow
        if (active) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, 9, 0, Math.PI * 2);

          ctx.fillStyle = "rgba(34, 211, 238, 0.08)";
          ctx.fill();
        }

        // Node
        ctx.beginPath();
        ctx.arc(
          node.x,
          node.y,
          active ? node.radius + 1 : node.radius,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = active
          ? "rgba(103, 232, 249, 0.95)"
          : "rgba(34, 211, 238, 0.55)";

        ctx.fill();

        // Label
        if (node.label) {
          ctx.font = "9px monospace";
          ctx.fillStyle = "rgba(100, 116, 139, 0.55)";

          ctx.fillText(node.label, node.x + 12, node.y - 10);
        }
      });

      // --------------------------------
      // Moving particles
      // --------------------------------

      particles.forEach((particle) => {
        ctx.beginPath();

        ctx.arc(
          particle.x,
          particle.y,
          particle.size,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = "rgba(34, 211, 238, 0.5)";

        ctx.fill();

        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0) particle.x = width;
        if (particle.x > width) particle.x = 0;

        if (particle.y < 0) particle.y = height;
        if (particle.y > height) particle.y = 0;
      });

      // --------------------------------
      // Moving data packets
      // --------------------------------

      const time = Date.now() * 0.00035;

      for (let i = 0; i < nodes.length; i += 4) {
        const a = nodes[i];
        const b = nodes[(i + 1) % nodes.length];

        const progress = (time + i * 0.17) % 1;

        const x = a.x + (b.x - a.x) * progress;
        const y = a.y + (b.y - a.y) * progress;

        ctx.beginPath();

        ctx.arc(x, y, 1.7, 0, Math.PI * 2);

        ctx.fillStyle = "rgba(103, 232, 249, 0.85)";

        ctx.fill();
      }

      // --------------------------------
      // Move nodes
      // --------------------------------

      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) {
          node.vx *= -1;
        }

        if (node.y < 0 || node.y > height) {
          node.vy *= -1;
        }
      });

      animationFrame = requestAnimationFrame(draw);
    };

    // Start
    resize();
    draw();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", mouseMove);
    window.addEventListener("mouseleave", mouseLeave);

    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", mouseMove);
      window.removeEventListener("mouseleave", mouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
    />
  );
}
