---
name: CheckoutLink System
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#3d4a42'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#6d7a72'
  outline-variant: '#bccac0'
  surface-tint: '#006c4a'
  primary: '#006948'
  on-primary: '#ffffff'
  primary-container: '#00855d'
  on-primary-container: '#f5fff7'
  inverse-primary: '#68dba9'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#9b3e3b'
  on-tertiary: '#ffffff'
  tertiary-container: '#ba5551'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#85f8c4'
  primary-fixed-dim: '#68dba9'
  on-primary-fixed: '#002114'
  on-primary-fixed-variant: '#005137'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#ffdad7'
  tertiary-fixed-dim: '#ffb3ae'
  on-tertiary-fixed: '#410004'
  on-tertiary-fixed-variant: '#7f2928'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 28px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-padding-mobile: 16px
  container-padding-desktop: 24px
  stack-gap-sm: 12px
  stack-gap-md: 24px
  form-element-gap: 20px
---

## Brand & Style

The design system is anchored in **Minimalism** and **Corporate Modern** aesthetics, specifically optimized for high-conversion transaction environments. The goal is to eliminate friction and foster absolute trust during the final moments of a purchase.

The visual language is "Quietly Professional." It avoids the loud marketing tactics of e-commerce storefronts, instead adopting the persona of a reliable utility—like a well-organized digital bank or a premium courier service. For the Indonesian market, this translates to a UI that feels "Resmi" (official) and "Mudah" (easy), reducing the cognitive load for mobile-first users who value speed and clarity.

Key attributes:
- **Clarity over Decoration:** Every element serves a functional purpose.
- **Visual Breathability:** Generous white space to prevent "checkout anxiety."
- **Institutional Trust:** Use of structured grids and precise alignment to signal security.

## Colors

The palette is intentionally restrained to keep the user focused on the transaction.

- **Primary (Emerald 600):** Used exclusively for the final call-to-action (CTA) and success states. This color is associated with "Safe to Go" and financial growth, providing a positive reinforcement for the "Bayar Sekarang" (Pay Now) action.
- **Secondary (Slate 900):** Reserved for high-level headings and primary text to ensure maximum legibility.
- **Neutral (Slate 50):** The primary background color. It provides a soft, non-glare canvas that differentiates the white "cards" or "containers" of the form.
- **Functional Grays:** A range of mid-tone grays is used for borders (Slate 200) and placeholder text (Slate 400), maintaining a low-contrast environment that only "pops" where interaction is required.

## Typography

This design system utilizes **Inter** for all roles. Inter’s tall x-height and systematic design make it exceptionally readable on low-to-mid range mobile devices common in the Indonesian market.

**Hierarchy Rules:**
- **Labels (Label-md):** Used for form field descriptors. These are slightly bolder to ensure they aren't missed, but use a subtle color to keep them secondary to the user's input.
- **Inputs:** User input should always use `body-lg` to ensure the text is large enough to prevent iOS auto-zoom on focus.
- **Microcopy:** Use `label-sm` for helpful hints like "Pajak sudah termasuk" (Tax included) or "Data terenkripsi" (Data encrypted).
- **Line Heights:** Generous line heights (1.5x for body) are used to create a "breathable" text flow, reducing the visual density of long forms.

## Layout & Spacing

The layout follows a **Single-Column Fluid Grid** for mobile and a **Fixed-Width Centered Container** (max-width: 480px) for desktop. This "Linear Checkout" model forces a singular path to completion.

- **Spacing Rhythm:** Based on an 8px baseline. 
- **The "Section" Logic:** Content is grouped into logical sections (e.g., *Informasi Pengiriman*, *Metode Pembayaran*). Each section is separated by `stack-gap-md` (24px).
- **Mobile Comfort:** A minimum horizontal padding of 16px ensures that interactive elements do not hug the screen edges. 
- **Touch Targets:** All interactive elements maintain a minimum height of 48px to accommodate comfortable thumb-tapping on the go.

## Elevation & Depth

To maintain a "lightweight" feel, this design system avoids heavy drop shadows and instead uses **Tonal Layers** and **Low-Contrast Outlines**.

- **Surface Strategy:** The primary background uses `neutral_color_hex` (Slate 50). All form sections are contained within white cards (`#FFFFFF`) to create a subtle "lift" without needing a shadow.
- **Borders:** Containers use a 1px solid border (Slate 200). 
- **Interactive Focus:** When a form field is active, it transitions from a Slate border to the Primary Emerald border with a subtle 4px outer glow (using the primary color at 10% opacity) to signify the "Active" state.
- **Flat Depth:** Depth is achieved by contrast—placing high-white containers against a soft gray backdrop—rather than simulated light sources.

## Shapes

The shape language is "Friendly Professional." 

- **Radius:** A standard radius of **8px (0.5rem)** is applied to all input fields, buttons, and container cards. This strikes a balance between the clinical feel of sharp corners and the overly-casual feel of pill shapes.
- **Nested Corners:** If a small element (like a checkbox) sits inside a larger container, the inner element should have a slightly smaller radius (4px) to maintain visual harmony.
- **Buttons:** Use the standard 8px radius. Full-width buttons are preferred on mobile to provide a massive, easy-to-hit target.

## Components

### Buttons
- **Primary:** Emerald background, White text. Bold weight. Used for "Bayar Sekarang" or "Lanjut ke Pembayaran."
- **Secondary:** Transparent background, Emerald border and text. Used for "Kembali" or "Ubah Pesanan."

### Form Fields (Inputs)
- **Label:** `label-md` in Slate 700, placed above the input.
- **Input Area:** 48px height, Slate 200 border, white background.
- **Active State:** Border changes to Emerald 600 with a subtle glow.
- **Error State:** Border changes to Red 600. Error message in `label-sm` appears below.

### Order Summary Card (Ringkasan Pesanan)
- A sticky or pinned container at the bottom of the mobile view or top-right of desktop.
- Uses a slightly different background tint (Slate 100) to separate "Summary" from "Action."
- Total price should use `headline-md` for immediate visibility.

### Payment Method Selection
- Listed as a vertical stack of "Radio Cards."
- Each card contains the provider logo (e.g., GoPay, OVO, Virtual Account), a clear name, and a hidden radio input that highlights the card's border to Emerald when selected.

### Microcopy (Indonesian Context)
- **Primary CTA:** "Bayar Sekarang"
- **Placeholders:** "Contoh: Budi Santoso"
- **Empty States:** "Belum ada barang di keranjang"
- **Success:** "Pembayaran Berhasil!"