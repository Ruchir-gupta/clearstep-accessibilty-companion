# ClearStep — Private Cognitive, Visual & Motor Autonomy Companion

**ClearStep** is a 100% browser-local, WCAG 2.2 AAA-aligned accessibility web application that helps people with **dyslexia, ADHD, low vision, cognitive fatigue, aging-related reading barriers, or motor impairments** independently read, understand, and act on high-stakes real-world documents — without sending private medical, legal, civic, or academic files to external servers.

## Why ClearStep?
Millions of people lose privacy and autonomy whenever they receive complex hospital discharge instructions, utility notices, lease rules, or school accommodation plans because dense jargon and visual clutter force them to ask others for help. ClearStep solves this directly on-device.

## Core Accessibility & Assistive Features
- **100% On-Device Privacy Engine:** Deterministic local NLP simplification runs entirely in the browser with zero tracking, zero telemetry, and zero required API keys (plus an optional in-memory BYOK Gemini mode).
- **Plain-Language Action Breakdown:** Converts dense documents into 4 structured sections — *In Plain Words*, *Deadlines & Key Numbers*, *Interactive Action Checklist*, and *Domain-Specific Red-Flag Warnings* — with live Flesch-Kincaid Grade Level reduction.
- **Interactive Jargon Decoder & Side-by-Side Compare:** Highlights complex terms (including inflected/plural forms) with everyday meanings, phonetics, real-life examples, spoken definitions, and an *Original vs. Plain* comparison view.
- **Dyslexia, ADHD & Low-Vision Comfort Dock:** 5 verified WCAG 2.2 AAA contrast themes (*Dyslexia Cream*, *Clean Daylight*, *Midnight Focus*, *Low-Vision High Contrast*, *Colorblind-Safe Calm*), typography spacing sliders, *Bionic Focus Anchors*, *ADHD Reading Focus Ruler*, and *Reduced Motion* support.
- **1-Button Switch-Access Mode (Motor Autonomy):** Auto-scanning high-contrast focus frame with configurable scan speed (`1.5s`–`4.0s`) and single-switch trigger (`Spacebar` / `Enter` / full-width tap bar) plus optional voice commands.
- **Synchronized Read-Aloud TTS & Live WCAG 2.2 AAA Self-Audit:** Sentence-highlighted speech synthesis with voice/speed controls, live luminance contrast ratio calculation `(L1 + 0.05) / (L2 + 0.05)`, runtime DOM landmark verification, 1-click clipboard copy, and print-ready action sheets.

## Tech Stack
- **Frontend:** React, TypeScript, Tailwind CSS, Vite
- **Accessibility & Web APIs:** WCAG 2.2 AAA Luminance Math, Semantic HTML5 & ARIA Live Regions, Web Speech Synthesis API, Web Speech Recognition API, LocalStorage, Print Media Stylesheets

## Run Locally
```bash
npm install
npm run dev
