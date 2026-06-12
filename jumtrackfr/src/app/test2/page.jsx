"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geologica:wght@300;400;500;600;700;800&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg:       #F5F2ED;
  --bg2:      #EDE9E2;
  --bg3:      #E4DFD7;
  --surface:  #FFFFFF;
  --ink:      #16120E;
  --ink2:     #3D3830;
  --ink3:     #7A7068;
  --coral:    #F05A28;
  --coral2:   #FF7A4D;
  --coral-bg: rgba(240,90,40,0.08);
  --coral-border: rgba(240,90,40,0.22);
  --teal:     #0D5C63;
  --gold:     #C9973A;
  --border:   rgba(22,18,14,0.1);
  --border2:  rgba(22,18,14,0.06);
  --shadow:   0 2px 24px rgba(22,18,14,0.08), 0 1px 4px rgba(22,18,14,0.04);
  --shadow-lg: 0 24px 64px rgba(22,18,14,0.12), 0 4px 16px rgba(22,18,14,0.06);
  --r: 16px;
  --r-sm: 10px;
}

html { scroll-behavior: smooth; }

body {
  font-family: 'Geologica', sans-serif;
  background: var(--bg);
  color: var(--ink);
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

/* Grain */
body::after {
  content: '';
  position: fixed; inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
  opacity: 0.03;
  pointer-events: none;
  z-index: 9999;
}

::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--bg); }
::-webkit-scrollbar-thumb { background: var(--coral); border-radius: 99px; }

/* ── TYPOGRAPHY ─────────────────────────────────────── */
.serif { font-family: 'Instrument Serif', serif; font-style: italic; }
.display {
  font-family: 'Instrument Serif', serif;
  font-size: clamp(3rem, 6.5vw, 5.5rem);
  line-height: 1.02;
  letter-spacing: -0.02em;
  color: var(--ink);
}
.section-eyebrow {
  display: inline-flex; align-items: center; gap: 0.5rem;
  font-size: 0.72rem; font-weight: 700;
  letter-spacing: 0.18em; text-transform: uppercase;
  color: var(--coral);
  margin-bottom: 1rem;
}
.section-eyebrow::before {
  content: '';
  display: block;
  width: 22px; height: 2px;
  background: var(--coral);
  border-radius: 99px;
}

/* ── REVEAL ─────────────────────────────────────────── */
.reveal {
  opacity: 0;
  transform: translateY(36px);
  transition: opacity 0.75s cubic-bezier(.22,1,.36,1), transform 0.75s cubic-bezier(.22,1,.36,1);
}
.reveal.in { opacity: 1; transform: none; }

/* ── NAV ────────────────────────────────────────────── */
nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  padding: 0;
  transition: all 0.4s;
}
nav.scrolled .nav-inner {
  background: rgba(245,242,237,0.88);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border);
  box-shadow: 0 2px 20px rgba(22,18,14,0.06);
}
.nav-inner {
  max-width: 1180px; margin: 0 auto;
  padding: 1.1rem 2rem;
  display: flex; align-items: center; justify-content: space-between;
  transition: all 0.4s;
  border-radius: 0;
}
.nav-logo {
  display: flex; align-items: center; gap: 0.55rem;
  font-weight: 800; font-size: 1.1rem;
  color: var(--ink); text-decoration: none;
  letter-spacing: -0.02em;
}
.nav-logo svg { color: var(--coral); }
.nav-links { display: flex; gap: 2.2rem; list-style: none; }
.nav-links a {
  font-size: 0.88rem; font-weight: 500;
  color: var(--ink2); text-decoration: none;
  transition: color 0.2s;
  position: relative;
}
.nav-links a::after {
  content: ''; position: absolute;
  bottom: -2px; left: 0; right: 0; height: 1.5px;
  background: var(--coral);
  transform: scaleX(0); transform-origin: left;
  transition: transform 0.25s;
}
.nav-links a:hover { color: var(--coral); }
.nav-links a:hover::after { transform: scaleX(1); }
.nav-actions { display: flex; align-items: center; gap: 0.75rem; }
.btn-signup {
  background: var(--coral);
  color: #fff;
  font-weight: 700; font-size: 0.82rem;
  letter-spacing: 0.03em;
  padding: 0.58rem 1.4rem;
  border-radius: 99px;
  border: none; cursor: pointer; text-decoration: none;
  display: inline-flex; align-items: center; gap: 0.4rem;
  transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
  box-shadow: 0 4px 14px rgba(240,90,40,0.35);
}
.btn-signup:hover {
  background: var(--coral2);
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(240,90,40,0.4);
}
.theme-toggle {
  width: 36px; height: 36px;
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 50%; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  font-size: 1rem; transition: border-color 0.2s;
}
.theme-toggle:hover { border-color: var(--coral); }

