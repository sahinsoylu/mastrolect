# Mastrolect — Design System (DESIGN.en.md)

> English version of the design system for the **Mastrolect GVS neurostimulation device**
> landing page. Feed this to a design AI (v0, Lovable, Galileo, Relume, etc.).
> All color / font / numeric values are **exact and authoritative**.
>
> **One-line style:** Light, warm, "fresh editorial tech" — cream canvas, solid
> white cards, mint + coral accents, characterful grotesque display type.

---

## 1. Overview

- **Product:** A clinical-grade **Galvanic Vestibular Stimulation (GVS)** device
  that stimulates the vestibular nerve via behind-the-ear electrodes.
- **Platform:** Marketing landing page. React + Vite + Tailwind v4.
- **Signature interaction:** A 3D device — as the user scrolls, the camera
  automatically flies to / zooms into each part and highlights it in sequence.
- **Copy language:** Turkish (TR). All visible text is written in Turkish.
- **Feel:** Premium medical-tech — trustworthy but warm, airy and optimistic
> (never "cold/clinical").

### ❌ Anti-patterns (do NOT use)
The design deliberately avoids the "generic AI frontend" look:
- No dark / black theme (this is a light theme).
- No glassmorphism / backdrop-blur surfaces everywhere.
- No generic SaaS gradients (indigo→purple, cyan→blue).
- No heavy neon glow or neon gradient text.
- No cramped layouts — use negative space generously.

---

## 2. Brand Personality

| Trait         | Meaning                                        |
| ------------- | ---------------------------------------------- |
| Precise       | Microampere-level, clinical accuracy           |
| Trustworthy   | Safety first; calm and clear                   |
| Airy          | Light colors, breathing room, refreshing       |
| Premium       | Soft shadows, hairline borders, fine detail    |
| Human         | Warm cream, characterful typography            |

**Tone:** Confident but understated. Short, crisp sentences. Claims backed by
numbers. Engineering-led, never "miracle" language.

---

## 3. Color Palette

### 3.1 Neutrals (surfaces & text)
| Token    | Hex       | Usage                                |
| -------- | --------- | ------------------------------------ |
| `cream`  | `#F4F0E6` | Page background (base canvas)        |
| `sand`   | `#ECE4D2` | Deeper warm section backgrounds      |
| `paper`  | `#FFFFFF` | Card surfaces                        |
| `ink`    | `#23202B` | Headings, strong text                |
| `ink2`   | `#6A6478` | Body / secondary text                |
| `line`   | `#E4DDCC` | Hairline borders                     |

### 3.2 Brand colors
| Token        | Hex       | Role                                   |
| ------------ | --------- | -------------------------------------- |
| `mint`       | `#0E9F7E` | **Primary brand** (accents, icons)     |
| `mintdeep`   | `#0A7D63` | Dark text on mint / link hover         |
| `mintsoft`   | `#E3F3EE` | Mint tint (chip, panel bg)             |
| `coral`      | `#FF6A3D` | **Energy / CTA** (buttons, strong CTA) |
| `coraldeep`  | `#E8542B` | Dark text on coral / values            |
| `coralsoft`  | `#FFE7DD` | Coral tint                             |
| `amber`      | `#F4B740` | Warm accent (3rd)                      |
| `ambersoft`  | `#FDF0CF` | Amber tint                             |
| `peri`       | `#6E7BF5` | Cool accent (4th, rare)                |
| `perisoft`   | `#E7E9FF` | Periwinkle tint                        |

### 3.3 Per-part identity colors
Each product part has its own identity color. UI chrome stays mint/coral;
part colors appear only in part-related places (3D highlight, card title,
progress rail, tag).

| Part            | Hex       |
| --------------- | --------- |
| Electrodes      | `#22D3EE` |
| Main Controller | `#818CF8` |
| Power & Battery | `#34D399` |
| Wireless        | `#38BDF8` |
| Safety Sensors  | `#FBBF24` |
| Ergonomic Band  | `#FB7185` |

