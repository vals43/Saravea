# 🎨 Visual Guide - SAKATIA Landing Page

Guide visuel des sections et design du site SAKATIA.

---

## 🎭 1. HERO SECTION

```
┌────────────────────────────────────────────────┐
│                                                │
│              [Background Image]               │
│            (Hero bag on ocean)                │
│                 ↓ Ken Burns Zoom              │
│                                                │
│         ╔════════════════════════════╗        │
│         ║                            ║        │
│         ║     SAKATIA (fade-in)     ║        │
│         ║                            ║        │
│         ║ Artisanal Luxury Woven   ║        │
│         ║  from Madagascar (delay)  ║        │
│         ║                            ║        │
│         ║  ┌─ DISCOVER ─────────┐   ║        │
│         ║  │ (hover: scale up)  │   ║        │
│         ║  └────────────────────┘   ║        │
│         ║                            ║        │
│         ╚════════════════════════════╝        │
│                                                │
│                    ↓ Scroll ↓                 │
│                  (bouncing anim)              │
│                                                │
└────────────────────────────────────────────────┘
```

**Animations:**
- Titre : Fade-in (0s → 1.2s)
- Sous-titre : Fade-in (0.3s → 1.5s)
- Bouton : Fade-in + Scale (0.6s → 1.8s)
- Fond : Ken Burns Zoom (infini)

---

## 📖 2. ABOUT SECTION - "Paroles Tissées"

```
┌────────────────────────────────────────────────┐
│                                                │
│  ┌─────────────────────────────────────────┐  │
│  │ Paroles Tissées (gold underline)        │  │
│  └─────────────────────────────────────────┘  │
│                                                │
│  ┌─────────────────────────────────────────┐  │
│  │                                         │  │
│  │     [Image Artisans]    │ In the heart │  │
│  │    (On-scroll reveal)   │ of Madagascar... │
│  │                         │              │  │
│  │                         │ We don't     │  │
│  │                         │ just make    │  │
│  │                         │ bags...      │  │
│  │                         │              │  │
│  │                         │ ┌─ LEARN ─┐ │  │
│  │                         │ │ STORY   │ │  │
│  │                         │ └─────────┘ │  │
│  │                         │              │  │
│  └─────────────────────────────────────────┘  │
│                                                │
└────────────────────────────────────────────────┘
```

**Layout:**
- Desktop: 2 colonnes (image left, text right offset)
- Mobile: Stack (image top, text bottom)

**Animations:**
- Image : Slide-left + Fade (0.2s delay)
- Texte : Slide-right + Fade (0.4s delay)
- Activé au scroll (Intersection Observer)

---

## 🖼️ 3. GALLERY SECTION - Collections

```
Desktop Layout (3 colonnes Masonry):

┌─────────────────────────────────────────────────┐
│ Collections (gold underline)                    │
├─────────────────────────────────────────────────┤
│                                                 │
│  ┌─────────┐  ┌──────────┐  ┌─────────┐        │
│  │         │  │          │  │         │        │
│  │ LILAIA  │  │ LILAIA   │  │VAHINALA │        │
│  │  (1/2)  │  │  (2/2)   │  │  (1/2)  │        │
│  │ 1x1     │  │ 1x2      │  │ 1x1     │        │
│  │         │  │          │  │         │        │
│  │Hover:   │  │ (taller) │  │Hover:   │        │
│  │ Scale   │  │          │  │ Scale   │        │
│  │ +Overlay│  │Hover:    │  │ +Overlay│        │
│  │         │  │ Scale    │  │         │        │
│  └─────────┘  │ +Overlay │  └─────────┘        │
│               │          │                      │
│               │          │  ┌─────────┐        │
│               │          │  │VAHINALA │        │
│               │          │  │  (2/2)  │        │
│               │          │  │ 1x1     │        │
│               │          │  │         │        │
│               │          │  │Hover:   │        │
│               │          │  │ Scale   │        │
│               └──────────┘  │ +Overlay│        │
│                             │         │        │
│                             └─────────┘        │
│                                                 │
│          View All Products (CTA Button)        │
└─────────────────────────────────────────────────┘

Mobile Layout (1 colonne):
┌──────────┐
│ LILAIA   │
├──────────┤
│ LILAIA   │
├──────────┤
│VAHINALA  │
├──────────┤
│VAHINALA  │
└──────────┘
```

**Hover Effect:**
```
Before Hover:
┌──────────────┐
│              │
│   IMAGE      │
│              │
└──────────────┘

On Hover:
┌──────────────┐
│ ╔──────────╗ │
│ ║ LILAIA   ║ │
│ ║ Timeless ║ │
│ ║ Elegance ║ │
│ ║          ║ │
│ ╚──────────╝ │ ← Dark overlay 60%
│   IMAGE      │
│              │
└──────────────┘
```

