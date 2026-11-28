# Nirmal Rathnayaka — Midnight Navy & Interactive 3D Hero Redesign

A complete visual and motion overhaul transitioning the portfolio from harsh black-and-lime to a comfortable deep midnight-navy palette with soft cyan and sky-blue accents, anchored by a curtain-reveal intro, an interactive Three.js 3D glass centerpiece in the hero, and a vertical Bento showcase with staggered blur-to-sharp and 3D tilt scroll reveals.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> Your confirmed redesign preferences are captured below. Approve this plan to begin replacing the palette, hero entrance, and project scroll animations.

- **Confirmed Color Theme**: **Deep Midnight Navy** (`#080D19`) with elevated navy-slate cards (`#101B2E`), crisp alabaster white text (`#EEF3FB`), soft slate body copy (`#AAB7CA`), and **Soft Cyan (`#67E8F9`) / Sky Blue (`#38BDF8`)** accents.
- **Confirmed Hero Entrance**: **Animated Intro Curtain** transitioning into an **Interactive 3D Floating Glass Centerpiece** (powered by Three.js PBR glass & machined metallic rings) alongside your kinetic hero typography and 3D-tilting portrait.
- **Confirmed Project & Timeline Scroll Layout**: **Vertical Bento Grid** replacing the horizontal scroll lock, paired with staggered **blur-to-sharp**, **scale**, and **3D tilt** scroll-triggered entrance animations across all project cards and timeline entries.

---

## 1. Overview & Core Concept

- **What It Does**: Eliminates visual fatigue from the previous stark black/neon-lime palette and resolves the empty hero feel by greeting visitors with a choreographed entrance curtain, a live interactive 3D glass-and-metal gyroscope sculpture reacting to pointer movement, and fluid vertical scroll storytelling.
- **Target Audience / Persona**: Industrial automation leads, engineering internship recruiters, and business collaborators on desktop and mobile devices.
- **Key Value**: Delivers the tactile, experimental studio polish of `junkbranding.com` while preserving the calm, eye-friendly midnight-navy identity of your original portfolio and effortless vertical scrolling on every screen size.

---

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Intro Curtain to 3D Kinetic Hero**: Upon page load, a crisp midnight-navy intro curtain sweeps upward smoothly to reveal the hero stage. Visitors immediately see the floating 3D transmissive glass & anodized-metal sculpture gently orbiting behind/beside your portrait and bold masked display headline, responding smoothly to pointer movement with exponential damping.
  2. **Natural Vertical Scroll Storytelling**: Scrolling down moves the top reading progress bar and passes through dual velocity-reactive cyan/sky marquees, sticky narrative headers, and **02. Expertise** cards that enter with staggered blur-to-sharp reveals.
  3. **Vertical Bento Work Grid & Spec Modals**: In **03. Selected Work**, discipline filter tabs (*All Work*, *Embedded & IoT*, *PLC & SCADA*, *PCB Design*) dynamically filter a responsive 2-column Bento grid (with your featured IoT Medicine Dispenser spanning wide). Each card rises into view with staggered blur-clear + 3D tilt entrance and opens the full technical modal on click.
  4. **Staggered Timeline, Ventures & Contact**: **04. Journey** and **05. Ventures** animate row-by-row on scroll, followed by academic references and one-tap copyable contact actions.

- **Visual Identity & Theme**:
  - *Aesthetic Direction*: Deep-space studio minimalism—smooth atmospheric navy depth, crisp optical glass accents, subtle radial surface lighting, and tactile 3D motion.
  - *Color Palette & Mood* (60-30-10 Budget):
    - **60% Dominant Canvas**: Deep Midnight Navy (`#080D19` `--background`) and Midnight Surface (`#0B1221`).
    - **30% Structural Surfaces**: Navy Slate (`#101B2E` `--surface`) with soft hairline borders (`rgba(148, 163, 184, 0.16)`), Alabaster (`#EEF3FB`), and Slate Grey (`#AAB7CA`).
    - **10% Focal Accent**: Soft Cyan (`#67E8F9`) and Sky Blue (`#38BDF8`), with deep navy ink (`#07111E`) on primary cyan-to-sky CTA buttons for strong WCAG AA/AAA readability.
  - *Typography & Hierarchy*: Retains `Archivo` display headings, `DM Sans` readable prose, and `JetBrains Mono` (`tabular-nums`) for technical indices and years.
  - *WebGL Rendering Hygiene*: No CSS `backdrop-filter` elements layered directly over the Three.js WebGL `<canvas>`, clean `RoomEnvironment` PBR reflections, `ACESFilmicToneMapping`, and automatic software-WebGL graceful scaling.

