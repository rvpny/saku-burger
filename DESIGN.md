---
name: Saku Burger
description: Smash burger jujur di Kemang, dikemas seperti sachet foil yang disobek.
colors:
  foil: "#D9D6CE"
  foil-deep: "#C8C4BA"
  paper: "#F5F1E6"
  ink: "#1C1A17"
  ink-soft: "#4A463D"
  chili: "#D2372B"
  chili-deep: "#AD2A20"
  mustard: "#E3A91B"
  pickle: "#4D6B3A"
  line: "#BDB6A6"
typography:
  display:
    fontFamily: "Anton, sans-serif"
    fontSize: "10.75rem"
    fontWeight: 400
    lineHeight: 0.76
    letterSpacing: "0em"
  headline:
    fontFamily: "Anton, sans-serif"
    fontSize: "4.8rem"
    fontWeight: 400
    lineHeight: 0.9
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Spline Sans Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    letterSpacing: "0.2em"
rounded:
  sm: "4px"
  md: "5px"
  lg: "6px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "34px"
  gutter: "44px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "12px 30px 12px 52px"
  button-tab:
    textColor: "{colors.ink}"
    padding: "4px 0"
  card-sachet:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "16px"
  input-field:
    backgroundColor: "{colors.paper}"
    rounded: "0px"
    padding: "10px 14px"
  stamp:
    textColor: "{colors.chili}"
    rounded: "0px"
    padding: "3px 9px"
---

# Design System: Saku Burger

## Overview

**Creative North Star: "The Tear-Open Sachet"**

Saku Burger looks like a snack packet someone printed in one colour run and then crimped shut: foil ground, a red label field, heavy ink rules, monospaced batch codes, and stamps that look pressed by hand. The interface is flat print, not glossy app chrome. Every surface reads as paper, foil, or ink; depth comes from one object sitting on another, not from gradients or glass.

The voice is a Kemang burger counter: Indonesian, direct, a little dry. Type is loud in display (Anton at poster scale) and quiet in mono (Spline Sans Mono for anything a cash register would print). Density is high in the hero packet, then relaxes into roomy section grids.

**Key Characteristics:**
- Foil-textured page ground, never flat white.
- 3–5px solid ink rules and borders on every object.
- Red label fields with paper type; mustard and pickle as ink accents.
- Uppercase display type, monospaced micro-labels, stamps and barcodes.
- Slight rotations and crimped edges: objects are physical, printed, imperfect.

## Colors

A four-ink print palette on foil: red, mustard, pickle, and black, each doing one job.

