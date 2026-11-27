---
name: AUREUS STUDIOS
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#444748'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f1f1f1'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#735a36'
  on-secondary: '#ffffff'
  secondary-container: '#fddaac'
  on-secondary-container: '#785e39'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1d1b1a'
  on-tertiary-container: '#868381'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#ffddb0'
  secondary-fixed-dim: '#e2c195'
  on-secondary-fixed: '#281800'
  on-secondary-fixed-variant: '#594320'
  tertiary-fixed: '#e6e1df'
  tertiary-fixed-dim: '#cac6c3'
  on-tertiary-fixed: '#1d1b1a'
  on-tertiary-fixed-variant: '#484645'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 60px
    letterSpacing: 0.08em
  display-lg-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: 0.06em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 46px
    letterSpacing: 0.06em
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: 0.05em
  headline-md:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 34px
    letterSpacing: 0.05em
  headline-sm:
    fontFamily: Montserrat
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: 0.04em
  title-lg:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 22px
    letterSpacing: 0.04em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
    letterSpacing: 0.01em
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: 0.01em
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: 0.02em
  label-lg:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.08em
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 2rem
  space-xl: 4rem
---

## Brand & Style

AUREUS STUDIOS is a luxury streetwear and contemporary men's fashion e-commerce destination built around an editorial, minimalist, and high-fashion aesthetic. The target audience is style-conscious men who value architectural tailoring, limited-edition streetwear, and curated seasonal collections. The interface should evoke quiet confidence, gallery-like precision, and tactile luxury—letting garment photography and silhouettes command attention without visual clutter.

This design system combines **Minimalism** with **High-Contrast Editorial** discipline:
- **Generous Whitespace:** Expansive crisp white canvases frame editorial lookbooks and product imagery like a contemporary art gallery.
- **Architectural Precision:** Sharp, zero-radius geometry and strict grid alignment reinforce a tailored, modern sensibility.
- **Restrained Accentuation:** Warm beige-gold accents appear sparingly for editorial highlights, active states, and premium badges, while obsidian black anchors primary actions and typography.

## Colors

The palette is anchored in high-contrast monochrome with a single warm metallic accent, operating exclusively in **light mode** to preserve the crisp editorial canvas:

- **Canvas (`#FFFFFF`):** Pure white primary background for all pages, lookbook spreads, and product detail views.
- **Primary (`#111111`):** Obsidian black for primary CTAs, editorial headlines, active navigation indicators, and high-contrast borders.
- **Secondary / Accent (`#C8A97E`):** Warm beige-gold reserved for subtle luxury accents, limited-edition tags, active selection highlights, and editorial callouts.
- **Surface (`#F5F5F5`):** Light grey neutral surface for product card backgrounds, secondary containers, and subtle section separation.
- **Body Text (`#333333`):** Deep charcoal for comfortable, legible product descriptions, sizing notes, and editorial copy.
- **Muted Metadata (`#757575`):** Medium grey for secondary product metadata such as SKU numbers, fabric composition, and timestamps.

## Typography

Typography pairs bold, geometric **Montserrat** uppercase headlines with ultra-clean **Inter** for body copy and product metadata:

- **Editorial Headlines (`Montserrat`):** Always set in uppercase with generous letter-spacing (`0.04em` to `0.08em`) to create an authoritative, fashion-magazine presence. On mobile viewports, `display-lg` and `headline-lg` step down to `display-lg-mobile` and `headline-lg-mobile` to preserve breathing room.
- **Product & Editorial Body (`Inter`):** Neutral, highly legible proportions at `14px`–`16px` with relaxed line heights (`22px`–`26px`) for effortless reading of garment details, care instructions, and brand stories.
- **Metadata & Labels (`Inter`):** Compact uppercase labels (`label-lg`, `label-sm`) with wide tracking (`0.08em`–`0.1em`) for prices, size selectors, category tags, and navigation links.

## Layout & Spacing

This design system uses a **12-column fluid grid** with generous outer margins to maintain an airy, editorial cadence across all screen sizes:

- **Desktop (`>= 1024px`):** 12-column fluid grid with `1.5rem` (`24px`) gutters and `3rem` (`48px`) outer canvas margins. Product grids typically span 3 or 4 columns per item; editorial lookbook spreads span 6 or 12 columns.
- **Tablet (`768px - 1023px`):** 8-column fluid grid with `1.5rem` gutters and `2rem` outer margins. Product grids reflow to 2 or 3 columns.
- **Mobile (`< 768px`):** 4-column fluid grid with `1rem` (`16px`) gutters and `1.25rem` (`20px`) outer margins. Product grids display 2 columns for catalog browsing or 1 full-width column for editorial features.
- **Vertical Rhythm:** Use `space-xl` (`4rem`) between major editorial sections, `space-lg` (`2rem`) between content blocks, and `space-md` (`1rem`) or `space-sm` (`0.5rem`) for tight product metadata stacks.

## Elevation & Depth

Hierarchy is achieved through **tonal layers** and **low-contrast hairline outlines** rather than drop shadows:

- **Flat Architectural Plane:** Surfaces sit flush against the `#FFFFFF` canvas. Avoid ambient shadows on cards, buttons, or modals.
- **Tonal Separation:** Product imagery and secondary modules rest on `#F5F5F5` surfaces to gently separate them from the pure white background.
- **Hairline Borders:** Use `1px` solid `#E5E5E5` dividers and ghost borders to define structural grid lines, size matrices, and input fields. Active or focused states sharpen to `1px` solid `#111111`.
- **Overlays:** Drawers, mega-menus, and quick-view modals use a crisp `#FFFFFF` surface with a `1px` `#E5E5E5` border and a subtle `#111111` backdrop scrim at `40%` opacity.

## Shapes

This design system enforces **sharp (`0px`)** geometry across every UI element. Buttons, product cards, input fields, badges, and modal containers all feature crisp 90-degree corners. This uncompromising rectilinearity mirrors architectural tailoring and reinforces the minimalist, high-fashion editorial identity.

## Components

- **Buttons:** Sharp `0px` corners with uppercase `label-lg` typography. Primary buttons use `#111111` fill with `#FFFFFF` text; hover transitions invert or shift to `#333333`. Secondary buttons use a `1px` `#111111` outline on `#FFFFFF` with `#111111` text.
- **Product Cards:** Edge-to-edge garment photography on a `#F5F5F5` surface, followed by `space-sm` vertical spacing, uppercase `title-lg` product name, and `body-md` price. No drop shadows or borders around the card itself.
- **Chips & Size Selectors:** Square or rectangular `0px` tiles with `1px` `#E5E5E5` borders. Selected states switch to `#111111` fill with `#FFFFFF` text, or a `#C8A97E` accent border for limited-edition variants.
- **Input Fields:** Minimalist `0px` containers with `1px` `#E5E5E5` bottom or full borders, `body-md` input text, and uppercase `label-sm` floating or stacked labels. Focus state transitions the border to `#111111`.
- **Checkboxes & Radio Buttons:** Sharp `0px` squares (or `1px` bordered boxes) that fill with `#111111` and a crisp `#FFFFFF` indicator when selected.
- **Lists & Navigation:** Clean horizontal or vertical lists separated by `1px` `#E5E5E5` hairlines, using `label-lg` uppercase text with subtle `#C8A97E` active underlines.
- **Editorial Lookbook Banners:** Full-bleed or 12-column photography paired with high-contrast `display-lg` uppercase headlines and a single underlined or outlined CTA.