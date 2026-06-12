"use client";

import { useEffect, useRef, useState } from "react";

// ─── Inline styles (no Tailwind required) ────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #090909;
    --surface: #111111;
    --surface2: #181818;
    --border: #222222;
    --amber: #F59E0B;
    --amber-light: #FCD34D;
    --amber-dim: rgba(245,158,11,0.12);
    --amber-glow: rgba(245,158,11,0.35);
    --text: #F5F0E8;
    --muted: #6B6560;
    --subtle: #2A2A2A;
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--bg);
    color: var(--text);
    overflow-x: hidden;
    cursor: default;
  }

  /* ── Scrollbar ─────────────────────────────────────────── */
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--amber); border-radius: 9px; }

  /* ── Noise overlay ─────────────────────────────────────── */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    opacity: 0.025;
    pointer-events: none;
    z-index: 0;
  }

  /* ── Typography ────────────────────────────────────────── */
  h1, h2, h3, h4 { font-family: 'Syne', sans-serif; }

  .section-label {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.7rem;
    font-weight: 500;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: var(--amber);
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    gap: 0.6rem;
  }
  .section-label::before {
    content: '';
    display: block;
    width: 28px; height: 1px;
    background: var(--amber);
  }

  /* ── Layout ────────────────────────────────────────────── */
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
  }

  section { position: relative; z-index: 1; }

  /* ── Animations ────────────────────────────────────────── */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(40px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.6; transform: scale(0.94); }
  }
  @keyframes ticker {
    0%   { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  @keyframes chartRise {
    from { stroke-dashoffset: 800; }
    to   { stroke-dashoffset: 0; }
  }
  @keyframes glow {
    0%, 100% { box-shadow: 0 0 24px var(--amber-glow); }
    50%       { box-shadow: 0 0 48px var(--amber-glow), 0 0 80px rgba(245,158,11,0.15); }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(-1deg); }
    50%       { transform: translateY(-12px) rotate(1deg); }
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  @keyframes marqueeScroll {
    0%   { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }

  .reveal {
    opacity: 0;
    transform: translateY(32px);
    transition: opacity 0.7s cubic-bezier(.22,1,.36,1), transform 0.7s cubic-bezier(.22,1,.36,1);
  }
  .reveal.visible {
    opacity: 1;
    transform: translateY(0);
  }

  /* ── NAV ───────────────────────────────────────────────── */
  nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    padding: 1.2rem 0;
    transition: background 0.4s, border-color 0.4s, backdrop-filter 0.4s;
  }
  nav.scrolled {
    background: rgba(9,9,9,0.85);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border);
  }
  .nav-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
  }
  .logo {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 1.3rem;
    color: var(--text);
    display: flex;
    align-items: center;
    gap: 0.5rem;
    text-decoration: none;
  }
  .logo-dot { color: var(--amber); }
  .nav-links {
    display: flex;
    gap: 2.5rem;
    list-style: none;
  }
  .nav-links a {
    color: var(--muted);
    text-decoration: none;
    font-size: 0.88rem;
    font-weight: 500;
    transition: color 0.2s;
    letter-spacing: 0.01em;
  }
  .nav-links a:hover { color: var(--text); }
  .nav-cta {
    background: var(--amber);
    color: #000;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 0.82rem;
    letter-spacing: 0.04em;
    padding: 0.6rem 1.4rem;
    border: none;
    cursor: pointer;
    text-transform: uppercase;
    text-decoration: none;
    transition: background 0.2s, transform 0.15s;
    clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
  }
  .nav-cta:hover { background: var(--amber-light); transform: translateY(-1px); }

  /* ── HERO ───────────────────────────────────────────────── */
  .hero {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 8rem 0 5rem;
    overflow: hidden;
  }
  .hero-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
  }
  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: var(--amber-dim);
    border: 1px solid rgba(245,158,11,0.3);
    padding: 0.35rem 0.9rem;
    font-size: 0.75rem;
    font-weight: 500;
    color: var(--amber-light);
    letter-spacing: 0.06em;
    text-transform: uppercase;
    margin-bottom: 1.5rem;
    width: fit-content;
    animation: fadeIn 1s 0.2s both;
  }
  .hero-badge-dot {
    width: 6px; height: 6px;
    background: var(--amber);
    border-radius: 50%;
    animation: pulse 2s infinite;
  }
  .hero-title {
    font-size: clamp(2.8rem, 5vw, 4.2rem);
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -0.03em;
    animation: fadeUp 0.9s 0.3s both;
  }
  .hero-title .accent {
    color: var(--amber);
    display: block;
  }
  .hero-sub {
    margin-top: 1.5rem;
    font-size: 1.05rem;
    color: var(--muted);
    line-height: 1.7;
    max-width: 440px;
    font-weight: 300;
    animation: fadeUp 0.9s 0.45s both;
  }
  .hero-actions {
    display: flex;
    gap: 1rem;
    margin-top: 2.5rem;
    align-items: center;
    animation: fadeUp 0.9s 0.6s both;
  }
  .btn-primary {
    background: var(--amber);
    color: #000;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 0.88rem;
    letter-spacing: 0.04em;
    padding: 0.85rem 2rem;
    border: none;
    cursor: pointer;
    text-transform: uppercase;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    transition: all 0.2s;
    clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
    animation: glow 3s ease-in-out infinite;
  }
  .btn-primary:hover { background: var(--amber-light); transform: translateY(-2px); }
  .btn-outline {
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.88rem;
    font-weight: 500;
    background: transparent;
    border: 1px solid var(--border);
    padding: 0.85rem 1.8rem;
    cursor: pointer;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    transition: all 0.2s;
  }
  .btn-outline:hover { border-color: var(--amber); color: var(--amber); }
  .hero-stats {
    display: flex;
    gap: 2.5rem;
    margin-top: 3.5rem;
    padding-top: 2.5rem;
    border-top: 1px solid var(--border);
    animation: fadeUp 0.9s 0.75s both;
  }
  .stat-val {
    font-family: 'Syne', sans-serif;
    font-size: 1.8rem;
    font-weight: 800;
    color: var(--amber);
  }
  .stat-lbl {
    font-size: 0.78rem;
    color: var(--muted);
    margin-top: 0.15rem;
    letter-spacing: 0.03em;
  }

  /* Hero Visual */
  .hero-visual {
    position: relative;
    animation: fadeIn 1.2s 0.5s both;
  }
  .hero-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 2px;
    padding: 1.5rem;
    animation: float 6s ease-in-out infinite;
    box-shadow: 0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(245,158,11,0.08);
  }
  .hero-card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.2rem;
  }
  .product-info { display: flex; align-items: center; gap: 0.75rem; }
  .product-icon {
    width: 38px; height: 38px;
    background: var(--amber-dim);
    border: 1px solid rgba(245,158,11,0.25);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.1rem;
    flex-shrink: 0;
  }
  .product-name { font-family: 'Syne', sans-serif; font-size: 0.85rem; font-weight: 700; }
  .product-id { font-size: 0.72rem; color: var(--muted); margin-top: 0.1rem; }
  .price-badge {
    font-family: 'Syne', sans-serif;
    font-size: 0.75rem;
    font-weight: 700;
    padding: 0.25rem 0.7rem;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  .price-badge.drop {
    background: rgba(16,185,129,0.12);
    color: #10B981;
    border: 1px solid rgba(16,185,129,0.25);
  }
  .chart-area { margin-bottom: 1.2rem; }
  svg.chart { width: 100%; overflow: visible; }
  .chart-line {
    fill: none;
    stroke: var(--amber);
    stroke-width: 2;
    stroke-dasharray: 800;
    stroke-dashoffset: 800;
    animation: chartRise 2.5s 1s cubic-bezier(.22,1,.36,1) forwards;
  }
  .chart-area-fill {
    fill: url(#chartGrad);
    opacity: 0;
    animation: fadeIn 0.5s 3.2s forwards;
  }
  .price-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
  }
  .current-price {
    font-family: 'Syne', sans-serif;
    font-size: 1.6rem;
    font-weight: 800;
  }
  .price-change {
    font-size: 0.78rem;
    color: #10B981;
    margin-top: 0.15rem;
  }
  .alert-row {
    margin-top: 1rem;
    padding: 0.7rem;
    background: rgba(245,158,11,0.06);
    border: 1px solid rgba(245,158,11,0.18);
    display: flex;
    align-items: center;
    gap: 0.6rem;
    font-size: 0.78rem;
    color: var(--amber-light);
  }

  /* Floating mini cards */
  .mini-card {
    position: absolute;
    background: var(--surface);
    border: 1px solid var(--border);
    padding: 0.7rem 1rem;
    font-size: 0.78rem;
    white-space: nowrap;
    box-shadow: 0 8px 32px rgba(0,0,0,0.5);
  }
  .mini-card.top-right {
    top: -1.5rem; right: -2.5rem;
    animation: float 5s 1s ease-in-out infinite;
  }
  .mini-card.bottom-left {
    bottom: -1rem; left: -2rem;
    animation: float 7s 0.5s ease-in-out infinite;
  }
  .mini-card-val {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 1rem;
    color: var(--amber);
  }
  .mini-card-lbl { color: var(--muted); margin-top: 0.1rem; }

  /* Grid lines bg */
  .hero::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(245,158,11,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(245,158,11,0.03) 1px, transparent 1px);
    background-size: 60px 60px;
    pointer-events: none;
  }
  .hero-glow {
    position: absolute;
    top: 20%; right: -10%;
    width: 600px; height: 600px;
    background: radial-gradient(ellipse, rgba(245,158,11,0.06) 0%, transparent 70%);
    pointer-events: none;
  }

  /* ── TICKER ─────────────────────────────────────────────── */
  .ticker-wrap {
    overflow: hidden;
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    background: var(--surface);
    padding: 0.65rem 0;
  }
  .ticker-inner {
    display: flex;
    gap: 0;
    width: max-content;
    animation: marqueeScroll 28s linear infinite;
  }
  .ticker-item {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0 2rem;
    font-size: 0.8rem;
    white-space: nowrap;
    color: var(--muted);
    border-right: 1px solid var(--border);
  }
  .ticker-item .name { color: var(--text); font-weight: 500; }
  .ticker-item .up { color: #10B981; }
  .ticker-item .down { color: #EF4444; }

  /* ── HOW IT WORKS ───────────────────────────────────────── */
  .how-section { padding: 7rem 0; }
  .steps-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0;
    margin-top: 3.5rem;
    border: 1px solid var(--border);
  }
  .step {
    padding: 2.5rem 2rem;
    border-right: 1px solid var(--border);
    position: relative;
    transition: background 0.3s;
  }
  .step:last-child { border-right: none; }
  .step:hover { background: var(--surface2); }
  .step-num {
    font-family: 'Syne', sans-serif;
    font-size: 3rem;
    font-weight: 800;
    color: var(--subtle);
    line-height: 1;
    margin-bottom: 1.2rem;
    transition: color 0.3s;
  }
  .step:hover .step-num { color: var(--amber-dim); }
  .step-icon {
    width: 42px; height: 42px;
    background: var(--amber-dim);
    border: 1px solid rgba(245,158,11,0.25);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.2rem;
    margin-bottom: 1.2rem;
  }
  .step h3 {
    font-size: 1rem;
    font-weight: 700;
    margin-bottom: 0.6rem;
    letter-spacing: -0.01em;
  }
  .step p { font-size: 0.85rem; color: var(--muted); line-height: 1.65; }
  .step-connector {
    position: absolute;
    top: 2.5rem; right: -1px;
    width: 8px; height: 8px;
    background: var(--amber);
    border-radius: 50%;
    z-index: 2;
  }
  .step:last-child .step-connector { display: none; }

  /* ── FEATURES ───────────────────────────────────────────── */
  .features-section { padding: 7rem 0; background: var(--surface); }
  .features-header {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    align-items: end;
    margin-bottom: 4rem;
  }
  .features-header h2 {
    font-size: clamp(2rem, 3.5vw, 2.8rem);
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1.1;
  }
  .features-header p {
    color: var(--muted);
    font-size: 0.95rem;
    line-height: 1.7;
    font-weight: 300;
  }
  .features-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: var(--border);
  }
  .feature-card {
    background: var(--surface);
    padding: 2.5rem;
    position: relative;
    overflow: hidden;
    transition: background 0.3s;
  }
  .feature-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--amber), transparent);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.4s;
  }
  .feature-card:hover { background: var(--surface2); }
  .feature-card:hover::before { transform: scaleX(1); }
  .feature-icon {
    width: 48px; height: 48px;
    background: var(--amber-dim);
    border: 1px solid rgba(245,158,11,0.2);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.3rem;
    margin-bottom: 1.5rem;
  }
  .feature-card h3 {
    font-size: 1.05rem;
    font-weight: 700;
    margin-bottom: 0.7rem;
    letter-spacing: -0.01em;
  }
  .feature-card p {
    font-size: 0.85rem;
    color: var(--muted);
    line-height: 1.7;
    font-weight: 300;
  }

  /* ── LIVE DEMO ──────────────────────────────────────────── */
  .demo-section { padding: 7rem 0; }
  .demo-grid {
    display: grid;
    grid-template-columns: 1fr 1.1fr;
    gap: 5rem;
    align-items: center;
    margin-top: 4rem;
  }
  .demo-screen {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 2px;
    overflow: hidden;
    box-shadow: 0 40px 80px rgba(0,0,0,0.5);
  }
  .demo-topbar {
    background: var(--surface2);
    border-bottom: 1px solid var(--border);
    padding: 0.6rem 1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .dot { width: 10px; height: 10px; border-radius: 50%; }
  .dot.r { background: #EF4444; }
  .dot.y { background: var(--amber); }
  .dot.g { background: #10B981; }
  .demo-url {
    margin-left: 0.5rem;
    flex: 1;
    background: var(--surface);
    border: 1px solid var(--border);
    padding: 0.25rem 0.7rem;
    font-size: 0.72rem;
    color: var(--muted);
    font-family: monospace;
  }
  .demo-body { padding: 1.5rem; }
  .demo-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.9rem 0;
    border-bottom: 1px solid var(--border);
    font-size: 0.82rem;
  }
  .demo-row:last-child { border-bottom: none; }
  .demo-row .prod { color: var(--text); font-weight: 500; }
  .demo-row .cur { color: var(--amber); font-family: 'Syne', sans-serif; font-weight: 700; }
  .demo-row .chg { font-size: 0.75rem; }
  .demo-row .chg.neg { color: #10B981; }
  .demo-row .chg.pos { color: #EF4444; }
  .demo-bar {
    height: 3px;
    background: var(--amber-dim);
    margin-top: 0.4rem;
    border-radius: 0;
    overflow: hidden;
  }
  .demo-bar-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--amber), var(--amber-light));
    animation: fadeIn 1.5s both;
  }
  .demo-text h3 {
    font-size: 1.6rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    line-height: 1.2;
    margin-bottom: 1.2rem;
  }
  .demo-text p {
    color: var(--muted);
    font-size: 0.92rem;
    line-height: 1.7;
    font-weight: 300;
    margin-bottom: 1.5rem;
  }
  .demo-bullets { list-style: none; margin-bottom: 2rem; }
  .demo-bullets li {
    display: flex;
    gap: 0.7rem;
    align-items: flex-start;
    font-size: 0.88rem;
    color: var(--muted);
    margin-bottom: 0.75rem;
    line-height: 1.5;
  }
  .demo-bullets li::before {
    content: '→';
    color: var(--amber);
    flex-shrink: 0;
    margin-top: 0.05rem;
  }

  /* ── PRICING ─────────────────────────────────────────────── */
  .pricing-section { padding: 7rem 0; background: var(--surface); }
  .pricing-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: var(--border);
    margin-top: 4rem;
  }
  .pricing-card {
    background: var(--surface);
    padding: 2.5rem;
    position: relative;
    transition: background 0.3s;
  }
  .pricing-card.popular {
    background: var(--surface2);
    border: 1px solid rgba(245,158,11,0.3);
    margin: -1px;
    z-index: 1;
  }
  .popular-badge {
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    background: var(--amber);
    color: #000;
    padding: 0.2rem 0.7rem;
    display: inline-block;
    margin-bottom: 1.2rem;
  }
  .plan-name {
    font-family: 'Syne', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    color: var(--muted);
    margin-bottom: 0.5rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
  .plan-price {
    font-family: 'Syne', sans-serif;
    font-size: 2.8rem;
    font-weight: 800;
    line-height: 1;
    margin-bottom: 0.3rem;
  }
  .plan-currency { font-size: 1.2rem; vertical-align: super; }
  .plan-period { font-size: 0.82rem; color: var(--muted); margin-bottom: 2rem; }
  .plan-features { list-style: none; margin-bottom: 2.5rem; }
  .plan-features li {
    display: flex;
    gap: 0.6rem;
    font-size: 0.85rem;
    color: var(--muted);
    margin-bottom: 0.6rem;
    line-height: 1.4;
  }
  .plan-features li .chk { color: var(--amber); flex-shrink: 0; }
  .plan-features li.dim { opacity: 0.4; }
  .plan-btn {
    width: 100%;
    padding: 0.85rem;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 0.82rem;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.2s;
    border: 1px solid var(--border);
    background: transparent;
    color: var(--text);
  }
  .plan-btn:hover { border-color: var(--amber); color: var(--amber); }
  .plan-btn.primary {
    background: var(--amber);
    color: #000;
    border-color: var(--amber);
  }
  .plan-btn.primary:hover { background: var(--amber-light); }

  /* ── TESTIMONIALS ───────────────────────────────────────── */
  .testimonials-section { padding: 7rem 0; }
  .testimonials-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
    margin-top: 4rem;
  }
  .testimonial-card {
    background: var(--surface);
    border: 1px solid var(--border);
    padding: 2rem;
    position: relative;
    transition: border-color 0.3s;
  }
  .testimonial-card:hover { border-color: rgba(245,158,11,0.3); }
  .stars {
    color: var(--amber);
    font-size: 0.85rem;
    margin-bottom: 1rem;
    letter-spacing: 0.1em;
  }
  .testimonial-card p {
    font-size: 0.9rem;
    line-height: 1.7;
    color: var(--muted);
    font-weight: 300;
    margin-bottom: 1.5rem;
  }
  .reviewer {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }
  .reviewer-avatar {
    width: 36px; height: 36px;
    border-radius: 50%;
    background: var(--amber-dim);
    border: 1px solid rgba(245,158,11,0.25);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 0.85rem;
    color: var(--amber);
  }
  .reviewer-name { font-weight: 600; font-size: 0.85rem; }
  .reviewer-role { font-size: 0.75rem; color: var(--muted); }

  /* ── CONTACT ────────────────────────────────────────────── */
  .contact-section { padding: 7rem 0; background: var(--surface); }
  .contact-grid {
    display: grid;
    grid-template-columns: 1fr 1.4fr;
    gap: 5rem;
    margin-top: 4rem;
  }
  .contact-info h3 {
    font-size: 1.5rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    margin-bottom: 1rem;
    line-height: 1.2;
  }
  .contact-info p {
    color: var(--muted);
    font-size: 0.9rem;
    line-height: 1.7;
    font-weight: 300;
    margin-bottom: 2rem;
  }
  .contact-links { list-style: none; }
  .contact-links li {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-size: 0.85rem;
    color: var(--muted);
    margin-bottom: 0.8rem;
  }
  .contact-links .icon {
    width: 32px; height: 32px;
    background: var(--amber-dim);
    border: 1px solid rgba(245,158,11,0.2);
    display: flex; align-items: center; justify-content: center;
    font-size: 0.85rem;
    flex-shrink: 0;
  }
  .contact-form { display: flex; flex-direction: column; gap: 1.2rem; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.2rem; }
  .form-group { display: flex; flex-direction: column; gap: 0.5rem; }
  .form-group label {
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .form-group input,
  .form-group textarea,
  .form-group select {
    background: var(--bg);
    border: 1px solid var(--border);
    color: var(--text);
    padding: 0.8rem 1rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.88rem;
    outline: none;
    transition: border-color 0.2s;
    resize: vertical;
    border-radius: 0;
    -webkit-appearance: none;
  }
  .form-group input:focus,
  .form-group textarea:focus,
  .form-group select:focus {
    border-color: var(--amber);
    box-shadow: 0 0 0 3px var(--amber-dim);
  }
  .form-group textarea { min-height: 120px; }

  /* ── CTA BANNER ─────────────────────────────────────────── */
  .cta-section { padding: 6rem 0; overflow: hidden; }
  .cta-box {
    background: var(--amber);
    padding: 4rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 3rem;
    position: relative;
    overflow: hidden;
  }
  .cta-box::before {
    content: '';
    position: absolute;
    top: -50%; right: -10%;
    width: 400px; height: 400px;
    background: rgba(255,255,255,0.06);
    border-radius: 50%;
  }
  .cta-box::after {
    content: '';
    position: absolute;
    bottom: -60%; left: -5%;
    width: 300px; height: 300px;
    background: rgba(0,0,0,0.06);
    border-radius: 50%;
  }
  .cta-text h2 {
    font-size: 2.2rem;
    font-weight: 800;
    color: #000;
    letter-spacing: -0.03em;
    line-height: 1.1;
    margin-bottom: 0.7rem;
  }
  .cta-text p { color: rgba(0,0,0,0.6); font-size: 0.95rem; }
  .btn-dark {
    background: #000;
    color: var(--amber);
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 0.88rem;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    padding: 1rem 2.2rem;
    border: none;
    cursor: pointer;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    white-space: nowrap;
    transition: transform 0.2s;
    z-index: 1;
    position: relative;
  }
  .btn-dark:hover { transform: translateY(-2px); }

  /* ── FOOTER ─────────────────────────────────────────────── */
  footer {
    background: var(--surface);
    border-top: 1px solid var(--border);
    padding: 4rem 0 2rem;
  }
  .footer-grid {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 3rem;
    margin-bottom: 3rem;
    padding-bottom: 3rem;
    border-bottom: 1px solid var(--border);
  }
  .footer-brand p {
    font-size: 0.85rem;
    color: var(--muted);
    line-height: 1.7;
    font-weight: 300;
    margin-top: 0.8rem;
    max-width: 280px;
  }
  .footer-col h4 {
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 1.2rem;
  }
  .footer-col ul { list-style: none; }
  .footer-col ul li { margin-bottom: 0.6rem; }
  .footer-col ul a {
    font-size: 0.85rem;
    color: var(--muted);
    text-decoration: none;
    transition: color 0.2s;
  }
  .footer-col ul a:hover { color: var(--amber); }
  .footer-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.78rem;
    color: var(--muted);
  }
  .footer-bottom a { color: var(--amber); text-decoration: none; }

  /* ── Responsive ─────────────────────────────────────────── */
  @media (max-width: 900px) {
    .hero-grid, .demo-grid, .contact-grid { grid-template-columns: 1fr; }
    .hero-visual { display: none; }
    .features-header { grid-template-columns: 1fr; }
    .steps-grid { grid-template-columns: 1fr 1fr; }
    .step:nth-child(2) { border-right: none; }
    .step:nth-child(3) { border-right: 1px solid var(--border); }
    .features-grid, .testimonials-grid { grid-template-columns: 1fr; }
    .pricing-grid { grid-template-columns: 1fr; gap: 1rem; background: none; }
    .pricing-card.popular { margin: 0; }
    .footer-grid { grid-template-columns: 1fr 1fr; }
    .cta-box { flex-direction: column; text-align: center; }
    .nav-links { display: none; }
    .form-row { grid-template-columns: 1fr; }
  }