### Primary
- **Chili Red** (#D2372B): the packet label field, active nav tab, stamps, CTA misregistration plate, error tone. The loudest surface in any view.
- **Chili Deep** (#AD2A20): pressed/hover state of red, never used as a background at scale.

### Secondary
- **Mustard** (#E3A91B): ticker type on ink, the perforated CTA stub, the reservation section field, selected chips, focus highlights.
- **Pickle Green** (#4D6B3A): lettuce, one sachet variant, success notices, secondary status.

### Neutral
- **Foil** (#D9D6CE): the page ground, always carrying the diagonal crinkle texture.
- **Foil Deep** (#C8C4BA): pressed foil, dividers on foil.
- **Paper** (#F5F1E6): labels, plates, cards, input fields, type on ink or red.
- **Ink** (#1C1A17): all primary type, borders, the ticker strip, dark sections.
- **Ink Soft** (#4A463D): secondary body copy and metadata.
- **Line** (#BDB6A6): dashed and dotted rules inside paper surfaces.

### Named Rules
**The Foil Ground Rule.** The page field is always crinkled foil (#D9D6CE with the 115° stripe texture). Never a flat white or cream page.

**The Four-Ink Rule.** Red, mustard, pickle and ink are the only inks. Tints happen through paper and foil, never through opacity-washed new hues.

## Typography

**Display Font:** Anton (self-hosted, with sans-serif fallback)
**Body Font:** Archivo (self-hosted, with system-ui fallback)
**Label/Mono Font:** Spline Sans Mono (self-hosted, with ui-monospace fallback)

**Character:** A condensed poster face for shouting, a workhorse grotesque for reading, and a receipt mono for all the small print. The pairing is a burger wrapper: big printed name, small printed facts.

### Hierarchy
- **Display** (400, clamp 4rem–10.75rem, 0.76): hero headline and section openers; uppercase, tight leading, often two lines.
- **Headline** (400, clamp 2.6rem–4.8rem, 0.9): section titles that are not the hero.
- **Title** (400, 1.8–2rem, 0.86–1): card and component names.
- **Body** (400, 0.875–1rem, 1.5–1.6): Indonesian copy, max ~65ch.
- **Label** (400–700, 10–11px, 0.08–0.28em, uppercase): batch codes, prices, status, nav micro-copy, stamps.

### Named Rules
**The Receipt Rule.** Anything that would be printed on a receipt (price, batch, stock, time, phone) is set in the mono face, uppercase, with tracked-out letters.

## Layout

A 1440px canvas with 24px mobile and 40px desktop gutters. The home hero is a fixed composition on a percentage scaffold taken from the approved comp: the packet spans 34px to 1406px from y128 to y804, its red label field is 330px tall, the tear strip crosses at 352px, the burger sits at x70 y398 at 640px wide, the facts column starts at x946 y430, the mini rack sits 44px above the packet bottom, and the address line 24px above the page bottom.

At 768px and below the hero leaves the fixed frame and becomes a normal-flow stacked packet: text, burger, price, CTA, then a 2×2 mini rack. Content sections use `max-w-[1440px]` with `px-6 md:px-10`, separated by 5px ink rules. The packet geometry is fluid via percentages, so 1280–1600px keeps the same first viewport.

## Elevation & Depth

Print-flat with physical lift. Objects are sheets of paper or foil stacked on other sheets: depth comes from a sparse offset shadow with real blur (packet 10/16/26 at 30%, sachet 6/10/18 at 32%, drawers 10/16/26 at 35%) plus a solid red misregistration plate behind the primary CTA. Zero-blur hard offset shadows are retired; they read as neobrutalist costume rather than print.

### Shadow Vocabulary
- **lift-packet** (`10px 16px 26px rgba(28,26,23,0.30)`): the hero packet and large paper panels.
- **lift-sachet** (`6px 10px 18px rgba(27,25,22,0.32)`): product cards and small paper objects.
- **lift-drawer** (`10px 16px 26px rgba(28,26,23,0.35)`): cart, chat, admin dialogs.
- **misregistration** (`::after solid #D2372B translated 6px 6px`): the primary CTA only, as a print plate offset rather than a shadow.

### Named Rules
**The One-Lift Rule.** A surface gets at most one shadow. If it already has an ink border, the shadow only establishes that it sits above the page.

## Shapes

Sharp rectangles and printed-paper geometry. Borders are 3px (components), 4px (drawer seams), or 5px (packet, hero plates). Corners are nearly square: sachet 5px, tabs 4px, packet 6px; the cart pocket and the tear notch are the only pills (8/16px and full round). Signature silhouettes are the crimped zigzag (packet top/bottom, tear strip) and the torn-paper clip-path. Objects sit at small angles: packet −0.7°, price 2.5°, notch 8°, stamps −2° to −6°.

## Components

### Buttons
- **Shape:** square ink block (0 radius), with a 24px perforated mustard stub on the left.
- **Primary:** ink field, paper display type (34px in the hero, clamp 1.2–2.1rem elsewhere), padding 12/30/12/52; a solid red plate sits 6px down-right behind it.
- **Hover / Focus:** the block lifts 2px and the red plate moves to 8px; focus is a 3px dashed chili outline at 3px offset.
- **Tab:** display type 18px uppercase, 4px transparent bottom border; hover mustard, active red with red type.

### Cards / Containers
- **Corner Style:** 5px (sachet), 6px (packet).
- **Background:** paper, mustard, pickle, or red variants; foil for drawers.
- **Shadow Strategy:** lift-sachet only.
- **Border:** 3px solid ink (5px on the hero packet).
- **Internal Padding:** 16–20px, with a crimped top and bottom edge on sachet-style cards.

### Inputs / Fields
- **Style:** paper field, 3px solid ink border, square corners, mono type.
- **Focus:** border switches to chili; no glow.
- **Error / Disabled:** red border with red helper text; disabled at 40% opacity.

### Navigation
- **Style:** a 38px ink ticker strip (mustard display type, continuous marquee) above an 86px foil-textured masthead. Wordmark is Anton 48px; nav items are display 18px uppercase with a 4px bottom rule. The pocket cart is a paper pill with an ink border. Mobile collapses to a hamburger and a stacked link sheet.

### Signature: The Packet Hero
The home hero is a single foil packet with a red label field, a torn paper strip, a dashed circular notch, the burger stack spilling out, a price plate, a facts block, the CTA, a four-tab sachet rack, and an address strip. Everything is positioned on the comp's percentage scaffold and rendered with the same ink-and-paper material as the rest of the site.

## Do's and Don'ts

### Do:
- **Do** keep the foil ground with its diagonal crinkle texture on every page.
- **Do** use 3–5px solid ink borders and uppercase mono micro-labels.
- **Do** draw burgers and packaging as flat print fills with ink outlines.
- **Do** rotate physical objects a little (−0.7°, 2.5°, 8°) so the page reads printed, not gridded.
- **Do** self-host the three fonts; no CDN display fallback may ever render.

### Don't:
- **Don't** use zero-blur hard offset shadows; use blur or a solid misregistration plate.
- **Don't** put a kicker or eyebrow line above a heading; let the heading carry it.
- **Don't** use pill-shaped cards, glassmorphism, or glossy gradient chrome.
- **Don't** introduce a fifth ink or a pastel tint outside the four-ink palette.
- **Don't** use a system display face as a fallback for the brand voice.