/* ── HERO ───────────────────────────────────────────── */
.hero {
  min-height: 100vh;
  padding: 7rem 0 5rem;
  display: flex; align-items: center;
  position: relative; overflow: hidden;
}
/* Decorative blobs */
.hero-blob-1 {
  position: absolute; top: -10%; right: -8%;
  width: 55vw; height: 55vw; max-width: 700px; max-height: 700px;
  background: radial-gradient(ellipse at 60% 40%, rgba(240,90,40,0.09) 0%, transparent 70%);
  border-radius: 50%; pointer-events: none;
}
.hero-blob-2 {
  position: absolute; bottom: -5%; left: -5%;
  width: 40vw; height: 40vw; max-width: 500px; max-height: 500px;
  background: radial-gradient(ellipse, rgba(13,92,99,0.06) 0%, transparent 70%);
  border-radius: 50%; pointer-events: none;
}
/* Grid lines */
.hero::before {
  content: '';
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(22,18,14,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(22,18,14,0.03) 1px, transparent 1px);
  background-size: 48px 48px;
  pointer-events: none;
}
.hero-inner {
  max-width: 1180px; margin: 0 auto;
  padding: 0 2rem;
  display: grid; grid-template-columns: 1fr 1fr;
  gap: 4rem; align-items: center;
  position: relative; z-index: 1;
}
.hero-text {}
.hero-badge {
  display: inline-flex; align-items: center; gap: 0.5rem;
  background: var(--coral-bg);
  border: 1px solid var(--coral-border);
  border-radius: 99px;
  padding: 0.32rem 0.9rem;
  font-size: 0.72rem; font-weight: 700;
  letter-spacing: 0.08em; text-transform: uppercase;
  color: var(--coral); margin-bottom: 1.6rem;
  animation: fadeUp 0.8s 0.1s both;
}
.hero-badge .live-dot {
  width: 7px; height: 7px;
  background: var(--coral); border-radius: 50%;
  animation: livePulse 2s infinite;
}
@keyframes livePulse {
  0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(240,90,40,0.4); }
  50% { opacity: 0.7; box-shadow: 0 0 0 5px rgba(240,90,40,0); }
}
.hero-title {
  animation: fadeUp 0.9s 0.2s both;
  margin-bottom: 1.4rem;
}
.hero-title em {
  font-family: 'Instrument Serif', serif;
  font-style: italic;
  color: var(--coral);
}
.hero-sub {
  font-size: 1.05rem; color: var(--ink3);
  line-height: 1.72; font-weight: 300;
  max-width: 420px; margin-bottom: 2.4rem;
  animation: fadeUp 0.9s 0.32s both;
}
.hero-actions {
  display: flex; gap: 0.85rem; align-items: center;
  flex-wrap: wrap;
  animation: fadeUp 0.9s 0.44s both;
}
.btn-primary {
  background: var(--coral); color: #fff;
  font-weight: 700; font-size: 0.9rem;
  padding: 0.85rem 2rem; border-radius: 99px;
  border: none; cursor: pointer; text-decoration: none;
  display: inline-flex; align-items: center; gap: 0.5rem;
  box-shadow: 0 6px 24px rgba(240,90,40,0.35);
  transition: all 0.2s;
  letter-spacing: 0.01em;
}
.btn-primary:hover { background: var(--coral2); transform: translateY(-2px); box-shadow: 0 10px 30px rgba(240,90,40,0.4); }
.btn-secondary {
  background: transparent; color: var(--ink);
  font-weight: 600; font-size: 0.9rem;
  padding: 0.85rem 1.8rem; border-radius: 99px;
  border: 1.5px solid var(--border);
  cursor: pointer; text-decoration: none;
  display: inline-flex; align-items: center; gap: 0.4rem;
  transition: all 0.2s;
}
.btn-secondary:hover { border-color: var(--coral); color: var(--coral); transform: translateY(-1px); }
.hero-trust {
  display: flex; align-items: center; gap: 0.8rem;
  margin-top: 2.4rem; padding-top: 2rem;
  border-top: 1px solid var(--border);
  animation: fadeUp 0.9s 0.56s both;
  font-size: 0.82rem; color: var(--ink3); font-weight: 400;
}
.trust-avatars { display: flex; }
.trust-avatar {
  width: 32px; height: 32px; border-radius: 50%;
  border: 2px solid var(--bg);
  background: var(--bg3);
  margin-left: -8px; font-size: 0.75rem;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; color: var(--ink2);
  overflow: hidden;
}
.trust-avatar:first-child { margin-left: 0; }
.trust-stars { color: var(--coral); letter-spacing: -0.05em; font-size: 0.9rem; }

