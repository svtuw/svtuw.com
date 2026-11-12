---
name: Washington Solar Car
description: The University of Washington solar car team site, a category-standard motorsport team site played straight.
colors:
  night: "#0b0b0e"
  carbon: "#16161b"
  white: "#ffffff"
  snow: "#f3f3f6"
  ink: "#111114"
  line: "#dedee4"
  purple: "#4b2e83"
  husky: "#32006e"
  lilac: "#b9a3e3"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3rem, 7vw, 6.75rem)"
    fontWeight: 850
    lineHeight: 0.86
    letterSpacing: "-0.01em"
    fontVariation: "\"wdth\" 125"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 5vw, 4.25rem)"
    fontWeight: 850
    lineHeight: 0.92
    letterSpacing: "-0.01em"
    fontVariation: "\"wdth\" 125"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2.25rem)"
    fontWeight: 850
    lineHeight: 0.92
    letterSpacing: "-0.01em"
    fontVariation: "\"wdth\" 125"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
    fontVariation: "\"wdth\" 100"
  ui-caps:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    letterSpacing: "0.06em"
    fontVariation: "\"wdth\" 112"
  link-caps:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    letterSpacing: "0.06em"
    fontVariation: "\"wdth\" 112"
  label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.08em"
    fontVariation: "\"wdth\" 112"
rounded:
  none: "0px"
spacing:
  gutter-mobile: "16px"
  gutter-tablet: "32px"
  gutter-desktop: "48px"
  section: "96px"
  section-wide: "128px"
  container: "1440px"
components:
  button-primary:
    backgroundColor: "{colors.purple}"
    textColor: "{colors.white}"
    typography: "{typography.ui-caps}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.husky}"
    textColor: "{colors.white}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.ui-caps}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  button-on-dark:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.ui-caps}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
    height: "48px"
  button-on-dark-hover:
    backgroundColor: "{colors.lilac}"
    textColor: "{colors.ink}"
  button-ghost-dark:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    typography: "{typography.ui-caps}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
    height: "48px"
  button-ghost-dark-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
  arrow-link:
    textColor: "{colors.purple}"
    typography: "{typography.ui-caps}"
    height: "44px"
  arrow-link-on-night:
    textColor: "{colors.lilac}"
    typography: "{typography.ui-caps}"
    height: "44px"
  nav-bar:
    backgroundColor: "{colors.night}"
    textColor: "{colors.white}"
    height: "80px"
---

# Design System: Washington Solar Car

## Overview

**Creative North Star: "The Paddock at Night"**

This is the motorsport team site, played straight. Race photography and verified results do the persuading; the interface stays out of their way. Two grounds alternate down every page: near-black night for the photography, the car and the partners, and plain white for reading and results. One variable grotesque, Archivo, carries the whole hierarchy on its width axis: expanded black capitals for headlines and figures, normal width for reading. UW Spirit Purple is the team's colour and the site's single call to action.

Density is generous and editorial rather than dashboard-tight. Sections breathe on 96 to 128px of vertical padding, content sits in a 1440px frame on a 12-column grid, and structure comes from hairline rules rather than boxes. Nothing floats: no shadows, no rounded corners, no cards. Depth exists only inside photographs, under dark scrims.

The site rejects the light off-white template with mono telemetry labels and condensed caps that the team's previous site used.

**Key Characteristics:**
- Night and white grounds alternate; snow is the second light ground.
- One family on the width axis: 125% expanded black caps for display, 100% for body.
- Purple fills actions; lilac is accent text on night.
- Square corners everywhere; hairline rules replace cards.
- Every page opens on a night header and closes on its own call-to-action band.
- Motion is once-only: photos settle, headings rise, verified figures count up.

## Colors

A near-monochrome night-and-white system with one saturated team colour and its lightened twin for dark grounds.

