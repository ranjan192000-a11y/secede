# Seoceed Landing Page — Project Context

## What This Project Is
A premium lead sheet sales landing page for "Seoceed" brand.
Sells verified contact/lead lists for different business industries.

## Tech Stack
- Pure HTML + CSS + JavaScript (no framework)
- Three.js r128 (CDN) — antigravity particle hero animation
- Google Fonts: Orbitron + Rajdhani
- Files: index.html / css/styles.css / js/app.js

## File Structure
landing page/
├── index.html          — main page, all sections
├── css/styles.css      — all styles, CSS variables
├── js/app.js           — Three.js + all interactivity
├── seoseed-dark.png    — dark logo (used in navbar + footer)
└── seoseed.png         — original logo

## Design Theme
- Dark navy background: #0A0F1E
- Gold accent: #FFD700
- Cyan accent: #00F5FF
- Glassmorphism cards
- Fonts: Orbitron (headings) + Rajdhani (body)

## Sections in Order
1. Navbar (sticky, blur on scroll, hamburger mobile)
2. Hero (Three.js canvas behind, stats counter)
3. Trust Bar
4. Industries Grid (12 cards)
5. How It Works (3 steps)
6. Sample Data Table (blurred rows)
7. ~~Pricing~~ REMOVED — price is discussed per inquiry
8. Testimonials (auto carousel)
9. FAQ (accordion)
10. Contact Form (#leadForm) → sends to Google Sheets
11. Footer

## Google Sheets Integration
- Form id: leadForm
- Fields: name, email, phone, industry, package, message
- Sheet URL in app.js: SHEET_URL variable at bottom
- Uses Google Apps Script doPost() webhook

## Pending / TODO
- Pricing section removed — will add custom quote per domain
- Need to test form submission end to end
- Mobile hamburger menu needs testing
- Logo images need to be linked correctly