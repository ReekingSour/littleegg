"use client"
import React, { useEffect, useRef, useState } from "react";

// CLEAN MINIMAL VERSION (no external UI libs)
// This will run without extra installs

const SKY_W = 1200;
const SKY_H = 720;

export default function PaschalMoonSky() {
  const canvasRef = useRef(null);
  const [t, setT] = useState(0);

  useEffect(() => {
    let raf;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = SKY_W;
    canvas.height = SKY_H;

    const render = () => {
      setT((old) => (old + 0.002) % 1);
      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Background
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, SKY_W, SKY_H);

  // Stars
for (let i = 0; i < 200; i++) {
  const x = (i * 53) % SKY_W;
  const y = (i * 97) % SKY_H;
  ctx.fillStyle = "white";
  ctx.fillRect(x, y, 2, 2);
}

// Simple constellation (Virgo-like shape)
ctx.strokeStyle = "rgba(255,255,255,0.5)";
ctx.beginPath();
ctx.moveTo(600, 300);
ctx.lineTo(650, 350);
ctx.lineTo(700, 320);
ctx.lineTo(750, 400);
ctx.stroke();

// Highlight star (Spica)
ctx.beginPath();
ctx.arc(700, 320, 5, 0, Math.PI * 2);
ctx.fillStyle = "white";
ctx.fill();

    // Moon moving
    const moonX = 100 + t * 1000;
    const moonY = 300 + Math.sin(t * Math.PI * 2) * 50;

    ctx.beginPath();
    ctx.arc(moonX, moonY, 20, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();

    // Text overlay
    ctx.fillStyle = "white";
    ctx.font = "16px Arial";
    ctx.fillText("Paschal Full Moon — Live Sky Feed", 20, 30);

  }, [t]);

  return (
    <div style={{ background: "black", minHeight: "100vh", color: "white" }}>
      <h1 style={{ padding: "20px" }}>Providing a window into the night sky.</h1>
      <canvas ref={canvasRef} style={{ width: "100%" }} />
    </div>
  );
}
