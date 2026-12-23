# DESIGN.md — Minimalism + Flat Design 2.0 (Warm Terracotta Edition)

## Overview

A calm, tactile, content-first UI system for the **Notes App** (React + TypeScript + Zustand + TanStack Router + Tailwind CSS), combining Minimalist restraint with Flat Design 2.0 elevation cues. Built around warm paper-toned light surfaces, deep charcoal dark surfaces, and a signature terracotta accent (`#C85A32`), with strict AI-antislop guardrails to prevent generic, template-like layouts.

## Tokens (YAML)

```yaml
design_system:
  name: warm-minimal-flat-2
  modes: [light, dark]
  styling: tailwind-css

  colors:
    brand:
      accent_primary: "#C85A32" # Signature Terracotta
      accent_primary_hover: "#B04A25" # Light mode hover
      accent_primary_dark: "#D96B43" # Dark mode adjusted for contrast
      accent_subtle_light: "rgba(200, 90, 50, 0.10)"
      accent_subtle_dark: "rgba(217, 107, 67, 0.14)"

    light:
      background: "#FAF8F5"
      surface: "#FFFFFF"
      surface_subtle: "#F2EFE9"
      text_primary: "#24211E"
      text_secondary: "#666058"
      text_muted: "#948C82"
      border: "#E6E1D8"
      border_strong: "#D1C9BC"
      focus_ring: "#C85A32"

    dark:
      background: "#181715"
      surface: "#211F1C"
      surface_subtle: "#2A2723"
      text_primary: "#EAE6DF"
      text_secondary: "#A69F95"
      text_muted: "#736D65"
      border: "#332F2A"
      border_strong: "#47423B"
      focus_ring: "#D96B43"

    semantic:
      success_light: "#2E6F40"
      success_dark: "#4E9A63"
      warning_light: "#B87314"
      warning_dark: "#E0962D"
      danger_light: "#B8332A"
      danger_dark: "#E05A50"

  typography:
    font_sans: "Inter, system-ui, -apple-system, sans-serif"
    font_mono: "JetBrains Mono, ui-monospace, monospace"
    scale:
      xs: "0.75rem" # 12px
      sm: "0.875rem" # 14px
      base: "1rem" # 16px
      lg: "1.125rem" # 18px
      xl: "1.375rem" # 22px
      2xl: "1.875rem" # 30px
    line_height_body: 1.6
    line_height_heading: 1.25
    letter_spacing_heading: "-0.02em"

  radii:
    sm: "6px"
    md: "10px"
    lg: "14px"
    pill: "9999px"

  spacing:
    unit: "4px"
    card_padding: "20px"
    section_gap: "32px"
    grid_gutter: "16px"

  layout:
    max_width_app: "72rem" # max-w-6xl
    reading_measure: "65ch" # max-w-2xl / 65ch-72ch for NoteDetailPage

  elevation:
    light:
      flat_border: "0 0 0 1px #E6E1D8"
      subtle_lift: "0 1px 2px rgba(36, 33, 30, 0.05), 0 4px 12px rgba(36, 33, 30, 0.04)"
      popover: "0 8px 24px rgba(36, 33, 30, 0.09)"
    dark:
      flat_border: "0 0 0 1px #332F2A"
      subtle_lift: "0 2px 6px rgba(0, 0, 0, 0.35), 0 0 0 1px #3D3832"
      popover: "0 10px 28px rgba(0, 0, 0, 0.55), 0 0 0 1px #47423B"

  motion:
    duration_fast: "140ms"
    duration_base: "200ms"
    easing: "cubic-bezier(0.2, 0, 0, 1)"
```
