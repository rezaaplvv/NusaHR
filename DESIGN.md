# DESIGN.md: NusaHR Executive Forest & Warm Ivory

**Design Read:** Modern executive office HRIS web application for PT Nusantara Digital Solusi (HRD, division managers, and employees), crafted with a deep botanical-slate command sidebar, warm ivory work canvas, elevated cards, a high-contrast dark focal command panel, and warm amber primary accents.

**Dial:** `ENERGY 2 / RHYTHM 3 / MOTION 2`

## Rationale (R-31: One-Line Reasons)
- **Color Palette (R-01, R-25, R-29):** Deep Forest Emerald (`#0C231E`) anchors the navigation rail and primary focal command card so the work canvas in Warm Ivory (`#F5F4EF`) feels calm and tactile; Emerald (`#0F766E` / `#059669`) expresses organizational stability, and Warm Amber (`#B45309` light with white text at 5.02:1 AA / `#F59E0B` dark with `#07120F` ink at 9.8:1 AAA) marks the single focal primary CTA.
- **Typography (R-06):** `Fraunces` optical serif brings editorial warmth and executive character to display titles; `Plus Jakarta Sans` delivers crisp modern legibility for Indonesian UI labels and tables; `JetBrains Mono` with `tabular-nums` keeps live timestamps, NIP codes, and counts vertically aligned.
- **Layout & Rhythm (R-05, R-14):** Full-height split-screen authentication, dark executive command hero paired with a live Recharts role-distribution visualization on the Dashboard, interactive role-filter cards on User Management, and a profile banner on Account settings so every screen reflects its operational decision.
- **Elevation & Radius (R-10, R-11, R-12):** Soft layered shadows (`0 1px 2px` + `0 8px 24px -12px`) lift primary content cards slightly above the warm ivory canvas; `rounded-2xl` (16px) for primary containers, `rounded-xl` (12px) for inputs/buttons, and `rounded-md` (6px) for status chips create clear shape hierarchy.
- **Motif & Visual Craft (R-04, R-07, R-23):** Subtle architectural contour arcs inside dark focal headers evoke the Nusantara brand mark without generic dot grids; domain-matched custom SVG icons carry uniform 1.75px strokes; brand logo uses a crafted geometric emblem + wordmark and user avatars use role-coded initials.
- **Motion (R-19):** `MOTION 2` subtle 8px entrance transitions (`280ms cubic-bezier(0.22, 1, 0.36, 1)`), smooth hover lifts, and modal transitions, with full `prefers-reduced-motion: reduce` support and zero endless loops.
- **Themes (R-21, R-34):** Warm Ivory Light default for daytime office work paired with a deep Obsidian-Pine Dark mode toggle persisted in `localStorage`.