### Primary
- **Spirit Purple** (#4b2e83): the one main action in any section, filled. Primary buttons, the nav's "Sponsor us", the final timeline marker, purple call-to-action bands, text selection, the focus ring on light grounds, data labels for people's roles on white.
- **Husky Deep** (#32006e): hover state of every purple fill and purple text link. Never used at rest.

### Secondary
- **Lilac** (#b9a3e3): purple lightened for dark grounds, where Spirit Purple text falls below 4.5:1. Accent text on night (arrow links, stat group headings, the current mobile nav item), the nav's active underline, the focus ring inside `.on-night`, and the hover fill of white buttons.

### Neutral
- **Night** (#0b0b0e): headers, the hero, the car and sponsor bands, the footer, the fixed nav once solid. Also the browser theme colour and the html ground behind overscroll.
- **Carbon** (#16161b): the placeholder ground behind car photography while it loads. Not a section ground.
- **White** (#ffffff): the default reading ground and the stats band pinned under the hero.
- **Snow** (#f3f3f6): the alternate light ground, used to separate two consecutive light sections and for quieter closing bands.
- **Ink** (#111114): all body text on light grounds, the 2px top rule that heads every list and table, and the hover fill of the secondary button. Reduced opacities of ink (70 to 75% for ledes, 60 to 65% for labels and secondary text) carry the grey ramp; there are no separate grey tokens.
- **Line** (#dedee4): 1px row dividers and section borders on light grounds. On night, white at 10 to 15% opacity plays the same role.

### Named Rules
**The Purple Fills, Lilac Speaks Rule.** Spirit Purple is a fill (buttons, bands, markers) and text only on light grounds. On night, accent text is always lilac, never purple.

**The Two Grounds Rule.** A section is night or light. Consecutive light sections alternate white and snow; there is no third tinted ground and no gradient ground.

## Typography

**Display Font:** Archivo variable at 125% width (with ui-sans-serif, system-ui)
**Body Font:** Archivo variable at 100% width
**Label Font:** Archivo variable at 112% width

**Character:** A single grotesque stretched across its width axis. At 125% and weight 850 in capitals it reads as livery lettering and timing-board figures; at normal width it is plain, legible reading text. The hierarchy is width and weight, never a second family.

### Hierarchy
- **Display** (850, 125% width, uppercase, clamp(3rem, 7vw, 6.75rem), line-height 0.86): the page title in every night header. The home hero runs larger, clamp(1.875rem, 9.2vw, 7.5rem) at 0.86, sized so "WASHINGTON" always fits its column.
- **Headline** (850, 125% width, uppercase, clamp(2rem, 5vw, 4.25rem), line-height 0.92): section headings via SectionHeading; a medium step runs clamp(1.75rem, 3.4vw, 2.75rem). Balanced wrap.
- **Title** (850, 125% width, uppercase, roughly 1.5 to 2.25rem): sub-headings inside a section, group headings above spec lists, and big stat figures (always tabular numerals). Stat figures scale with their cell: about 7.5vw on phones (from 1.5rem) and about 3.6vw from 1024px, capped at 3.75rem.
- **Body** (400, 100% width, 1.125rem, line-height 1.625): ledes and paragraphs, held to 44 to 62ch. Pretty wrap. Ink at 70 to 75% on white, white at 72 to 85% on night.
- **UI caps** (700, 112% width, 0.8125rem, 0.06em tracking, uppercase): buttons, arrow links and nav links. Nothing else.
- **Label** (600, 112% width, 0.75rem, 0.08em tracking, uppercase): data labels only: a stat's dt, a table caption, a footer column heading, a person's role.

### Named Rules
**The Width Axis Rule.** Hierarchy comes from Archivo's width and weight. Never introduce a second family, a mono face, or a condensed display.

**The Label Is Data Rule.** The small uppercase label names a value that sits with it (a figure, a row, a role). It never sits above a heading as an introduction.

**The Tabular Figures Rule.** Every number set in display type uses tabular numerals so counting figures do not jitter.

**The Fit the Column Rule.** At 125% width a single word like "SPECIFICATION" or "2,589.5" is wide, and it cannot break. Every display word must fit its column at every width from 320px up: size it by the column (a lower clamp minimum, a smaller step at a breakpoint, or a wider column), and let multi-word figures wrap. Never force display type onto one line with `nowrap`.

## Layout

Content lives in a 1440px container (max-width 90rem) with gutters of 16px on phones, 32px from 640px, and 48px from 1024px. The nav, every header, and the footer share that frame so left edges align down the page. Desktop compositions use a 12-column grid: header titles take 7 columns with the subtitle in 5; stat bands put their group heading in 2 columns and figures in 10.

Vertical rhythm is section-based: standard sections run 96px top and bottom, rising to 128px from 640px (closing bands and denser sections use 112px). Inside a section, a heading's lede sits 24px below it and actions 32 to 40px below the lede.

Page skeleton: every page opens on a night PageHeader (title low and left, optional full-bleed photograph, at least min(78svh, 780px) tall with a photo) or, on home, the full-viewport Hero with a white four-figure stats band pinned to its foot. Night and light sections then alternate, and every page ends on its own call-to-action band (purple, night, or snow) before the night footer.

Responsive behaviour is column collapse, not re-composition: 12-column splits stack below 1024px (including ruled rows that put a display heading beside body copy, such as the Sponsors ways to help and the Apply subteams; a heading in a 4-column slot needs the medium step or a 5-column slot), stat grids drop to two columns, button pairs stack vertically below 640px, and the nav swaps its link row for a full-height menu below 1024px. Headers pad their top (144 to 176px) to clear the fixed nav.

**The Same Frame Rule.** Nav, headers, sections and footer all start from the same container edge. Full-bleed is reserved for photographs and grounds, never for text.

## Elevation & Depth

The system is flat. There are no box shadows anywhere in the redesign. Depth is only photographic: header photos sit under night scrims (bottom-up on inner headers, left-to-right on the hero), and closing bands may carry a photograph at 12 to 40% opacity, greyscale or luminosity-blended, under the ground colour. The fixed nav is transparent over headers with a night fade behind it (90% at the top, 60% at mid-bar, clear at its foot), strong enough that its links hold 4.5:1 over a bright sky, then turns solid night at 95% with a background blur once the page scrolls past 24px; the fade and blur are legibility devices, not elevation.

**The Flat Ground Rule.** Surfaces never lift. Separation comes from a change of ground or a rule, never from a shadow.

## Shapes

Every corner is square (0px): buttons, photographs, bands, the nav, the timeline markers. Structure is drawn with rules. A list, table, spec block or stat grid opens with a 2px ink rule across its top and divides its rows with 1px line rules; on night, the same pattern uses white at 15% for the top and 10% for rows. Accent strokes are short 2px lilac bars (the nav's active underline, the spotlight's growing bar). The only arrow is a square-capped 2px stroke chevron that shifts 4px right on hover.

**The Rules Not Cards Rule.** Grouped content is a ruled list, never a bordered or filled card. If a group needs a frame, it gets a 2px ink top rule and nothing else.

## Components

### Buttons
Confident, square, always uppercase with a trailing arrow.
- **Shape:** square corners (0px), minimum height 48px, 12px by 24px padding, 12px gap to the arrow.
- **Primary:** Spirit Purple fill, white text. Hover goes to Husky Deep. One per section.
- **Secondary:** transparent with a 1px ink border at 25%, ink text; hover fills ink with white text. Sits beside a primary on light grounds.
- **On dark:** white fill, ink text, hover lilac. The primary action on purple or night bands.
- **Ghost dark:** 1px white border at 45%, white text; hover fills white with ink text. Beside a primary on night and over photography.
- **Hover / Focus:** colour transitions at 200ms; the arrow slides 4px right over 300ms. Focus is a 2px purple outline offset 3px (lilac inside night grounds).

### Arrow Links
The secondary action: UI caps at 15px (0.9375rem, never smaller than the body copy above it) in purple (lilac on night) with a 1px underline in the current colour 4px below, plus the arrow. Hover moves to Husky Deep (white on night). Minimum height 44px; the link is only as wide as its text, never stretched across a column.

**The Next Step Rule.** A link that moves a visitor along the main journey ("About the race", "Our story", "Meet Sakura", "About us") is a secondary button, not an arrow link. Arrow links are for side paths ("Full specifications", "Give to the team", "Apply"). Body links use a 1px underline at 40% of the text colour, solid on hover.

### Ruled Lists and Spec Tables
The site's card replacement. A definition list or table headed by a 2px ink rule, rows of label and value separated by 1px line rules with 14px vertical padding, label in ink at 65%, value semibold and tabular, right-aligned.

### Stat Band
Verified figures as a definition list: the figure in display type with tabular numerals, the label below it in the label style. On white (under the hero) cells are divided by line rules; on night, by white at 10 to 15%. Figures count up once, over 1.6s with an exponential ease-out, when 60% visible. Clock times and figures under 2 hold still, and the source string's decimals and separators are preserved. A figure with a unit ("386 cells") may wrap onto two lines in a narrow cell; it never overflows into its neighbour.

### Navigation
Fixed, 64px tall on phones and 80px from 640px, white logo left. Desktop links are UI caps at 85% white, full white on hover and when current, with a 2px lilac underline that scales in from the left for the current page. Right side: "Join the team" as plain caps (from 1280px), "Donate" as a ghost-dark outline, "Sponsor us" as a purple fill. Below 1024px a standard three-bar menu button (the outer bars rotate into an X when open; never a sun or other novel glyph that could read as a theme toggle) opens a full-height night sheet of display-type links on line rules, the current one in lilac, with outline buttons below. While the sheet is open the page behind it is inert (out of the tab order and the accessibility tree), and Escape closes it and returns focus to the menu button.

### Page Header
Night ground, optional full-bleed photograph that settles from scale 1.07 to 1 over 2.4s on load, under a scrim confined to the lower band where the type sits (night at 90% at the bottom, 68% at 30% height, clear by 60%) so the top of the photograph stays at full brightness, title set low and left in display type, subtitle and actions in the right five columns. Title and subtitle rise 18px into place over 0.9s, staggered by 120ms.

### Photo Tile
The only image-led container: a square-cornered 4:5 photograph on night, a bottom-up night scrim, a short 2px lilac bar over a display-type title. On mouse hover or keyboard focus the photo scales to 1.05 over 500ms, the bar grows from 24 to 48px, and a one-line description opens; a tap or Enter toggles it, and a mouse click never closes a tile its hover opened. In the four-across row the title steps down to 18px between 1024 and 1280px so words like "ENGINEERING" fit. It is a photograph with a caption, not a card: no border, no fill, no shadow.

### Timeline
Entries hang from one 2px ink rule with a 12px square marker on it: outlined in ink for past years, filled purple for the latest. Years are set in purple display type.

### Call-to-Action Band
The last section of every page: a headline, a one-line lede, and a primary plus a secondary action aligned to the bottom right on desktop. Purple bands use on-dark and ghost buttons; snow bands use primary and secondary.

### Home Hero
The team name is the h1: "Washington Solar Car" on two lines in display type, sized so "WASHINGTON" always fits its column (about 9.2vw, capped at 7.5rem). "Sun into speed." sits beneath it as the tagline, display width at normal weight in lilac. A one-paragraph introduction, then "Become a sponsor" (primary) and "About us" (ghost dark). The four-figure stats band is pinned to the foot of the viewport.

### Spec Accordion
The full specification is one column of native `<details>` groups beside the section heading. Each summary is a 2px ink rule over the group name in display type (18px on phones, 24px from 640px) with a square-capped purple chevron that rotates 180° when open. Rows inside follow the ruled-list pattern. The first group starts open. Opening animates block size over 350ms where the browser supports it and toggles instantly elsewhere. Never lay accordions out in two columns: closed neighbours leave holes.

### Paired Photographs
Two photographs that tell a then-and-now story (Sockeye 2025, Sakura 2026) are offset diagonally and overlap: the earlier one set back at top left, the later one in front at bottom right inside a 6px white matte (10px from 640px). The matte separates them, never a shadow. Each carries a label caption with a 24px rule: year, then name, with the achievement shown from 640px.

### Route Bar
The season as one bar split by stage, each segment's width proportional to its official miles, shaded from Spirit Purple to lilac in even steps mixed from those two tokens (no separate hex values). Minneapolis and Amarillo in display type at the ends, the total official miles between. Under each stage: stage number, miles, and "To <stage-end city>". No placings, deductions or dates.

### Race Steps
How the race works, as numbered ruled rows on night: a large count (teams that got through) with its label, beside the step title (lilac number) and a short explanation. Steps: pass tech (scrutineering), qualify on the track, finish the race. Lives on About under "About the race"; Home links to it from the results section.

### Technical Drawings
CAD wireframes ship as light line art (near-white with a faint lilac, on transparency) derived from the team's files: the line mask thickened at full resolution, trimmed and downscaled, so hairlines survive. Shown only on night grounds inside a 1px white-at-15% frame, never under a scrim, each with a label caption.

## Photography

- Real race photography only. Colour is neutral: no warm, teal or amber grade. Where an edited copy exists, use the original from `public/gallery/full`; graded copies were corrected back to neutral.
- Every photograph is cropped for its job: the car must sit clear of the title band. Crops are set per photograph with `object-position`, overridden per page or per breakpoint when the frame differs (phones crop narrow and tall). When a photograph already spans the full width and the car needs to move sideways, extend the image frame past the edge rather than distorting it.
- Photographs containing the old SVTUW name or banner are allowed when they are the best image for the job.
- Section imagery should carry the section's story (two years, two cars) rather than decorate it.

## Do's and Don'ts

### Do:
- **Do** alternate night and light sections, using snow (#f3f3f6) only to separate two light sections in a row.
- **Do** use Spirit Purple (#4b2e83) for fills and buttons, and lilac (#b9a3e3) for any accent text on night.
- **Do** set headlines and figures in Archivo at 125% width, weight 850, uppercase, with tabular numerals for numbers.
- **Do** head every list, table and stat group with a 2px ink rule and divide rows with 1px line rules.
- **Do** open every page on a night header and close it on its own call-to-action band before the footer.
- **Do** let verified figures count up once on entry, and keep clock times still.
- **Do** keep every motion once-only and fully disabled under reduced motion.
- **Do** check every display word at 320, 375, 768 and 1024px; it fits its column or it gets a smaller step.

### Don't:
- **Don't** fade content in on scroll. Section reveals only ease 14px into place over 0.7s with a CSS transition, offset before they enter view so they settle rather than jump; content is fully visible from the first frame.
- **Don't** place a small uppercase label above a heading; labels name data, they do not introduce sections.
- **Don't** round corners, add box shadows, or wrap content in cards.
- **Don't** set purple text on a night ground.
- **Don't** add a second typeface, a monospace telemetry face, or condensed caps.
- **Don't** set display type `nowrap` or let it run past its column into a neighbour.
- **Don't** style photographs as Polaroids, tilt them, or give them drop shadows; overlap uses the white matte.
- **Don't** use a novel icon where a standard one exists (menu, close, chevron).
- **Don't** introduce new colour tokens or reach for the legacy `cream` alias and `.eyebrow` class; they exist only for the gallery lightbox.