`;

// ─── Data ─────────────────────────────────────────────────────────────────────
const tickerItems = [
  { name: "iPhone 15 Pro Max", price: "₦620,000", change: "-4.2%", up: false },
  { name: "Samsung 65\" QLED", price: "₦450,000", change: "+1.8%", up: true },
  { name: "MacBook Air M2", price: "₦890,000", change: "-6.5%", up: false },
  { name: "Dyson V15", price: "₦185,000", change: "-2.1%", up: false },
  { name: "PS5 Console", price: "₦310,000", change: "+0.9%", up: true },
  { name: "AirPods Pro 2", price: "₦78,000", change: "-8.3%", up: false },
  { name: "LG 55\" OLED", price: "₦380,000", change: "-3.7%", up: false },
  { name: "Surface Pro 9", price: "₦510,000", change: "+2.2%", up: true },
];

const features = [
  { icon: "📡", title: "Real-Time Scraping", desc: "Continuously monitors Jumia product pages using headless browser automation. Captures price changes within minutes of them going live." },
  { icon: "🔔", title: "Smart Alerts", desc: "Set custom price thresholds. Get notified instantly via email, SMS, or Telegram the moment your target price is hit." },
  { icon: "📊", title: "Price History Charts", desc: "Beautiful interactive charts showing full price history. Identify patterns, seasonal trends, and the best time to buy." },
  { icon: "⚡", title: "Flash Sale Detection", desc: "Automatically detects flash sales and limited-time offers before they expire. Never miss a deal again." },
  { icon: "📦", title: "Multi-Product Tracking", desc: "Track hundreds of products simultaneously across all Jumia categories — electronics, fashion, appliances, and more." },
  { icon: "🤖", title: "AI Price Prediction", desc: "Machine learning models predict future price trends based on historical data, helping you decide when to buy or wait." },
];

const steps = [
  { icon: "🔗", title: "Paste Product URL", desc: "Copy any Jumia product link and paste it into your dashboard. Takes 5 seconds." },
  { icon: "⚙️", title: "Set Your Alert", desc: "Define your target price or percentage drop threshold. Customize notification channels." },
  { icon: "🤖", title: "We Monitor 24/7", desc: "Our system scrapes the product page continuously, logging every price change automatically." },
  { icon: "💸", title: "Buy at the Best Price", desc: "Receive instant alerts the moment prices drop. Click the direct link and checkout immediately." },
];

const demoProducts = [
  { name: "iPhone 15 Pro 256GB", price: "₦620,000", change: "↓ 4.2%", neg: true, bar: 62 },
  { name: "Samsung 65\" QLED 4K", price: "₦450,000", change: "↑ 1.8%", neg: false, bar: 45 },
  { name: "MacBook Air M2 8GB", price: "₦890,000", change: "↓ 6.5%", neg: true, bar: 78 },
  { name: "Dyson V15 Detect", price: "₦185,000", change: "↓ 2.1%", neg: true, bar: 30 },
];

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "forever",
    features: [
      { text: "Track up to 5 products", on: true },
      { text: "Email alerts only", on: true },
      { text: "7-day price history", on: true },
      { text: "SMS & Telegram alerts", on: false },
      { text: "AI price prediction", on: false },
      { text: "Flash sale detection", on: false },
    ],
  },
  {
    name: "Pro",
    price: "₦2,500",
    period: "per month",
    popular: true,
    features: [
      { text: "Track up to 100 products", on: true },
      { text: "Email, SMS & Telegram", on: true },
      { text: "1-year price history", on: true },
      { text: "Flash sale detection", on: true },
      { text: "AI price prediction", on: true },
      { text: "Priority support", on: false },
    ],
  },
  {
    name: "Business",
    price: "₦8,000",
    period: "per month",
    features: [
      { text: "Unlimited products", on: true },
      { text: "All alert channels", on: true },
      { text: "Full price history", on: true },
      { text: "Flash sale detection", on: true },
      { text: "AI price prediction", on: true },
      { text: "Priority support + API", on: true },
    ],
  },
];

const testimonials = [
  { stars: 5, text: "I saved ₦45,000 on a MacBook by waiting for the exact price I set. The alert hit my phone before I even woke up. Game-changing tool!", name: "Adaeze O.", role: "Tech enthusiast, Lagos", initial: "A" },
  { stars: 5, text: "As a reseller, I track over 80 products daily. JumiaSpy gives me the edge — I catch flash sales faster than any competitor on the market.", name: "Chukwudi M.", role: "Electronics reseller, Abuja", initial: "C" },
  { stars: 5, text: "The price history charts helped me realize Jumia inflates prices before Black Friday. Now I shop smarter and save every single month.", name: "Fatima B.", role: "Budget-conscious shopper, Kano", initial: "F" },
];

// ─── Reveal hook ──────────────────────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  useReveal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <>
      <style>{styles}</style>

      {/* NAV */}
      <nav className={scrolled ? "scrolled" : ""}>
        <div className="nav-inner">
          <a href="#" className="logo">
            <span>📈</span> JumiaSpy<span className="logo-dot">.</span>
          </a>
          <ul className="nav-links">
            <li><a href="#how">How it works</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <a href="#contact" className="nav-cta">Start Tracking →</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-glow" />
        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="hero-badge">
                <span className="hero-badge-dot" />
                Live price tracking active
              </div>
              <h1 className="hero-title">
                Never Overpay<br />
                on Jumia <span className="accent">Again.</span>
              </h1>
              <p className="hero-sub">
                Automated price monitoring for thousands of Jumia products.
                Set alerts, track history, and buy at exactly the right moment —
                every single time.
              </p>
              <div className="hero-actions">
                <a href="#contact" className="btn-primary">Start for Free →</a>
                <a href="#features" className="btn-outline">See Features</a>
              </div>
              <div className="hero-stats">
                <div>
                  <div className="stat-val">₦12M+</div>
                  <div className="stat-lbl">Saved by users</div>
                </div>
                <div>
                  <div className="stat-val">48K+</div>
                  <div className="stat-lbl">Products tracked</div>
                </div>
                <div>
                  <div className="stat-val">99.7%</div>
                  <div className="stat-lbl">Alert accuracy</div>
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="mini-card top-right">
                <div className="mini-card-val">↓ ₦43,000</div>
                <div className="mini-card-lbl">Alert triggered!</div>
              </div>
              <div className="hero-card">
                <div className="hero-card-header">
                  <div className="product-info">
                    <div className="product-icon">📱</div>
                    <div>
                      <div className="product-name">iPhone 15 Pro Max</div>
                      <div className="product-id">SKU-JM-002847 · Electronics</div>
                    </div>
                  </div>
                  <span className="price-badge drop">−4.2%</span>
                </div>
                <div className="chart-area">
                  <svg className="chart" viewBox="0 0 320 100" height={100}>
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path className="chart-area-fill" d="M0,80 L40,75 L80,60 L120,65 L160,50 L200,55 L240,40 L280,30 L320,20 L320,100 L0,100 Z" />
                    <path className="chart-line" d="M0,80 L40,75 L80,60 L120,65 L160,50 L200,55 L240,40 L280,30 L320,20" />
                    <circle cx="320" cy="20" r="4" fill="#F59E0B" />
                  </svg>
                </div>
                <div className="price-row">
                  <div>
                    <div className="current-price">₦620,000</div>
                    <div className="price-change">↓ ₦27,200 from last week</div>
                  </div>
                  <div style={{ textAlign: "right", fontSize: "0.75rem", color: "var(--muted)" }}>
                    <div>Target: ₦600,000</div>
                    <div style={{ marginTop: "0.2rem" }}>Updated 3 min ago</div>
                  </div>
                </div>
                <div className="alert-row">
                  🔔 Alert set at ₦600,000 — currently tracking...
                </div>
              </div>
              <div className="mini-card bottom-left">
                <div className="mini-card-val">48 products</div>
                <div className="mini-card-lbl">being monitored</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker-wrap">
        <div className="ticker-inner">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <div className="ticker-item" key={i}>
              <span className="name">{item.name}</span>
              <span>{item.price}</span>
              <span className={item.up ? "up" : "down"}>{item.change}</span>
            </div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section className="how-section" id="how">
        <div className="container">
          <div className="reveal">
            <div className="section-label">Process</div>
            <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              Up and running in<br /><span style={{ color: "var(--amber)" }}>under 60 seconds</span>
            </h2>
          </div>
          <div className="steps-grid reveal" style={{ transitionDelay: "0.1s" }}>
            {steps.map((step, i) => (
              <div className="step" key={i}>
                <div className="step-num">0{i + 1}</div>
                <div className="step-icon">{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
                {i < steps.length - 1 && <div className="step-connector" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section" id="features">
        <div className="container">
          <div className="features-header reveal">
            <div>
              <div className="section-label">Features</div>
              <h2>Everything you need to<br /><span style={{ color: "var(--amber)" }}>shop smarter</span></h2>
            </div>
            <p>
              JumiaSpy isn't just a price checker — it's a complete
              intelligence layer for your Jumia shopping. Built for savvy
              consumers and power resellers alike.
            </p>
          </div>
          <div className="features-grid">
            {features.map((f, i) => (
              <div className="feature-card reveal" key={i} style={{ transitionDelay: `${i * 0.07}s` }}>
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE DEMO */}
      <section className="demo-section" id="demo">
        <div className="container">
          <div className="reveal"><div className="section-label">Live Demo</div></div>
          <div className="demo-grid">
            <div className="demo-screen reveal">
              <div className="demo-topbar">
                <span className="dot r" /><span className="dot y" /><span className="dot g" />
                <div className="demo-url">dashboard.jumiaspy.ng/tracker</div>
              </div>
              <div className="demo-body">
                {demoProducts.map((p, i) => (
                  <div className="demo-row" key={i}>
                    <div>
                      <div className="prod">{p.name}</div>
                      <div className="demo-bar" style={{ width: "180px" }}>
                        <div className="demo-bar-fill" style={{ width: `${p.bar}%`, animationDelay: `${i * 0.2}s` }} />
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div className="cur">{p.price}</div>
                      <div className={`chg ${p.neg ? "neg" : "pos"}`}>{p.change}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="demo-text reveal" style={{ transitionDelay: "0.15s" }}>
              <h3>Your personal<br />price intelligence<br /><span style={{ color: "var(--amber)" }}>dashboard</span></h3>
              <p>
                A clean, real-time dashboard showing all your tracked products,
                their live prices, change percentages, and alert statuses
                — all in one place.
              </p>
              <ul className="demo-bullets">
                <li>Sort and filter by price drop, category, or alert status</li>
                <li>Drill into any product for full historical chart</li>
                <li>One-click jump directly to Jumia product page</li>
                <li>Export data as CSV for analysis</li>
              </ul>
              <a href="#contact" className="btn-primary">Access Dashboard →</a>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="pricing-section" id="pricing">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: "1rem" }}>
            <div className="section-label" style={{ justifyContent: "center" }}>Pricing</div>
            <h2 style={{ fontSize: "clamp(2rem,3vw,2.6rem)", fontWeight: 800, letterSpacing: "-0.03em" }}>
              Simple, transparent pricing
            </h2>
            <p style={{ color: "var(--muted)", marginTop: "0.8rem", fontSize: "0.95rem" }}>
              No hidden fees. Cancel anytime.
            </p>
          </div>
          <div className="pricing-grid reveal" style={{ transitionDelay: "0.1s" }}>
            {plans.map((plan, i) => (
              <div className={`pricing-card ${plan.popular ? "popular" : ""}`} key={i}>
                {plan.popular && <div className="popular-badge">Most popular</div>}
                <div className="plan-name">{plan.name}</div>
                <div className="plan-price">
                  {plan.price === "Free" ? plan.price : (
                    <>{plan.price}</>
                  )}
                </div>
                <div className="plan-period">{plan.period}</div>
                <ul className="plan-features">
                  {plan.features.map((f, j) => (
                    <li key={j} className={f.on ? "" : "dim"}>
                      <span className="chk">{f.on ? "✓" : "×"}</span>
                      {f.text}
                    </li>
                  ))}
                </ul>
                <button className={`plan-btn ${plan.popular ? "primary" : ""}`}>
                  {plan.price === "Free" ? "Get started free" : "Choose plan"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section">
        <div className="container">
          <div className="reveal">
            <div className="section-label">Testimonials</div>
            <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.4rem)", fontWeight: 800, letterSpacing: "-0.03em" }}>
              Trusted by smart shoppers<br /><span style={{ color: "var(--amber)" }}>across Nigeria</span>
            </h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div className="testimonial-card reveal" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="stars">{"★".repeat(t.stars)}</div>
                <p>"{t.text}"</p>
                <div className="reviewer">
                  <div className="reviewer-avatar">{t.initial}</div>
                  <div>
                    <div className="reviewer-name">{t.name}</div>
                    <div className="reviewer-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="container">
          <div className="reveal">
            <div className="section-label">Contact</div>
            <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.4rem)", fontWeight: 800, letterSpacing: "-0.03em" }}>
              Get in touch
            </h2>
          </div>
          <div className="contact-grid">
            <div className="contact-info reveal">
              <h3>Start tracking or<br />ask us anything</h3>
              <p>
                Whether you want to set up an account, have a feature request,
                or need enterprise pricing — we're here and we respond fast.
              </p>
              <ul className="contact-links">
                <li>
                  <span className="icon">📧</span>
                  hello@jumiaspy.ng
                </li>
                <li>
                  <span className="icon">📱</span>
                  +234 800 SPY PRICE
                </li>
                <li>
                  <span className="icon">📍</span>
                  Lagos, Nigeria
                </li>
                <li>
                  <span className="icon">💬</span>
                  Live chat — 8am to 10pm WAT
                </li>
              </ul>
            </div>
            <form className="contact-form reveal" onSubmit={handleSubmit} style={{ transitionDelay: "0.15s" }}>
              <div className="form-row">
                <div className="form-group">
                  <label>Your name</label>
                  <input type="text" placeholder="Chidi Okeke" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Email address</label>
                  <input type="email" placeholder="you@example.com" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label>Subject</label>
                <select value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })}>
                  <option value="">Select a topic...</option>
                  <option>Get started / pricing</option>
                  <option>Technical support</option>
                  <option>Feature request</option>
                  <option>Partnership / API</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea placeholder="Tell us what you need..." value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} />
              </div>
              <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                {submitted ? "✓ Message sent!" : "Send Message →"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-box reveal">
            <div className="cta-text">
              <h2>Stop paying full price.<br />Start today — it's free.</h2>
              <p>Join thousands of Nigerian shoppers saving millions monthly.</p>
            </div>
            <a href="#contact" className="btn-dark">Create Free Account →</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#" className="logo" style={{ fontSize: "1.1rem" }}>📈 JumiaSpy<span className="logo-dot">.</span></a>
              <p>Automated price tracking and alert system for Jumia Nigeria. Built for shoppers who refuse to overpay.</p>
            </div>
            <div className="footer-col">
              <h4>Product</h4>
              <ul>
                <li><a href="#how">How it works</a></li>
                <li><a href="#features">Features</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#demo">Live demo</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="#">About us</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Legal</h4>
              <ul>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Cookie Policy</a></li>
                <li><a href="#">API Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2025 JumiaSpy. All rights reserved.</span>
            <span>Made with ❤️ in <a href="#">Lagos, Nigeria</a></span>
          </div>
        </div>
      </footer>
    </>
  );
}
