---
name: Waqit
description: A clear path from a business identity to a booked appointment.
colors:
  primary: "#024C4D"
  on-primary: "#FFFFFF"
  secondary: "#01D3B2"
  on-secondary: "#063534"
  accent: "#0B6664"
  background: "#F6F9F8"
  foreground: "#163536"
  card: "#FFFFFF"
  muted: "#EAF1EF"
  muted-foreground: "#526869"
  border: "#D4E0DD"
  focus: "#008F7D"
typography:
  display:
    fontFamily: "Almarai, Tahoma, sans-serif"
    fontSize: "clamp(42px, 5.25vw, 68px)"
    fontWeight: 800
    lineHeight: 1.39
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Almarai, Tahoma, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 2
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "64px"
---

# Design System: Waqit

## Overview

**Creative North Star: “One clear door to every appointment.”**

Waqit gives each business an independent website shaped around its identity, then carries the customer from that introduction into a real booking journey. The page presents those three connected parts in a familiar SaaS order: explain the offer, show a product preview, describe the management tools, then make contact easy.

The supplied Waqit mark sets the visual voice. Deep teal carries structure and trust; turquoise marks the active choice and primary action. Almarai keeps Arabic headings and controls in one clear voice. Product previews use a neutral sample business and are labelled as illustrative. Interface chrome stays conventional so the business identity remains the most distinctive part.

### Key Characteristics

- Arabic first and right to left.
- Calm, spacious, and direct.
- Teal structure with turquoise action cues.
- Specific product proof through HTML and CSS previews.
- Clear separation between confirmed product details and illustrative data.

## Colors

Waqit’s logo colors anchor the palette: deep teal for persistent structure and bright turquoise for moments requiring attention.

### Primary

- **Waqit Teal** (#024C4D): Main navigation, dark brand surfaces, headings, and the visual frame around product previews.
- **Appointment Turquoise** (#01D3B2): Primary contact action and selected booking state. Use dark text on this color.
- **Quiet Teal** (#0B6664): Secondary links, icons, and small brand details on light surfaces.

### Neutral

- **Cool Mist** (#F6F9F8): Page background; keeps the white preview panels legible without a stark full-page white.
- **Paper** (#FFFFFF): Product surfaces, navigation controls, and focused information panels.
- **Mist Surface** (#EAF1EF): Segmented controls and quiet highlighted regions.
- **Ink** (#163536): Headings and primary body text.
- **Harbor Text** (#526869): Supporting copy on light backgrounds.
- **Boundary** (#D4E0DD): Dividers and the edge of unraised panels.

**The Active Booking Rule.** Turquoise identifies the selected slot or main action; deep teal identifies navigation and reading structure.

## Typography

**Display / Body / Label-Mono Fonts:** Almarai with Tahoma and sans-serif fallbacks. One Arabic family gives headlines, body copy, and controls a consistent modern character. Avoid letter spacing on Arabic beyond the restrained display setting.

### Hierarchy

- **Display** (800, 42–68px desktop; 42–58px mobile, 1.34–1.39 line height): Hero headline.
- **Headline** (800, 30–46px, 1.5 line height): Section titles.
- **Title** (700–800, 13–20px): Product panels, cards, and FAQ questions.
- **Body** (400, 13–17px, 1.9–2.05 line height): Explanations and supporting copy.
- **Label** (700–800, 10–13px): Eyebrows, preview labels, navigation, and compact metadata.

## Layout

The content frame is capped at 1240px. Desktop pages use 32px side gutters and a split, offer-first hero. At widths below 1080px, gutters contract to 24px; below 760px, the page becomes a single-column layout with 18px gutters and a compact sticky navigation. The narrowest layout keeps 14px gutters.

Desktop section spacing is 112px, reduced to 92px at intermediate widths and 74px on mobile. Internal spacing follows a 4px/8px rhythm. Product previews keep their own compact density while explanations and conversion sections remain open. The booking and dashboard previews retain readable controls when stacked on mobile.

## Elevation & Depth

Most sections rely on surface color and a quiet full border. Reserve a soft, offset shadow for the product showcase, the branded-site preview, the pricing-information sheet, and the floating contact action. A raised panel uses shadow instead of an additional 1px outline.

**Shadow Vocabulary**

- Showcase: `0 18px 48px rgba(13, 55, 53, .09), 0 2px 8px rgba(13, 55, 53, .04)`.
- Compact raised surface: `0 6px 22px rgba(13, 55, 53, .07)`.
- Floating contact: `0 7px 22px rgba(8, 67, 62, .2)`.

## Shapes

Buttons and compact controls use 8–12px radii. Cards and FAQ panels use 11–16px radii; the hero showcase uses 20px. Small service labels are pills. Separate adjacent information with a full divider or a tonal change. Keep the preview’s illustrative geometric artwork crisp and flat.

## Components

### Navigation

The desktop header keeps the Waqit mark at one end, section links in the center, and one turquoise contact action at the other. The mobile header uses a 44px menu control and an expanded menu with full-width links. Keep focus rings visible and retain a top offset for anchored sections.

The floating contact action is desktop-only. On mobile, the hero action and expanded navigation already provide the WhatsApp path without covering the product preview.

### Primary Contact Button

Turquoise fill, dark teal text, 12px corners, and a minimum 48px touch height. On hover the fill brightens slightly and the button moves up by 2px. The link opens the confirmed WhatsApp destination with a short Arabic greeting.

### Product Preview

A raised white showcase contains a compact business label, three keyboard-operable tabs, and one panel. The hero opens on the admin dashboard: a right-hand sidebar with **الحجوزات** selected, branch and service filters, a month-view calendar, and illustrative bookings. Site and booking states remain available in the other tabs. The booking state mirrors the WordPress form's five visible steps when branch choice is skipped: service, staff, appointment, customer details, and review. Its sample services and team match Studio Nada, its contact fields start with sample values for a quick walkthrough, and its choices remain local without submitting a real appointment.

### Feature Rows

Feature information is presented in one larger calendar example, a compact list of management capabilities, and a low emphasis row of secondary tools. Use teal icons and small full borders to separate each region.

### Process Steps

Four ordered steps explain setup, availability, booking, and administration. Number markers convey sequence and link visually across desktop. On mobile, use a two-column list and remove the connector line.

### FAQ Disclosure

Native `details` and `summary` controls keep questions usable without JavaScript. The chevron shows the open state. Keep answers in the document and maintain a visible keyboard focus ring.

## Do's and Don'ts

### Do:

- **Do** keep the supplied Waqit logo colors as the brand anchors.
- **Do** use Almarai for Arabic interface and marketing text.
- **Do** label sample bookings and the sample business as illustrative.
- **Do** keep the booking preview local to the page; it does not create a real booking.
- **Do** use `prefers-reduced-motion` and a strong focus outline.

### Don't:

- **Don't** add recurring subscription prices or fees without confirmed terms.
- **Don't** present sample interface data as a customer or live Waqit account.
- **Don't** use blue as a substitute for the supplied teal identity.
- **Don't** add decorative gradients, glass blur, or unsupported proof claims.