- **Interactive Feedback & Motion**:
  - **Intro Curtain**: Fast, non-blocking ~850ms entrance curtain (automatically skipped if `prefers-reduced-motion` is enabled).
  - **3D Centerpiece**: Composite multi-part `THREE.Group` (outer optical glass torus ring, inner machined brushed-alloy gimbal rings, central faceted prism core, and precision orbital nodes) reacting smoothly to pointer position via frame-rate independent exponential damping.
  - **Scroll-Triggered Bento & Timeline Reveals**: Staggered `opacity`, `y`, `rotateX`, and `filter: blur()` transitions settling cleanly via `cubic-bezier(0.16, 1, 0.3, 1)`.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Vertical Bento Grid vs. Horizontal Scroll Hijack**
  - *Chosen Approach*: Replace the pinned horizontal scroll reel with an asymmetric Vertical Bento Grid featuring staggered blur-to-sharp and 3D tilt reveals.
  - *Why*: Vertical Bento browsing eliminates scroll-distance traps when filtering categories, matches mobile scrolling naturally, and showcases the featured IoT Medicine Dispenser alongside schematic cards in a single glance.
  - *Alternatives Considered*: Keeping the horizontal track was passed over per your preference for natural vertical Bento scanning.

- **Decision 2: Procedural Three.js Glass Sculpture vs. Static 2D Hero Canvas**
  - *Chosen Approach*: Mount a dedicated Three.js WebGL scene rendering a multi-part optical-glass & brushed-metal gyroscope centerpiece with studio PBR lighting and `RoomEnvironment`.
  - *Why*: Directly resolves the empty/flat hero feel with real 3D specular refractions, depth, and interactive pointer responsiveness without external 3D file dependencies that could fail to load.

- **Decision 3: Comfortable Midnight Navy + Soft Cyan/Sky Palette**
  - *Chosen Approach*: Harmonize all surfaces, reading progress bar, custom cursor, SVG technical schematics, and modals onto `#080D19` / `#101B2E` / `#67E8F9` / `#38BDF8`.
  - *Why*: Eliminates the harsh black-and-lime contrast while staying modern, technical, and cohesive with your original portfolio's visual DNA.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Component Diagram**:

```text
┌──────────────────────────────────────────────────────────────────────────┐
│                 Intro Curtain Overlay (Initial Reveal)                   │
└────────────────────────────────────┬─────────────────────────────────────┘
                                     ▼
┌──────────────────────────────────────────────────────────────────────────┐
│           Reading Progress Bar + Magnetic Cursor + 3-Zone Header         │
└───────┬────────────────────────────┬─────────────────────────────┬───────┘
        │                            │                             │
        ▼                            ▼                             ▼
┌───────────────────┐    ┌───────────────────────┐     ┌───────────────────┐
│  3D Hero Stage    │    │  Vertical Bento Grid  │     │ Kinetic Nav Drawer│
│ (Three.js Glass   │    │ (Staggered Blur-Clear │     │ & Project Detail  │
│  Centerpiece +    │    │  & 3D Tilt Cards +    │     │ Modals (Specs,    │
│  3D Portrait)     │    │  SVG Schematics)      │     │  Prev/Next Cycle) │
└───────────────────┘    └───────────────────────┘     └───────────────────┘
```

- **Data Model & State**:
  - Reuses the existing typed portfolio dataset (profile, 6 projects, education/experience timelines, Nimata Holdings ventures, references, and contact channels) with zero content loss.
  - Component-local state for intro curtain completion (`introDone`), `isMenuOpen`, `activeCategory`, `selectedProjectId`, and `copiedKey`.
  - Isolated `useRef` WebGL container for Three.js with one-time mount initialization, proper geometry/material/renderer disposal on unmount, and zero React re-renders inside the 60fps animation loop.

- **Interactive Component & State Mapping**:
  - **Intro Curtain**: Animates upward automatically after mount and marks `introDone = true` (unmounting cleanly so it never blocks pointer events).
  - **Three.js Hero Stage**: Tracks pointer coordinates into ref-backed target angles, smoothly interpolated with exponential damping (`1 - Math.exp(-k * dt)`) and throttled cleanly on software WebGL contexts.
  - **Bento Filter Tabs & Cards**: Clicking a filter tab updates `activeCategory` and smoothly animates matching Bento cards; clicking any card opens the midnight-navy `ProjectModal`.
