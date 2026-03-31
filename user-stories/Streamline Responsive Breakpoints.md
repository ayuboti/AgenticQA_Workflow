# PAMPERS-002 - Production vs UAT Parity Validation

## User Story

As a QA engineer,  
I want to verify that the UAT environment matches Production behavior and layout across all major pages and breakpoints,  
so that changes introduced (especially responsive breakpoint updates) do not cause regressions before release.

---

## Goal

Ensure that:

https://uat-02-en-us.pampers.com/en-us

matches:

https://www.pampers.com/en-us

Across:
- functionality
- layout behavior
- responsive behavior
- navigation flows
- content rendering

---

## Scope

This validation covers:

- Homepage
- Product page (PDP)
- Article page
- Category/listing page
- Core reusable components (header, footer, carousels, grids)

---

## Acceptance Criteria

### AC-01: Functional Parity
All major user flows behave the same in both environments:
- navigation links
- CTA actions
- search behavior
- sign-in flow entry
- external redirects

---

### AC-02: Layout Parity Across Breakpoints

At the following widths:

- 375 (mobile)
- 640
- 768
- 992 (CRITICAL)
- 1024
- 1280

The following must match:

- header behavior
- hero layout
- grid structure
- carousel behavior
- footer layout

---

### AC-03: Breakpoint Behavior Consistency

- No layout shifts occurring at different widths between environments
- 992px breakpoint must behave consistently
- No early/late layout switching

---

### AC-04: Component Consistency

The following components must behave identically:

- Header / Navigation
- Hero banners
- Product cards
- Carousels
- Journey cards
- Rewards section
- Articles section
- Footer

---

### AC-05: No Regression Issues

There must be no:

- broken layouts
- missing elements
- overlapping content
- incorrect column counts
- incorrect component rendering

---

### AC-06: JS Breakpoint Logic Consistency

- Hooks using breakpoints behave the same
- No incorrect mobile/desktop detection
- No runtime issues due to breakpoint changes

---

## Definition of Done

- All critical pages tested on both environments
- All breakpoints validated
- Differences documented
- No blocking regressions found OR issues logged