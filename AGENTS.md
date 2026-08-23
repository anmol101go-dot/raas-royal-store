// app/AGENTS.md
# Raas Royal Creation — Development Status & Architecture Guide

## Overview
Raas Royal Creation is a high-end, luxury e-commerce platform curated by Rekha & Sangeeta. It features a cinematic, atmospheric UI utilizing a **Royal Burgundy** (`#420D13`) and **Antique Gold** (`#D4AF37`) aesthetic with deep background gradients and glassmorphism.

---

## Architecture & Page Structure

### 1. Landing Page (`app/page.tsx`)
* **Purpose:** Immersive welcome portal featuring a full-screen dynamic image grid background showing bridal models, lehengas, and traditional wear with atmospheric vignette overlays.
* **Features:** 
  * Majestic branding with Devanagari typography (`रास`).
  * Direct action buttons to enter the collection or book a private consultation.
  * Quick links to primary apparel categories.

### 2. Collection Page (`app/collection/page.tsx`)
* **Purpose:** Comprehensive e-commerce catalog featuring filterable traditional, western, and fusion couture.
* **Features:**
  * Interactive category filter pills (`All`, `Indian-suits`, `Kurti Sets`, `Lehenga`, `Sarees`, `Anarkali`, `Western`, `Indo-western`, `Accessories`).
  * Product grid with pricing, hover zoom transitions, direct **"Add to Bag"** buttons, and quick links to custom tailoring.
  * Cinematic Runway Reels & Craftsmanship showcase section with inline SVG Instagram links pointing to official studio diaries.

### 3. Bespoke Consultation Portal (`app/bespoke/page.tsx`)
* **Purpose:** Private master atelier appointment request portal for custom bridal trousseau curation.
* **Features:**
  * Full interactive intake form capturing client details, phone numbers, ensemble interest, expected event dates, and custom design preferences.
  * Dynamic success confirmation view upon form submission.

### 4. Shopping Bag / Cart (`app/cart/page.tsx`)
* **Purpose:** Integrated checkout bag and summary workflow.
* **Features:**
  * Itemized product list with live quantity adjustment and item removal controls.
  * Promo code logic (`RAASROYAL` / `BRIDAL`) supporting instant discount deductions.
  * Transparent subtotal and complimentary handcrafting/shipping breakdown.

---

## Global Components & Styling

* **Header (`app/components/LuxuryHeader.tsx`) & Footer (`app/components/LuxuryFooter.tsx`):** Consistent atmospheric navigation with responsive layouts, brand seals, and direct route linkages.
* **Tailwind CSS (`app/globals.css`):** Configured with Tailwind v4 `@import "tailwindcss";`, custom scrollbar styling, smooth scrolling behavior, and luxury gold text shimmer keyframe animations.
* **Root Layout (`app/layout.tsx`):** Wraps all application routes with global metadata, dark-mode body styles, and persistent footer integration.