**Animations:**
- Items : Staggered scale-up (0.1s between each)
- Hover : Image scale 1.1 + Overlay fade-in
- Activation : Scroll intersection

---

## 🔗 4. FOOTER SECTION

```
┌────────────────────────────────────────────────┐
│                                                │
│  SAKATIA (Gold text)                           │
│  Ethical luxury crafted in Madagascar...       │
│                                                │
│  ┌─────────────┬──────────┬──────────┬─────┐  │
│  │Collections  │ Company  │ Follow   │Info │  │
│  ├─────────────┼──────────┼──────────┼─────┤  │
│  │ • LILAIA    │ • About  │ IG FB TW │     │  │
│  │ • VAHINALA  │ • Story  │ [boxes]  │Anta │  │
│  │ • Limited   │ • Sustai │          │-    │  │
│  │ • Customize │ • Contact│          │nana │  │
│  └─────────────┴──────────┴──────────┴─────┘  │
│                                                │
│  ─────────────────────────────────────────    │
│                                                │
│  © 2026 SAKATIA          [Links: Privacy,     │
│                          Terms, Cookie]       │
│                                                │
└────────────────────────────────────────────────┘
```

**Background:**
- Charcoal foncé (#1A1A1A)
- Texte Cream

**Hover Effects:**
- Links : Texte → Gold (#C5A059)
- Buttons : Rapid transition

---

## 🔴 5. FLOATING WHATSAPP BUTTON

```
Bottom-right corner (fixed position):

        ┌─ Chat with us (tooltip)
        ↓
    ┌─────────────┐
    │      ✓      │ ← WhatsApp Icon
    │   [Pulse]   │ ← Pulse animation (infinite)
    └─────────────┘
         ↑
    Gold color (#C5A059)
    Hover: scale 1.1
    Click: Opens WhatsApp
```

**Position:** 
- Bottom: 32px
- Right: 32px
- Fixed (stays visible while scrolling)

**Animations:**
- Fade-in: On page load (1s delay)
- Pulse: Border breathing effect (infinite)
- Hover: Scale 1.1
- Click: Scale 0.95 (active state)

---

## 🎨 Color Usage Across Page

```
┌──────────────────────────────────────┐
│       PALETTE COLOR DISTRIBUTION      │
├──────────────────────────────────────┤
│                                      │
│  CREAM (#FDFCF9)   ███████████ 60%  │
│  ├─ Hero background overlay         │
│  ├─ Main section backgrounds        │
│  └─ Text backgrounds                │
│                                      │
│  CHARCOAL (#1A1A1A)  ███████ 25%    │
│  ├─ Primary text                    │
│  ├─ Footer background               │
│  └─ Button hover state              │
│                                      │
│  GOLD (#C5A059)      █ 10%          │
│  ├─ Accent underlines               │
│  ├─ WhatsApp button                 │
│  ├─ Footer brand color              │
│  └─ Hover states                    │
│                                      │
│  GRAYS (Variants)    ███ 5%         │
│  ├─ Subtle text colors              │
│  └─ Dividers                        │
│                                      │
└──────────────────────────────────────┘
```

---

## 📱 Responsive Breakpoints

```
Mobile (320px - 640px)
┌──────────────────────┐
│   Hero              │
│   Full-width        │
│                     │
│   About             │
│   Stack vertical    │
│                     │
│   Gallery           │
│   1 column          │
│                     │
│   Footer            │
│   Single column     │
└──────────────────────┘

Tablet (641px - 1024px)
┌────────────────────────────────┐
│        Hero (still full)       │
│                                │
│   About - 2 cols               │
│   Image | Text                 │
│                                │
│   Gallery - 2 cols             │
│   ┌──────┬─────┐               │
│   │  1   │  2  │               │
│   ├──────┤    │               │
│   │  3   │ (2) │               │
│   └──────┴─────┘               │
│                                │
│   Footer - 2-col grid          │
└────────────────────────────────┘

Desktop (1025px+)
┌──────────────────────────────────┐
│          Hero (full)             │
│                                  │
│    About - 2 cols (max-width)    │
│    Image (left) | Text (right)   │
│                                  │
│    Gallery - 3 cols (Masonry)    │
│    ┌────┬─────┬────┐             │
│    │ 1  │  2  │ 3  │             │
│    │    ├─────┤    │             │
│    │    │(2x) │    │             │
│    └────┴─────┴────┘             │
│                                  │
│    Footer - 4 cols               │
│                                  │
└──────────────────────────────────┘
```

---

## 🎬 Animation Flow

```
Page Load Timeline:
═══════════════════════════════════════

0.0s ├─ Fade-in background
     │
0.2s ├─ Fade-in hero title
     │
0.5s ├─ Fade-in subtitle
     │
0.8s ├─ Fade-in button
     │
1.0s ├─ Ken Burns zoom starts (infinite)
     │  Scroll indicator bouncing starts
     │
On Scroll:
     ├─ About section: Image slide-left + Fade
     │
     ├─ About section: Text slide-right + Fade
     │
     ├─ Gallery items: Staggered scale-up (each 0.1s)
     │
     └─ Footer items: Fade-up on scroll

On Hover:
     ├─ Gallery images: Scale 1.1 + Overlay opacity
     │
     ├─ Buttons: Scale 1.05
     │
     ├─ Links: Color change to Gold
     │
     └─ WhatsApp button: Scale 1.1 + Pulse faster
```

---

## 🎯 Interactive Elements

```
CLICKABLE ELEMENTS:
┌──────────────────────────────────┐
│ Element         │ Action         │
├──────────────────────────────────┤
│ Hero Button     │ Scroll to About│
│ Learn Button    │ Scroll to Story│
│ View Products   │ Scroll to Shop │
│ Footer Links    │ External links │
│ Social Icons    │ Open Instagram │
│ WhatsApp Button │ Open WhatsApp  │
└──────────────────────────────────┘
```

---

## 🌗 Dark Mode (Optional Future Feature)

```
Possible Dark Variant:
┌─────────────────────────────────┐
│ Background: #0A0A0A (very dark) │
│ Text: #F5F5F5 (off-white)       │
│ Accent: #FFD700 (brighter gold) │
└─────────────────────────────────┘

Currently: Light only (can add toggle)
```

---

## 📐 Spacing Reference

```
Vertical Spacing:
├─ Hero height: 100vh (full screen)
├─ Section padding: py-32 (mobile) → py-48 (desktop)
├─ Between sections: gap-20
├─ Inside sections: gap-6 to gap-12
└─ Text line-height: 1.625 (relaxed)

Horizontal Spacing:
├─ Page padding: px-6 (mobile) → px-12 (desktop)
├─ Max-width: 1280px
├─ Between cols: gap-12 to gap-20
└─ Button padding: px-10 py-3 to px-12 py-4
```

---

## 🎭 Typography Hierarchy

```
Size Scale (px):
┌─────────────────────┐
│ H1: 72-96px        │ Hero
├─────────────────────┤
│ H2: 48-72px        │ Sections
├─────────────────────┤
│ H3: 30-36px        │ Subsections
├─────────────────────┤
│ Body: 16-20px      │ Text
├─────────────────────┤
│ Small: 12-14px     │ Labels
└─────────────────────┘

Weight:
├─ H1-H3: Bold (700)
├─ Strong: Semibold (600)
├─ Normal: Regular (400)
└─ Small: Regular (400)
```

---

## 🔍 Visual Hierarchy

```
Most Important (High Contrast)
     ↓
  Hero Title
  (Large, light text on dark bg)
     ↓
  Section Titles
  (Large, dark text on light bg)
     ↓
  Body Text
  (Medium size, readable)
     ↓
  Captions & Labels
  (Small size, muted color)
     ↓
  Least Important (Low Contrast)
```

---

## ✨ Visual Polish

```
Rounded Corners: None (sharp, modern)
Shadows: Minimal (elevation via spacing)
Borders: Subtle (2px on buttons, 1px dividers)
Opacity: Subtle transitions (0.1s - 0.6s)
Easing: Ease-out (natural motion)
```

---

## 📱 Mobile-First Design

```
Starting Point: Mobile optimizations
├─ Readable font sizes
├─ Touch-friendly buttons (40px+ tap targets)
├─ Single column layout
├─ Optimized images
└─ Minimal scrolling friction

Enhanced For: Larger screens
├─ Multi-column layouts
├─ Side-by-side content
├─ Larger imagery
└─ More spacing
```

---

## 🎯 Visual Consistency

```
Maintained Across All Pages:
├─ Color palette (cream, charcoal, gold)
├─ Typography (Cormorant + Montserrat)
├─ Spacing scale (multiples of 4px)
├─ Button styles (border & background)
├─ Animation style (ease-out, smooth)
├─ Hover states (scale 1.05 standard)
└─ Border radius (0px - sharp luxury)
```

---

**Visual Guide Complete!**

For more details, see:
- PROJECT.md (Architecture)
- CUSTOMIZE.md (How to modify)
- QUICKSTART.md (Getting started)

---

*Made with design precision for SAKATIA ✨*
