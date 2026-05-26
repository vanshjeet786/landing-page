# Stance Health Design System

This design system defines the global styles, colors, and typography for the Stance Health UI.

## Typography
The main font family used is `Unbounded` for headers and distinctive text, and `Montserrat` (as a fallback or body text). The global CSS specifically targets headings to use `Unbounded` uppercase.
- Headers: `font-family: var(--font-unbounded), sans-serif; text-transform: uppercase;`

## Colors

These are the primary theme colors extracted from the Tailwind configuration:
- `lime`: #ddfe71
- `light-blue`: #addcec
- `navy`: #132644
- `near-black`: #2f2f32
- `light-grey`: #ececec
- `off-white`: #fbf9ed
- `orange`: #fe7833

## Global Styles
A few global utilities are heavily used:
- `.sharp-border`: `border-radius: 0 !important;` (Elements typically have sharp corners rather than rounded ones).
- Custom scrollbar styling (Track is navy, thumb is lime).

## Implementation Details
The application utilizes Tailwind classes extensively for layout. Elements often have a backdrop blur effect (`backdrop-blur-xl bg-white/5`), use borders with custom opacity (e.g., `border-lime/30` or `border-navy/30`), and include subtle scanlines or grid overlays as background textures. The overall feel is modern, athletic, and high-tech, focusing heavily on contrast between deep navy and bright lime.