/* Hero visual */
.hero-visual {
  position: relative;
  animation: fadeUp 1s 0.35s both;
}
.chart-card {
  background: var(--ink);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: var(--shadow-lg);
  position: relative;
}
.chart-card-top {
  padding: 1.2rem 1.5rem 0.8rem;
  display: flex; align-items: center; justify-content: space-between;
}
.chart-card-title {
  font-size: 0.78rem; font-weight: 600;
  color: rgba(255,255,255,0.5);
  letter-spacing: 0.04em; text-transform: uppercase;
}
.chart-price {
  font-family: 'Instrument Serif', serif;
  font-size: 1.5rem;
  color: #fff;
}
.chart-change {
  font-size: 0.72rem; font-weight: 700;
  color: #34D399;
  background: rgba(52,211,153,0.12);
  border: 1px solid rgba(52,211,153,0.2);
  padding: 0.2rem 0.55rem; border-radius: 99px;
}
.chart-svg-wrap { width: 100%; height: 180px; position: relative; }
.chart-svg-wrap svg { width: 100%; height: 100%; }
.chart-line-path {
  fill: none; stroke: var(--coral); stroke-width: 2.5;
  stroke-dasharray: 900; stroke-dashoffset: 900;
  animation: drawLine 2.5s 1s cubic-bezier(.22,1,.36,1) forwards;
}
@keyframes drawLine { to { stroke-dashoffset: 0; } }
.chart-area-path {
  fill: url(#grad);
  opacity: 0;
  animation: fadeInPath 0.5s 3.3s forwards;
}
@keyframes fadeInPath { to { opacity: 1; } }
.chart-card-bottom {
  padding: 1rem 1.5rem 1.3rem;
  display: flex; align-items: center; justify-content: space-between;
}
.chart-label { font-size: 0.72rem; color: rgba(255,255,255,0.4); }
.chart-pill {
  display: flex; align-items: center; gap: 0.4rem;
  background: rgba(240,90,40,0.18);
  border: 1px solid rgba(240,90,40,0.3);
  border-radius: 99px; padding: 0.3rem 0.8rem;
  font-size: 0.72rem; font-weight: 700; color: var(--coral2);
}

/* Floating cards */
.float-card {
  position: absolute;
  background: var(--surface);
  border-radius: var(--r-sm);
  box-shadow: var(--shadow-lg);
  padding: 0.75rem 1rem;
  white-space: nowrap;
}
.float-card.card-alert {
  top: -1.4rem; left: -2rem;
  animation: floatA 5s ease-in-out infinite;
}
.float-card.card-save {
  bottom: -1rem; right: -1.5rem;
  animation: floatB 6s 0.5s ease-in-out infinite;
}
@keyframes floatA {
  0%,100% { transform: translateY(0) rotate(-1.5deg); }
  50%      { transform: translateY(-10px) rotate(1deg); }
}
@keyframes floatB {
  0%,100% { transform: translateY(0) rotate(1.5deg); }
  50%      { transform: translateY(-8px) rotate(-1deg); }
}
.float-label { font-size: 0.68rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ink3); margin-bottom: 0.15rem; }
.float-val { font-family: 'Instrument Serif', serif; font-size: 1.1rem; color: var(--ink); }
.float-val.green { color: #059669; }
.float-sub { font-size: 0.68rem; color: var(--ink3); margin-top: 0.1rem; }

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ── MARQUEE ────────────────────────────────────────── */
.marquee-section {
  background: var(--ink);
  padding: 1rem 0;
  overflow: hidden;
  border-top: 1px solid rgba(255,255,255,0.06);
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.marquee-track {
  display: flex; width: max-content;
  animation: marquee 30s linear infinite;
}
@keyframes marquee { to { transform: translateX(-50%); } }
.marquee-item {
  display: flex; align-items: center; gap: 0.55rem;
  padding: 0 2.5rem;
  font-size: 0.8rem; font-weight: 500;
  color: rgba(255,255,255,0.45);
  border-right: 1px solid rgba(255,255,255,0.08);
  white-space: nowrap;
}
.marquee-item .name { color: rgba(255,255,255,0.8); }
.marquee-item .drop { color: #34D399; }
.marquee-item .rise { color: #F87171; }
.marquee-dot { width: 5px; height: 5px; background: var(--coral); border-radius: 50%; flex-shrink: 0; }

/* ── HOW IT WORKS ───────────────────────────────────── */
.hiw-section { padding: 8rem 0; }
.section-inner { max-width: 1180px; margin: 0 auto; padding: 0 2rem; }
.section-header { text-align: center; margin-bottom: 5rem; }
.section-title {
  font-family: 'Instrument Serif', serif;
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.12; letter-spacing: -0.02em;
  margin-bottom: 1rem;
}
.section-sub {
  font-size: 1rem; color: var(--ink3); font-weight: 300;
  max-width: 480px; margin: 0 auto; line-height: 1.7;
}
.steps-grid {
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}
.step-card {
  background: var(--surface);
  border: 1px solid var(--border2);
  border-radius: var(--r);
  padding: 2.2rem 2rem;
  position: relative;
  overflow: hidden;
  transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s;
}
.step-card::before {
  content: '';
  position: absolute; top: 0; left: 0; right: 0; height: 3px;
  background: linear-gradient(90deg, var(--coral), transparent);
  transform: scaleX(0); transform-origin: left;
  transition: transform 0.4s;
}
.step-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
  border-color: var(--coral-border);
}
.step-card:hover::before { transform: scaleX(1); }
.step-num {
  font-family: 'Instrument Serif', serif;
  font-size: 3.5rem; line-height: 1;
  color: var(--bg3); font-weight: 400;
  position: absolute; top: 1.2rem; right: 1.5rem;
  pointer-events: none;
  transition: color 0.3s;
}
.step-card:hover .step-num { color: var(--coral-bg); }
.step-icon-wrap {
  width: 48px; height: 48px;
  background: var(--coral-bg);
  border: 1.5px solid var(--coral-border);
  border-radius: var(--r-sm);
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 1.4rem;
  font-size: 1.3rem;
  transition: background 0.3s, transform 0.3s;
}
.step-card:hover .step-icon-wrap {
  background: var(--coral);
  transform: rotate(-5deg) scale(1.1);
  filter: drop-shadow(0 4px 10px rgba(240,90,40,0.4));
}
.step-card h3 {
  font-size: 1rem; font-weight: 700;
  letter-spacing: -0.01em; margin-bottom: 0.6rem;
}
.step-card p { font-size: 0.875rem; color: var(--ink3); line-height: 1.68; font-weight: 300; }

/* ── FEATURES ───────────────────────────────────────── */
.features-section { padding: 8rem 0; background: var(--ink); }
.features-section .section-title { color: #fff; }
.features-section .section-sub { color: rgba(255,255,255,0.45); }
.features-section .section-eyebrow { color: var(--coral2); }
.features-section .section-eyebrow::before { background: var(--coral2); }
.feat-grid {
  display: grid; grid-template-columns: repeat(4, 1fr);
  gap: 1px; background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: var(--r); overflow: hidden;
}
.feat-card {
  background: rgba(255,255,255,0.02);
  padding: 2.2rem 1.8rem;
  transition: background 0.3s;
  position: relative; overflow: hidden;
}
.feat-card::after {
  content: attr(data-num);
  position: absolute; bottom: 1rem; right: 1.2rem;
  font-family: 'Instrument Serif', serif;
  font-size: 5rem; line-height: 1;
  color: rgba(255,255,255,0.03);
  pointer-events: none;
  transition: color 0.3s;
}
.feat-card:hover { background: rgba(255,255,255,0.05); }
.feat-card:hover::after { color: rgba(240,90,40,0.08); }
.feat-icon {
  width: 44px; height: 44px;
  background: rgba(240,90,40,0.12);
  border: 1px solid rgba(240,90,40,0.2);
  border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.1rem; margin-bottom: 1.4rem;
  transition: background 0.3s, transform 0.3s;
}
.feat-card:hover .feat-icon {
  background: var(--coral);
  transform: scale(1.1) rotate(-4deg);
}
.feat-card h3 { font-size: 0.95rem; font-weight: 700; color: #fff; margin-bottom: 0.55rem; }
.feat-card p { font-size: 0.83rem; color: rgba(255,255,255,0.45); line-height: 1.65; font-weight: 300; }

/* ── TESTIMONIALS ───────────────────────────────────── */
.testi-section { padding: 8rem 0; }
.testi-grid {
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem; margin-top: 4rem;
}
.testi-card {
  background: var(--surface);
  border: 1px solid var(--border2);
  border-radius: var(--r);
  padding: 2rem;
  transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s;
  display: flex; flex-direction: column;
}
.testi-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-lg);
  border-color: var(--coral-border);
}
.testi-stars {
  color: var(--coral); font-size: 0.85rem;
  letter-spacing: 0.05em; margin-bottom: 1.1rem;
}
.testi-quote {
  font-size: 0.92rem; line-height: 1.72;
  color: var(--ink2); font-weight: 300; flex: 1;
  margin-bottom: 1.6rem;
  position: relative;
}
.testi-quote::before {
  content: '\x81';
  font-family: 'Instrument Serif', serif;
  font-size: 3.5rem; line-height: 0;
  color: var(--coral-bg);
  position: absolute; top: 0.5rem; left: -0.3rem;
  pointer-events: none;
}
.testi-author { display: flex; align-items: center; gap: 0.85rem; }
.testi-avatar {
  width: 40px; height: 40px; border-radius: 50%;
  background: linear-gradient(135deg, var(--coral-bg), var(--bg3));
  border: 2px solid var(--coral-border);
  display: flex; align-items: center; justify-content: center;
  font-weight: 800; font-size: 0.85rem; color: var(--coral);
  overflow: hidden; flex-shrink: 0;
}
.testi-avatar img { width: 100%; height: 100%; object-fit: cover; }
.testi-name { font-size: 0.85rem; font-weight: 700; color: var(--ink); }
.testi-role { font-size: 0.72rem; color: var(--ink3); margin-top: 0.1rem; }

/* ── CTA ────────────────────────────────────────────── */
.cta-section { padding: 3rem 0 8rem; }
.cta-box {
  background: var(--coral);
  border-radius: 24px;
  padding: 5rem 4rem;
  text-align: center;
  position: relative; overflow: hidden;
  box-shadow: 0 24px 60px rgba(240,90,40,0.28);
}
.cta-box::before {
  content: '';
  position: absolute; top: -40%; left: -10%;
  width: 400px; height: 400px;
  background: rgba(255,255,255,0.08);
  border-radius: 50%;
}
.cta-box::after {
  content: '';
  position: absolute; bottom: -50%; right: -5%;
  width: 350px; height: 350px;
  background: rgba(0,0,0,0.05);
  border-radius: 50%;
}
.cta-box h2 {
  font-family: 'Instrument Serif', serif;
  font-size: clamp(2rem, 4vw, 3rem);
  color: #fff; line-height: 1.1; letter-spacing: -0.02em;
  margin-bottom: 1rem; position: relative; z-index: 1;
}
.cta-box p {
  color: rgba(255,255,255,0.75); font-size: 1rem; font-weight: 300;
  margin-bottom: 2.2rem; position: relative; z-index: 1;
}
.btn-cta-white {
  background: #fff; color: var(--coral);
  font-weight: 800; font-size: 0.9rem; letter-spacing: 0.02em;
  padding: 0.95rem 2.4rem; border-radius: 99px;
  border: none; cursor: pointer; text-decoration: none;
  display: inline-flex; align-items: center; gap: 0.5rem;
  position: relative; z-index: 1;
  box-shadow: 0 6px 24px rgba(0,0,0,0.15);
  transition: all 0.2s;
}
.btn-cta-white:hover { transform: translateY(-2px); box-shadow: 0 10px 32px rgba(0,0,0,0.2); }

/* ── FOOTER ─────────────────────────────────────────── */
footer {
  background: var(--bg2);
  border-top: 1px solid var(--border);
  padding: 4.5rem 0 2.5rem;
}
.footer-inner { max-width: 1180px; margin: 0 auto; padding: 0 2rem; }
.footer-grid {
  display: grid; grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 3rem; padding-bottom: 3rem;
  border-bottom: 1px solid var(--border);
  margin-bottom: 2.5rem;
}
.footer-brand .nav-logo { font-size: 1rem; margin-bottom: 0.8rem; }
.footer-brand p { font-size: 0.84rem; color: var(--ink3); line-height: 1.65; font-weight: 300; max-width: 240px; }
.footer-col h4 {
  font-size: 0.68rem; font-weight: 800;
  letter-spacing: 0.13em; text-transform: uppercase;
  color: var(--ink); margin-bottom: 1.1rem;
}
.footer-col ul { list-style: none; }
.footer-col ul li { margin-bottom: 0.55rem; }
.footer-col ul a {
  font-size: 0.85rem; color: var(--ink3);
  text-decoration: none; transition: color 0.2s; font-weight: 300;
}
.footer-col ul a:hover { color: var(--coral); }
.footer-bottom {
  display: flex; align-items: center; justify-content: space-between;
  font-size: 0.78rem; color: var(--ink3);
}
.footer-bottom a { color: var(--coral); text-decoration: none; }
.social-links { display: flex; gap: 0.7rem; }
.social-btn {
  width: 34px; height: 34px;
  background: var(--bg3);
  border: 1px solid var(--border);
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; font-size: 0.85rem; text-decoration: none;
  color: var(--ink2); transition: all 0.2s;
}
.social-btn:hover { background: var(--coral); color: #fff; border-color: var(--coral); transform: translateY(-2px); }

/* ── RESPONSIVE ─────────────────────────────────────── */
@media (max-width: 1024px) {
  .feat-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 880px) {
  .hero-inner { grid-template-columns: 1fr; text-align: center; }
  .hero-sub { margin: 0 auto 2.4rem; }
  .hero-actions { justify-content: center; }
  .hero-trust { justify-content: center; }
  .hero-visual { max-width: 420px; margin: 0 auto; }
  .steps-grid { grid-template-columns: 1fr; gap: 1rem; }
  .testi-grid { grid-template-columns: 1fr; }
  .footer-grid { grid-template-columns: 1fr 1fr; }
  .nav-links { display: none; }
}
@media (max-width: 600px) {
  .feat-grid { grid-template-columns: 1fr; }
  .footer-grid { grid-template-columns: 1fr; }
  .cta-box { padding: 3rem 1.5rem; }
}
`;

// ── Data ──────────────────────────────────────────────────────────────────────
const TICKER = [
  { name: "iPhone 15 Pro Max", price: "₦620K", change: "−4.2%", drop: true },
  { name: "MacBook Air M2", price: "₦890K", change: "−6.5%", drop: true },
  { name: "Samsung 65\" QLED", price: "₦450K", change: "+1.8%", drop: false },
  { name: "AirPods Pro 2", price: "₦78K", change: "−8.2%", drop: true },
  { name: "PS5 Console", price: "₦310K", change: "+0.9%", drop: false },
  { name: "Dyson V15", price: "₦185K", change: "−2.1%", drop: true },
  { name: "LG 55\" OLED", price: "₦380K", change: "−3.5%", drop: true },
  { name: "Surface Pro 9", price: "₦510K", change: "+2.2%", drop: false },
];

const STEPS = [
  { icon: "🔗", title: "Find a Product", desc: "Paste the URL of any Jumia product you want to track into our app — it takes just five seconds." },
  { icon: "🎯", title: "Set Your Target Price", desc: "Decide the price you're willing to pay, and we'll watch it for you 24/7 without lifting a finger." },
  { icon: "🔔", title: "Get Notified Instantly", desc: "Receive an instant alert via email the moment the price drops to your target. Buy it before it's gone." },
];

const FEATURES = [
  { icon: "📈", title: "Notification platform", desc: "Choose the platform where you want your notification to be sent.", num: "01" },
  { icon: "⚡", title: "Instant Alerts", desc: "Get email notifications as soon as a product hits your target price.", num: "02" },
  { icon: "🖥", title: "Tracking Dashboard", desc: "Keep an eye on multiple products at once from your personal dashboard.", num: "03" },
  { icon: "🧩", title: "Browser Extension", desc: "Add products to your track list directly from Jumia with our handy extension.", num: "04" },
];

const TESTIMONIALS = [
  {
    stars: 5,
    quote: "JumTrack is a game-changer! I saved ₦15,000 on a new phone I'd been watching for weeks. The alert came right on time.",
    name: "Adebayo S.", role: "Happy Shopper", initial: "A",
    img: "https://i.pravatar.cc/80?img=12",
  },
  {
    stars: 5,
    quote: "I use it for all my big purchases now. It's so simple to set up, and it actually works. Highly recommended for anyone who shops on Jumia.",
    name: "Chidinma O.", role: "Smart Buyer", initial: "C",
    // img: "https://i.pravatar.cc/80?img=47",
  },
  {
    stars: 5,
    quote: "I love the fact that I can choose the platform where I want my notification to be delivered, this prevent me from missing deals",
    name: "Musa I.", role: "Data-Driven Saver", initial: "M",
    img: "https://i.pravatar.cc/80?img=52",
  },
];

// ── Reveal hook ───────────────────────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// ── SVG Icons ─────────────────────────────────────────────────────────────────
const Logo = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>
);

// ── Component ─────────────────────────────────────────────────────────────────
export default function JumTrackLanding() {
  const [scrolled, setScrolled] = useState(false);
  useReveal();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <style>{CSS}</style>

      {/* ── NAV ── */}
      <nav className={scrolled ? "scrolled" : ""}>
        <div className="nav-inner">
          <a href="#" className="nav-logo">
            <Logo /> JumTrack
          </a>
          <ul className="nav-links">
            <li><a href="#features">Features</a></li>
            <li><a href="#how">How It Works</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
          </ul>
          <div className="nav-actions">
            <Link href="/signup" className="btn-signup">Sign Up</Link>
            <Link href="/login" className="btn-signup">Login</Link>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="hero" id="home">
        <div className="hero-blob-1" />
        <div className="hero-blob-2" />
        <div className="hero-inner">
          {/* Left */}
          <div className="hero-text">
            <div className="hero-badge">
              <span className="live-dot" /> Live price tracking
            </div>
            <h1 className="display hero-title">
              Never Miss a<br />
              <em>Jumia Deal</em><br />
              Again
            </h1>
            <p className="hero-sub">
              Track product prices and get notified instantly when they drop.
              Shop smarter, not harder — let JumTrack do the watching for you.
            </p>
            <div className="hero-actions">
              <a href="#cta" className="btn-primary">
                Track a Product
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </a>
              <a href="#how" className="btn-secondary">Learn More</a>
            </div>
            <div className="hero-trust">
              {/* <div className="trust-avatars">
                {["A", "C", "M", "B"].map((l, i) => (
                  <div key={i} className="trust-avatar">
                    <img src={`https://i.pravatar.cc/40?img=${10 + i * 7}`} alt={l}
                      onError={e => { e.target.style.display = 'none'; e.target.parentNode.textContent = l; }} />
                  </div>
                ))}
              </div> */}
              <div>
                <div className="trust-stars">★★★★★</div>
                <div>Trusted by <strong>12,000+</strong> Nigerian shoppers</div>
              </div>
            </div>
          </div>

          {/* Right — Chart Card */}
          <div className="hero-visual">
            {/* <div className="float-card card-alert">
              <div className="float-label">Alert Triggered</div>
              <div className="float-val green">₦620,000 ↓</div>
              <div className="float-sub">iPhone 15 Pro Max · just now</div>
            </div> */}

            <div className="chart-card">
              <div className="chart-card-top">
                <div>
                  <div className="chart-card-title">iPhone 15 Pro Max · 90-day trend</div>
                  <div className="chart-price">₦620,000</div>
                </div>
                <span className="chart-change">↓ 4.2%</span>
              </div>
              <div className="chart-svg-wrap">
                <svg viewBox="0 0 500 180" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#F05A28" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#F05A28" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path className="chart-area-path"
                    d="M0,140 C40,130 60,120 100,110 C140,100 160,125 200,115 C240,105 260,80 300,70 C340,60 360,85 400,65 C440,45 470,30 500,20 L500,180 L0,180 Z" />
                  <path className="chart-line-path"
                    d="M0,140 C40,130 60,120 100,110 C140,100 160,125 200,115 C240,105 260,80 300,70 C340,60 360,85 400,65 C440,45 470,30 500,20" />
                  {/* Grid lines */}
                  {[40, 80, 120, 160].map((y, i) => (
                    <line key={i} x1="0" y1={y} x2="500" y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                  ))}
                  <circle cx="500" cy="20" r="5" fill="#F05A28" />
                  <circle cx="500" cy="20" r="10" fill="rgba(240,90,40,0.2)" />
                </svg>
              </div>
              <div className="chart-card-bottom">
                {/* <span className="chart-label">Jan 2025</span> */}
                {/* <div className="chart-pill">
                  <span style={{ width: 6, height: 6, background: 'var(--coral)', borderRadius: '50%', display: 'inline-block' }} />
                  Target: ₦600,000
                </div> */}
                {/* <span className="chart-label">Mar 2025</span> */}
              </div>
            </div>

            <div className="float-card card-save">
              <div className="float-label">Alert Triggered</div>
              <div className="float-val green">₦620,000 ↓</div>
              <div className="float-sub">iPhone 15 Pro Max · just now</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TICKER ── */}
      <div className="marquee-section" aria-hidden="true">
        <div className="marquee-track">
          {[...TICKER, ...TICKER].map((item, i) => (
            <div className="marquee-item" key={i}>
              <span className="marquee-dot" />
              <span className="name">{item.name}</span>
              <span>{item.price}</span>
              <span className={item.drop ? "drop" : "rise"}>{item.change}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <section className="hiw-section" id="how">
        <div className="section-inner">
          <div className="section-header reveal">
            <div className="section-eyebrow" style={{ justifyContent: 'center' }}>The Process</div>
            <h2 className="section-title">How It Works</h2>
            <p className="section-sub">
              Start saving in just three simple steps. It's quick, easy, and surprisingly effective.
            </p>
          </div>
          <div className="steps-grid">
            {STEPS.map((step, i) => (
              <div className="step-card reveal" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="step-num">0{i + 1}</div>
                <div className="step-icon-wrap">{step.icon}</div>
                <h3>{i + 1}. {step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="features-section" id="features">
        <div className="section-inner">
          <div className="section-header reveal">
            <div className="section-eyebrow" style={{ justifyContent: 'center' }}>What You Get</div>
            <h2 className="section-title">All The Features You Need</h2>
            <p className="section-sub">
              JumTrack is packed with powerful tools to help you shop smarter and save more on Jumia.
            </p>
          </div>
          <div className="feat-grid reveal" style={{ transitionDelay: "0.1s" }}>
            {FEATURES.map((f, i) => (
              <div className="feat-card" key={i} data-num={f.num}>
                <div className="feat-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="testi-section" id="testimonials">
        <div className="section-inner">
          <div className="section-header reveal">
            <div className="section-eyebrow" style={{ justifyContent: 'center' }}>Social Proof</div>
            <h2 className="section-title">What Our Users Say</h2>
            <p className="section-sub">
              We've helped thousands of shoppers save money. Here's what they think.
            </p>
          </div>
          <div className="testi-grid">
            {TESTIMONIALS.map((t, i) => (
              <div className="testi-card reveal" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="testi-stars">{"★".repeat(t.stars)}</div>
                <p className="testi-quote">{t.quote}</p>
                <div className="testi-author">
                  {/* <div className="testi-avatar">
                    <img src={t.img} alt={t.name}
                      onError={e => { e.target.style.display = 'none'; e.target.parentNode.textContent = t.initial; }} />
                  </div> */}
                  <div>
                    <div className="testi-name">{t.name}</div>
                    {/* <div className="testi-role">{t.role}</div> */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section" id="cta">
        <div className="section-inner">
          <div className="cta-box reveal">
            <h2>Ready to Stop Overpaying?</h2>
            <p>Join smart shoppers tracking prices on Jumia right now.</p>
            <a href="#" className="btn-cta-white">
              Get Started — It's Free
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <div className="footer-inner">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#" className="nav-logo"><Logo /> JumTrack</a>
              <p>Shop smarter, not harder. Automated price tracking for Jumia Nigeria.</p>
            </div>
            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#how">How It Works</a></li>
                <li><a href="#testimonials">Testimonials</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Legal</h4>
              <ul>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Social Media</h4>
              <div className="social-links" style={{ marginTop: "0.2rem" }}>
                <a href="#" className="social-btn" aria-label="Facebook">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>
                </a>
                <a href="#" className="social-btn" aria-label="Twitter">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" /></svg>
                </a>
                <a href="#" className="social-btn" aria-label="Instagram">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2025 JumTrack. All rights reserved.</span>
            <span>Built with ❤️ in <a href="#">Nigeria</a></span>
          </div>
        </div>
      </footer>
    </>
  );
}