### Color rules
- **Background:** always `cream` (sections can deepen slightly with `sand/60`).
- **Cards:** `paper` (#FFF) + `1px solid line` + soft shadow.
- **Text:** headings `ink`, body `ink2`. Colored text only in small areas
  (values `mintdeep`, CTA `coral`).
- **Opacity:** use colors with opacity — `bg-mint/15`, `border-coral/40`.
- **Contrast:** on `coral` / `mint` fills, text is always `#FFFFFF`.

---

## 4. Typography

| Role      | Family                  | Weights         |
| --------- | ----------------------- | --------------- |
| Display   | **Bricolage Grotesque** | 600/700/800     |
| Body/Sans | **Plus Jakarta Sans**   | 400/500/600/700 |
| Mono      | **JetBrains Mono**      | 400/500/600     |

> Loaded via Google Fonts in `index.html`. Bricolage Grotesque uses its `opsz`
> (optical-size) axis for headings.

### Type scale
| Element    | Class                                  | Notes                                  |
| ---------- | -------------------------------------- | -------------------------------------- |
| Hero H1    | `text-4xl sm:text-5xl lg:text-6xl`     | 800, `tracking-tight`, `leading-[1.04]`|
| Section H2 | `text-3xl sm:text-4xl md:text-[2.7rem]`| 800, `leading-[1.08]`, `tracking-tight`|
| Card H3    | `text-lg`                              | 800                                    |
| Body       | `text-base sm:text-lg`                 | 400/500, `ink2`, `leading-relaxed`     |
| Mono label | `text-[10px] / text-[11px]`            | `uppercase`, `tracking-[0.18em]`, 600  |
| Stat       | `text-xl sm:text-2xl`                  | 800                                    |

**Emphasis techniques:**
- `.text-gradient` → mint gradient word (`#0A7D63 → #14A37F → #0E9F7E`).
- `.mark-coral` → coral word with a thick coral underline mark.

---

## 5. Surfaces, Borders & Shadows

**Rule:** No glass/blur. Solid surfaces + hairline border + soft shadow.

- **Card (`.card`):** `background:#FFF; border:1px solid #E4DDCC;`
- **Radii:**
  - Button / chip / input / tag → `rounded-full`
  - Card → `rounded-2xl` (16px)
  - Hero / CTA panels → `rounded-[2rem]` (32px)
- **Shadows:**
  - `.shadow-soft` → `0 14px 34px -22px rgba(35,32,43,0.28)` (cards)
  - `.shadow-soft-lg` → `0 34px 70px -34px rgba(35,32,43,0.38)` (big panels)
  - `.shadow-lift` → `0 22px 48px -26px rgba(35,32,43,0.42)` (hover)
- **Texture:** `.bg-dots` → very faint dot grid (`rgba(35,32,43,0.12)`, 22px),
  usually masked to fade at edges.
- **Ambiance:** low-opacity (`/10–/15`) color "blobs" for a soft warm wash —
  background ambiance only, never a prominent blur effect.

---

## 6. Layout & Spacing

- **Container:** `max-w-7xl` (1280px), `px-4 sm:px-6`, centered.
- **Vertical rhythm:** sections `py-20 sm:py-28`.
- **Grid:** `lg:grid-cols-12` (interactive section 3/6/3; features 3 cols).
- **Mobile:** single column; horizontal scroll rows or vertical stacks.
- **Navbar:** `fixed top-0`, transparent → `.card` + `shadow-soft` on scroll.
- **Spacing:** generous; `gap-4` between cards, ample breath between sections.

---

## 7. Components

### Buttons
- **Primary (CTA):** `bg-coral`, `text-white`, `rounded-full`, `font-bold`,
  `shadow-soft`, hover `scale-[1.04]`.
- **Secondary:** `bg-paper`, `border-line`, `text-ink`, hover mint border/text.
- Buttons with icons: arrow icon `translate-x-1` on hover.

### Eyebrow / Chip
`rounded-full`, `border-mint/30`, `bg-mintsoft`, `text-mintdeep`, mono,
`uppercase tracking-[0.18em]`, with a pulsing mint dot on the left.

### Card (feature / spec / step)
`.card rounded-2xl p-5/6 shadow-soft`. Icon box: `rounded-2xl border`, color
tint `/14` bg + `color` icon. Title `ink`, body `ink2`.
Hover: `-translate-y-1` + `shadow-lift`.

### Stat box
`.card rounded-2xl px-3 py-4`. Value `font-display text-2xl 800 ink`, sub-label
`text-[11px] ink2`.

### Signal scope (waveform)
Cream bg (`#FBF9F3`) + faint grid lines. SVG sine wave, stroke gradient
mint→coral. A thin `bg-coral` scanning line glides left→right (with glow).
2×2 mono parameter cells on the right.

### Progress rail (scroll)
Vertical, left edge; active part = long accent-colored bar (+ glow), others
short gray. Active part label appears beside it.

### 3D ActiveTag
Rounded label floating above the active part: `bg-paper/90`, `border accent`,
`shadow-soft`, accent dot on the left.

---

## 8. 3D Viewer

**Stack:** `@react-three/fiber` + `@react-three/drei` + `three.js`.
**Model:** procedural placeholder (dark glossy ear-pods + flexible silicone
band + central controller hub). The user can drop their own `.glb` via
`config.ts` → `MODEL.path`.

### Materials
- Pod body: `#0B0F1C`, `metalness 0.88`, `roughness 0.32` → glossy black.
- Cap/gloss: `#11172A`, `metalness 0.95`, `roughness 0.22`.
- Band: dark silicone `#0A0D16`, `metalness 0.5`, `roughness 0.6`.
- Part accents: emissive, each part's identity color; `emissiveIntensity`
  rises smoothly when active (pulse).

### Lighting & Environment
- `ambientLight 0.75`; `hemisphereLight` white→`#D8CDB4`.
- Key directional `2.1` white; rim directional `1.2` **mint**.
- Point lights: **coral** + **periwinkle**.
- **Environment (studio):** bright, background `#EFECE3`; Lightformers in
  white / mint / coral → the dark device reflects them and looks premium.
- **ContactShadows:** soft, `opacity 0.18–0.20`, `color #23202B`.

### Camera & interaction
- **Hero:** `OrbitControls` + `autoRotate` (slow), zoom disabled, drag to rotate.
- **Scroll story:** the camera interpolates between per-part "shots" derived
  from part positions (`CAMERA_ZOOM = 2.0`, smoothstep easing). Between parts
  the camera arcs **over** the model (never clips through it). The active part
  is softly highlighted.

---

## 9. Motion

- **Reveal:** framer-motion `whileInView` — `opacity 0→1`, `y 26→0`, `0.7s`,
  ease `[0.22,1,0.36,1]`, `once: true`. Cards stagger via `delay`.
- **Hover:** cards `-translate-y-1` + `shadow-lift`.
- **CSS keyframes:** `floaty`, `aurora` (color blob drift), `marquee`,
  `pulseDot` (mint), `ringPing` (tag ring).
- **Restraint:** motion is subtle and short — never "disco".

---

## 10. Page Anatomy

1. **Navbar** — fixed, transparent→card.
2. **Hero** — left copy + CTA + 4 stats; right rotating 3D device.
3. **Interactive Tour (Scroll Story)** `#kesfet` — scroll to zoom into parts.
4. **Technology** `#teknoloji` — 4 steps + live waveform.
5. **Features** `#ozellikler` — 6 cards (icon colors cycle mint/coral/amber/peri).
6. **Specs** `#spesifikasyon` — 2 technical tables.
7. **CTA** `#iletisim` — email capture.
8. **Footer** — brand + link columns + legal note.

---

## 11. Tone of Voice (TR copy)

- **Language:** Turkish. Modern web Turkish (no archaic forms).
- Short "blurb" (one-line summary) + 1–3 sentence "description".
- Spec labels are short, uppercase mono: `Malzeme`, `Çözünürlük`.
- Precise values: `±2 mA`, `16-bit`, `320 mAh Li-Po`, `< 5 ms`.
- Avoid hype; use engineering & safety language.

---

## 12. Do's & Don'ts

✅ **Do**
- Use cream bg, solid white cards, mint + coral accents.
- Lots of white space, hairline borders, soft shadows.
- Bricolage Grotesque for headings; Plus Jakarta Sans for body.
- Show the 3D in a bright studio, dark device as contrast.

❌ **Don't**
- No dark theme, glassmorphism/blur, or generic indigo-cyan gradients.
- No neon glow or rainbow color chaos (UI chrome limited to 2 main colors).
- Don't cramp headings — keep wide `leading` and `tracking-tight`.

---

## 13. Quick Token Reference (copy-paste)

```css
/* Colors */
--cream:#F4F0E6; --sand:#ECE4D2; --paper:#FFFFFF;
--ink:#23202B;   --ink2:#6A6478; --line:#E4DDCC;
--mint:#0E9F7E;  --mintdeep:#0A7D63; --mintsoft:#E3F3EE;
--coral:#FF6A3D; --coraldeep:#E8542B; --coralsoft:#FFE7DD;
--amber:#F4B740; --peri:#6E7BF5;

/* Fonts */
--font-display:"Bricolage Grotesque";
--font-sans:"Plus Jakarta Sans";
--font-mono:"JetBrains Mono";
```

---

## 14. File structure (relevant)

```
src/
├─ data/
│  ├─ config.ts      # MODEL.path (your .glb), CAMERA_ZOOM
│  └─ parts.ts       # FEATURES + part colors/positions (HEART OF THE SYSTEM)
├─ components/
│  ├─ three/
│  │  ├─ DeviceModel.tsx   # 3D model (placeholder / your model)
│  │  └─ DeviceCanvas.tsx  # Hero canvas + lighting/environment
│  ├─ ScrollStory.tsx      # Scroll-driven tour + camera
│  ├─ Hero.tsx  Navbar.tsx  sections.tsx  ui.tsx  icons.tsx
└─ index.css        # @theme tokens, surfaces, animations
```

> **Note:** To add a feature/part, just append a block to `src/data/parts.ts` —
> menu, card, counter and camera update automatically. To use your own 3D model,
> drop `public/model.glb` and set `config.ts`.

---

## 15. Ready-to-use prompt (paste into a design AI)

> "Build a product landing page strictly following this design system: a **light
> cream background** (#F4F0E6), **solid white cards** (no blur), hairline borders
> (#E4DDCC) and soft shadows. Brand colors are **mint #0E9F7E** + **coral
> #FF6A3D**. Headings in **Bricolage Grotesque** (800, tracking-tight), body in
> **Plus Jakarta Sans**, labels in **JetBrains Mono** (uppercase, tracked).
> Buttons are `rounded-full`; CTAs are coral with white text. Generous white
> space, airy layout, restrained animations. **Do not** use a dark theme,
> glassmorphism, or indigo/cyan gradients. The product is a clinical-grade GVS
> neurostimulation device; the page centers on an interactive 3D model that
> auto-zooms into each part as the user scrolls. Modern and premium."
