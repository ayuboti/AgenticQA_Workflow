# PAMPERS-002: Production vs UAT Parity Validation

## Application Overview

Parity validation suite comparing the Pampers PROD environment (https://www.pampers.com/en-us) against the UAT candidate (https://uat-02-en-us.pampers.com/en-us). Tests are executed against a single environment by setting process.env.BASE_URL; the same suite is run against both environments and results are compared to confirm parity. Coverage spans the Homepage, Product Listing page, Article page, and Category/Listing page across six responsive breakpoints (375, 640, 768, 992 [CRITICAL], 1024, 1280). Every component — Header/Navigation, Hero/Banners, Product Grids, Carousels, Journey Cards, Rewards Section, Articles Section, Footer, Extended Menu, Search, Sign-in Entry, and Shop Flow Entry — is validated for functional behaviour, responsive layout transitions, breakpoint-specific JS/CSS logic, and Percy visual snapshots. Stable selectors (ARIA roles, aria-labels, data attributes) are used throughout; dynamic class names and nth-child selectors are forbidden.

## Test Scenarios

### 1. Homepage – Header & Navigation

**Seed:** `tests/seed.spec.ts`

#### 1.1. TC-001: Primary nav links render with correct labels and hrefs

**File:** `tests/parity/homepage/header/TC-001-nav-links.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to `const baseURL = process.env.BASE_URL` (homepage).
    - expect: Page title is 'Diapers, Baby Care, and Parenting Information | Pampers US'
  2. Query the `<nav>` banner landmark and collect all role=link elements.
    - expect: Exactly 7 links are present: Products, Pampers Rewards, Pregnancy, Parenting, About Us, Sign in, Shop now
    - expect: Each link text matches the expected label exactly (case-sensitive)
    - expect: hrefs match: Products → /en-us/products, Pampers Rewards → /en-us/rewards, Pregnancy → /en-us/pregnancy, About Us → /en-us/about-us, Sign in → /en-us/auth?flowname=register
  3. Assert all 7 links are visible (not hidden by CSS) at 1280px viewport.
    - expect: All 7 nav links have computed display not equal to none
    - expect: No nav link text is clipped or overflowing its bounding box

#### 1.2. TC-002: Pampers logo present and links to homepage root

**File:** `tests/parity/homepage/header/TC-002-logo.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL.
    - expect: Homepage loads without error
  2. Locate `link 'Home'` (logo anchor) inside the `banner` landmark. Assert visibility.
    - expect: Logo link is visible in the header
    - expect: href attribute resolves to /en-us or baseURL root
    - expect: Logo `<img>` child has a non-empty src attribute
  3. Click the logo link.
    - expect: URL stays at or redirects back to the homepage root (contains /en-us)
    - expect: No 404 or application error page is rendered

#### 1.3. TC-003: Sign-in entry point present and navigates to auth flow

**File:** `tests/parity/homepage/header/TC-003-signin-entry.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL.
    - expect: Homepage loads
  2. Locate `getByRole('link', { name: 'Sign in' })` inside the navigation banner.
    - expect: Sign-in link is visible
    - expect: href contains /en-us/auth
  3. Click the Sign-in link.
    - expect: Target URL contains /en-us/auth or /auth
    - expect: Auth/registration page loads without 404

#### 1.4. TC-004: Shop now link present in header and navigates to /products

**File:** `tests/parity/homepage/header/TC-004-shopnow-entry.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL.
    - expect: Homepage loads
  2. Locate `getByRole('link', { name: 'Shop now' })` inside the navigation banner.
    - expect: 'Shop now' link is visible in the header
    - expect: href contains /products
  3. Click 'Shop now'.
    - expect: URL navigates to a page whose path contains /products
    - expect: Page loads without 404

#### 1.5. TC-005: Search button opens search UI overlay

**File:** `tests/parity/homepage/header/TC-005-search.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL.
    - expect: Homepage loads
  2. Locate `getByRole('button', { name: 'Search' })` and assert it is visible.
    - expect: Search button is visible in the header
  3. Click the Search button.
    - expect: A search input field becomes visible in the DOM (role=searchbox or type=search or aria-label containing 'search')
    - expect: Search overlay/panel is rendered and accepts keyboard input
  4. Type 'swaddlers' in the search input and press Enter.
    - expect: Browser navigates to a search results page or the URL contains a query parameter with the search term
    - expect: No JavaScript console errors are thrown

#### 1.6. TC-006: Nav collapses to hamburger menu at 375px (mobile)

**File:** `tests/parity/homepage/header/TC-006-nav-mobile-375.spec.ts`

**Steps:**
  1. Set viewport to 375×812. Navigate to baseURL.
    - expect: Page loads at mobile width
  2. Inspect the presence of a hamburger/menu toggle button (role=button with aria-label containing 'menu' or 'navigation').
    - expect: A mobile menu toggle button is visible
    - expect: Desktop nav links (Products, Pampers Rewards, etc.) are NOT visible by default (display:none or off-screen)
  3. Click the hamburger menu toggle button.
    - expect: Navigation drawer or expanded menu appears
    - expect: All primary nav link labels are now visible: Products, Pampers Rewards, Pregnancy, Parenting, About Us, Sign in

#### 1.7. TC-007: Nav collapses to hamburger menu at 640px (mobile-large)

**File:** `tests/parity/homepage/header/TC-007-nav-mobile-640.spec.ts`

**Steps:**
  1. Set viewport to 640×812. Navigate to baseURL.
    - expect: Page loads at 640px width
  2. Assert that the desktop navigation layout is not rendered (nav links hidden).
    - expect: Desktop-style horizontal nav is hidden at 640px
    - expect: Hamburger toggle button is visible

#### 1.8. TC-008: Full desktop nav is visible at 992px CRITICAL breakpoint

**File:** `tests/parity/homepage/header/TC-008-nav-desktop-992.spec.ts`

**Steps:**
  1. Set viewport to 992×768. Navigate to baseURL.
    - expect: Page loads at 992px — the CRITICAL breakpoint
  2. Assert all 7 nav links (Products, Pampers Rewards, Pregnancy, Parenting, About Us, Sign in, Shop now) are directly visible without opening a menu.
    - expect: All 7 nav links have visible=true (no hamburger required)
    - expect: No hamburger/mobile-menu overlay is shown
    - expect: Nav links do not overlap each other

#### 1.9. TC-009: Full desktop nav is visible at 1024px

**File:** `tests/parity/homepage/header/TC-009-nav-desktop-1024.spec.ts`

**Steps:**
  1. Set viewport to 1024×768. Navigate to baseURL.
    - expect: Page loads at 1024px
  2. Assert all 7 nav links are directly visible without opening any menu.
    - expect: All nav links are visible and not hidden
    - expect: No hamburger menu button is visible

#### 1.10. TC-010: Visual checkpoint – Header at 992px

**File:** `tests/parity/homepage/header/TC-010-visual-992.spec.ts`

**Steps:**
  1. Set viewport to 992×768. Navigate to baseURL. Wait for the banner/header to be fully rendered.
    - expect: Header is fully loaded with logo and nav links
  2. Take a Percy snapshot scoped to the `banner` landmark element named 'Header – 992px'.
    - expect: Percy snapshot is captured without error
    - expect: Visual diff between PROD and UAT runs shows no unexpected differences in layout, typography, colours, or icon rendering

### 2. Homepage – Hero / Banners

**Seed:** `tests/seed.spec.ts`

#### 2.1. TC-011: Hero carousel renders with exactly 3 slide tabs

**File:** `tests/parity/homepage/hero/TC-011-carousel-slides.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Wait for the hero section to be visible.
    - expect: Hero section is visible above the fold
  2. Locate the `tablist` with aria-label 'Slide navigation' inside the hero region.
    - expect: Exactly 3 tab elements are present: 'Go to slide 1 of 3', 'Go to slide 2 of 3', 'Go to slide 3 of 3'
    - expect: Slide 1 tab has aria-selected=true on initial load
  3. Assert slide content: slide 1 heading text contains 'sleep' (Smart Sleep Coach), slide 2 heading contains 'Savings' (Spring into Savings), slide 3 heading contains 'Save on Pampers'.
    - expect: All 3 slides have text headings with matching content
    - expect: Each slide has at least one CTA link

#### 2.2. TC-012: Hero carousel prev/next navigation controls work

**File:** `tests/parity/homepage/hero/TC-012-carousel-controls.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Locate `button 'Go to next slide'` in the hero.
    - expect: Next slide button is present and visible
  2. Click 'Go to next slide'.
    - expect: The active slide tab changes from slide 1 to slide 2 (aria-selected transitions)
    - expect: Slide 2 content becomes visible
  3. Click 'Go to previous slide'.
    - expect: Active slide tab reverts to slide 1
    - expect: Slide 1 content is displayed

#### 2.3. TC-013: Hero carousel dot navigation advances to correct slide

**File:** `tests/parity/homepage/hero/TC-013-carousel-dots.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL.
    - expect: Hero carousel is visible with 3 dot tabs
  2. Click the tab 'Go to slide 3 of 3'.
    - expect: Slide 3 becomes active (aria-selected=true on tab 3)
    - expect: Slide content containing 'Save on Pampers' heading is visible

#### 2.4. TC-014: Hero CTA links are navigable on all slides

**File:** `tests/parity/homepage/hero/TC-014-hero-ctas.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL.
    - expect: Hero carousel renders
  2. For each of the 3 slides, collect all CTA links (role=link inside the hero component) and assert they have non-empty href attributes that are not '#'.
    - expect: Slide 1: CTA link 'Try it for free' has a valid href pointing to adjust.com or smartsleepcoach.com
    - expect: Slide 2: CTA link 'Download now' has a valid href
    - expect: Slide 3: CTA link 'Download now' has a valid href

#### 2.5. TC-015: Hero layout adapts correctly at 375px – image stacks above text

**File:** `tests/parity/homepage/hero/TC-015-hero-responsive-375.spec.ts`

**Steps:**
  1. Set viewport to 375×812. Navigate to baseURL.
    - expect: Hero section renders at mobile width
  2. Inspect the hero slide container's computed CSS flex-direction or grid-template-columns.
    - expect: Hero slide content stacks vertically (flex-direction: column or single-column grid)
    - expect: Slide heading text is visible and not truncated
    - expect: CTA link is visible

#### 2.6. TC-016: Hero layout transitions at CRITICAL 992px breakpoint

**File:** `tests/parity/homepage/hero/TC-016-hero-breakpoint-992.spec.ts`

**Steps:**
  1. Set viewport to 991×768. Navigate to baseURL. Capture the hero container's computed layout properties.
    - expect: At 991px the hero uses mobile/stacked layout
  2. Resize viewport to 992×768 (or reload at 992px). Re-capture hero container layout properties.
    - expect: At 992px the hero transitions to side-by-side or full-width desktop layout
    - expect: The layout shift is consistent with PROD behaviour — same CSS breakpoint triggers the transition

#### 2.7. TC-017: Visual checkpoint – Hero carousel at 375px

**File:** `tests/parity/homepage/hero/TC-017-visual-375.spec.ts`

**Steps:**
  1. Set viewport to 375×812. Navigate to baseURL. Wait for hero images to fully load.
    - expect: Hero is fully rendered on mobile
  2. Take Percy snapshot of the hero region named 'Hero Carousel – 375px'.
    - expect: Percy snapshot captured without error
    - expect: PROD vs UAT visual diff shows no layout, colour, or typography regressions

#### 2.8. TC-018: Visual checkpoint – Hero carousel at 1280px

**File:** `tests/parity/homepage/hero/TC-018-visual-1280.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Wait for hero images to fully load.
    - expect: Hero is fully rendered on desktop
  2. Take Percy snapshot of the hero region named 'Hero Carousel – 1280px'.
    - expect: Percy snapshot captured without error
    - expect: PROD vs UAT visual diff shows no regressions in slide content, imagery, CTA buttons, or carousel controls

### 3. Homepage – Product Grid

**Seed:** `tests/seed.spec.ts`

#### 3.1. TC-019: Product grid renders with Pants/Diapers/Wipes category tabs

**File:** `tests/parity/homepage/products/TC-019-product-tabs.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Scroll to the 'Our Products' section.
    - expect: Our Products section heading is visible
  2. Locate the `radiogroup` (product filter tabs) and assert 3 radio options: Pants, Diapers, Wipes.
    - expect: Three radio buttons exist: 'Pants', 'Diapers', 'Wipes'
    - expect: 'Diapers' is selected (checked) by default

#### 3.2. TC-020: Switching product tabs updates the displayed product cards

**File:** `tests/parity/homepage/products/TC-020-tab-switching.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Default tab is Diapers — count the product card headings visible.
    - expect: At least 3 product cards are visible under Diapers tab
  2. Click the 'Pants' radio/tab option.
    - expect: Product card grid content refreshes to show Pants products
    - expect: Card headings differ from the Diapers set
  3. Click the 'Wipes' radio/tab option.
    - expect: Product card grid content refreshes to show Wipes products
    - expect: Card headings differ from the Pants set

#### 3.3. TC-021: Product cards display name, star rating, and category badges

**File:** `tests/parity/homepage/products/TC-021-product-card-content.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Ensure Diapers tab is selected.
    - expect: Diapers product cards are visible
  2. For each visible product card, assert: heading (product name) is present, star rating element with aria-label containing 'out of 5 stars' is present, at least one category badge ListItem is present.
    - expect: Each card has a non-empty heading level 3
    - expect: Each card has a star rating with accessible label
    - expect: Each card has at least one category badge (e.g. DIAPERS, HYPOALLERGENIC, DRYNESS & COMFORT)

#### 3.4. TC-022: 'Find My Perfect Diaper' CTA is present below product grid

**File:** `tests/parity/homepage/products/TC-022-fmpd-cta.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Scroll past the product grid.
    - expect: 'Find My Perfect Diaper' CTA section is visible
  2. Locate `getByRole('link', { name: /Find My Perfect Diaper/i })`.
    - expect: Link is visible
    - expect: href contains /quizzes/find-the-perfect-diaper

#### 3.5. TC-023: Product grid column layout at 375px – single column

**File:** `tests/parity/homepage/products/TC-023-grid-responsive-375.spec.ts`

**Steps:**
  1. Set viewport to 375×812. Navigate to baseURL. Scroll to Our Products section.
    - expect: Product grid is rendered at mobile width
  2. Evaluate the bounding boxes of the first two product card elements. Assert they do NOT share the same row (their top Y-coordinates differ by at least 50px).
    - expect: Product cards stack vertically in a single column at 375px
    - expect: No card is wider than the viewport width

#### 3.6. TC-024: Product grid column layout at 992px CRITICAL – multi-column

**File:** `tests/parity/homepage/products/TC-024-grid-responsive-992.spec.ts`

**Steps:**
  1. Set viewport to 992×768. Navigate to baseURL. Scroll to Our Products section.
    - expect: Product grid is rendered at the CRITICAL 992px breakpoint
  2. Evaluate the bounding boxes of the first two visible product cards. Assert they share approximately the same top Y-coordinate (within 20px), confirming a multi-column layout.
    - expect: At 992px, product cards are displayed in at least 2 columns
    - expect: This column count matches between PROD and UAT environments

#### 3.7. TC-025: Visual checkpoint – Product grid at 1280px

**File:** `tests/parity/homepage/products/TC-025-visual-1280.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Scroll to Our Products section.
    - expect: Product grid is fully rendered
  2. Take Percy snapshot of the Our Products section named 'Product Grid – 1280px'.
    - expect: Snapshot captured without error
    - expect: PROD vs UAT visual diff shows no differences in card layout, tab styles, rating stars, or badge colours

### 4. Homepage – Journey Cards

**Seed:** `tests/seed.spec.ts`

#### 4.1. TC-026: Journey section renders with exactly 6 milestone cards

**File:** `tests/parity/homepage/journey/TC-026-journey-cards.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Scroll to the 'Pampers for Every Step of the Journey' section.
    - expect: Journey section heading is visible
  2. Count all `role=link` elements with accessible names matching milestone labels within the journey section.
    - expect: Exactly 6 journey card links are present: Newborn, Better Sleep, Crawling, Walking, Potty Training, Best of Pampers
    - expect: Each card has a visible label text matching its milestone name

#### 4.2. TC-027: Journey cards have correct href destinations

**File:** `tests/parity/homepage/journey/TC-027-journey-hrefs.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Scroll to the Journey section.
    - expect: Journey section is visible
  2. Assert href attributes for each journey card link: Newborn → /products/newborn-products, Better Sleep → /products/sleep-diapers, Crawling → /products/best-for-crawling-babies, Walking → /products/best-for-walking-babies, Potty Training → /products/potty-training-pants, Best of Pampers → /products/bestsellers.
    - expect: All 6 hrefs exactly match their expected paths
    - expect: No href is empty, '#', or points to a different domain

#### 4.3. TC-028: 'Find your match' CTA links to the quiz page

**File:** `tests/parity/homepage/journey/TC-028-find-match-cta.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Scroll to Journey section.
    - expect: Journey section is visible
  2. Locate `getByRole('link', { name: 'Find your match' })`.
    - expect: Link is visible
    - expect: href contains /quizzes/find-the-perfect-diaper

#### 4.4. TC-029: Journey cards responsive layout at 768px – scrollable row

**File:** `tests/parity/homepage/journey/TC-029-journey-responsive-768.spec.ts`

**Steps:**
  1. Set viewport to 768×1024. Navigate to baseURL. Scroll to Journey section.
    - expect: Journey section renders at tablet width
  2. Assert all 6 journey card links are present in the DOM (even if some require horizontal scroll).
    - expect: All 6 milestone links exist in the DOM
    - expect: The journey container has horizontal overflow scroll, or cards wrap into rows — layout behaviour matches PROD

#### 4.5. TC-030: Visual checkpoint – Journey section at 1024px

**File:** `tests/parity/homepage/journey/TC-030-visual-1024.spec.ts`

**Steps:**
  1. Set viewport to 1024×768. Navigate to baseURL. Scroll the journey section into view.
    - expect: Journey section is fully in view
  2. Take Percy snapshot named 'Journey Cards – 1024px'.
    - expect: Snapshot captured without error
    - expect: PROD vs UAT diff shows no differences in card images, milestone labels, badge styles, or CTA positioning

### 5. Homepage – Rewards Section

**Seed:** `tests/seed.spec.ts`

#### 5.1. TC-031: Rewards section renders heading, body copy, and download CTA

**File:** `tests/parity/homepage/rewards/TC-031-rewards-content.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Scroll to the 'Discover Our Rewards Program' section.
    - expect: Rewards section is visible
  2. Assert: heading 'Discover Our Rewards Program' is visible. Assert sub-heading 'Start saving now with Pampers!' is visible. Assert body paragraph containing '$10 off' text is visible.
    - expect: All three text elements are rendered and readable
    - expect: Text content is identical between PROD and UAT (no copy changes or missing text)
  3. Locate `getByRole('link', { name: /Download the Pampers Rewards App/i })`.
    - expect: Download CTA link is visible
    - expect: href contains adjust.com or a deep-link app URL
    - expect: CTA link text reads 'Download app'

#### 5.2. TC-032: Rewards section image and logo render

**File:** `tests/parity/homepage/rewards/TC-032-rewards-imagery.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Scroll to Rewards section.
    - expect: Rewards section is visible
  2. Assert the phone mockup image (alt containing 'Pampers rewards app') is present and not broken (naturalWidth > 0).
    - expect: Phone mockup image renders with non-zero dimensions
  3. Assert the Pampers Rewards logo image (alt='Pampers Rewards logo') is present and rendered.
    - expect: Rewards logo image is visible and loaded

#### 5.3. TC-033: Visual checkpoint – Rewards section at 375px and 1280px

**File:** `tests/parity/homepage/rewards/TC-033-visual.spec.ts`

**Steps:**
  1. Set viewport to 375×812. Navigate to baseURL. Scroll to Rewards section.
    - expect: Rewards section visible at mobile width
  2. Take Percy snapshot named 'Rewards Section – 375px'.
    - expect: Snapshot captured; PROD vs UAT visual diff shows no regressions
  3. Resize to 1280×800 and take Percy snapshot named 'Rewards Section – 1280px'.
    - expect: Snapshot captured; layout switches to side-by-side; no visual regressions between PROD and UAT

### 6. Homepage – Articles Section

**Seed:** `tests/seed.spec.ts`

#### 6.1. TC-034: Articles carousel renders with 6 slide tabs and 'See more articles' CTA

**File:** `tests/parity/homepage/articles/TC-034-articles-carousel.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Scroll to 'Expert Advice for Parents' section.
    - expect: Articles section heading 'Expert Advice for Parents' is visible
  2. Locate the `tablist` with 'Slide navigation' for the articles carousel and count tabs.
    - expect: Exactly 6 slide tab dots are present (slide 1 of 6 through slide 6 of 6)
    - expect: Slide 1 is selected by default
  3. Locate `getByRole('link', { name: 'See more articles' })`.
    - expect: 'See more articles' link is visible
    - expect: href contains /en-us/baby

#### 6.2. TC-035: Article cards display category, read time, heading, byline, and Read more CTA

**File:** `tests/parity/homepage/articles/TC-035-article-card-content.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Scroll to articles section.
    - expect: Articles section is visible with article cards
  2. For the first 3 visible article cards, assert each has: a category label text (e.g. Tips, Diapering Challenges, Product Deepdive), a read time text matching '\d+ min read', a heading level 3, a byline paragraph, and a 'Read more' call-to-action.
    - expect: Every visible card shows category, read time, h3 heading, byline, and Read more link
    - expect: Card content matches between PROD and UAT (same articles in same order)

#### 6.3. TC-036: Articles carousel next/prev controls advance slides

**File:** `tests/parity/homepage/articles/TC-036-articles-carousel-nav.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Scroll to articles section.
    - expect: Articles carousel is visible
  2. Click 'Go to next slide' button in the articles carousel.
    - expect: Active tab dot advances to slide 2 of 6
    - expect: Next set of article cards becomes visible
  3. Click 'Go to previous slide' button.
    - expect: Active tab dot returns to slide 1 of 6
    - expect: First set of articles is displayed

#### 6.4. TC-037: Article card links navigate to correct article pages

**File:** `tests/parity/homepage/articles/TC-037-article-links.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Scroll to articles section.
    - expect: Articles cards are visible
  2. Collect hrefs of the first 3 article card links. Assert each href starts with /toddler/, /baby/, /pregnancy/, or /parenting/ (relative path under the Pampers domain).
    - expect: Each article link href is a relative internal path
    - expect: hrefs are identical between PROD and UAT (same article destination URLs)

#### 6.5. TC-038: Visual checkpoint – Articles section at 768px

**File:** `tests/parity/homepage/articles/TC-038-visual-768.spec.ts`

**Steps:**
  1. Set viewport to 768×1024. Navigate to baseURL. Scroll to articles section.
    - expect: Articles section rendered at tablet width
  2. Take Percy snapshot named 'Articles Section – 768px'.
    - expect: Snapshot captured
    - expect: PROD vs UAT diff shows no differences in card layout, typography, category badge colours, or CTA button styles

### 7. Homepage – Footer

**Seed:** `tests/seed.spec.ts`

#### 7.1. TC-039: Footer renders three navigation columns with expected links

**File:** `tests/parity/homepage/footer/TC-039-footer-nav.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Scroll to the footer (contentinfo landmark).
    - expect: Footer is visible
  2. Locate `navigation 'Pampers'` in the footer and assert it contains links: Diapers, Wipes, Smart Sleep Coaching, What is Pampers Rewards?, Join Pampers Rewards.
    - expect: All 5 Pampers column links are present and visible
    - expect: hrefs match expected paths: /en-us/products/diapers, /en-us/products/wipes, /en-us/rewards, /en-us/auth?flowname=register
  3. Locate `navigation 'Contact'` and assert it contains links: Contact Us, Careers, Editorial Guidelines and Contributors, Terms and Conditions, Privacy, Consumer Health Data Privacy Policy.
    - expect: All 6 Contact column links are present
    - expect: hrefs are valid and non-empty
  4. Locate `navigation 'Privacy & Settings'` and assert it contains: Your privacy choices, Cookies, Site Map, PG Site, Accredited Business, Language toggle.
    - expect: All Privacy & Settings links are present
    - expect: Language links for English and Spanish are visible

#### 7.2. TC-040: Footer social media icons present with correct hrefs

**File:** `tests/parity/homepage/footer/TC-040-social-icons.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Scroll to footer.
    - expect: Footer social media section is visible
  2. Assert 6 social media links: Instagram → instagram.com/pampersus, TikTok → tiktok.com/@pampers, Twitter → x.com/pampers, Facebook → facebook.com/Pampers, Youtube → youtube.com/user/Pampers, Pinterest → pinterest.com/Pampers.
    - expect: All 6 social links are visible
    - expect: Each link href matches the expected social platform URL exactly
    - expect: Each link has an image child with a non-empty alt attribute

#### 7.3. TC-041: Footer newsletter signup form renders and validates email input

**File:** `tests/parity/homepage/footer/TC-041-footer-newsletter.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Scroll to footer.
    - expect: Footer newsletter section is visible
  2. Assert `textbox 'Your email address'` and `button 'Join the club'` are visible.
    - expect: Email input field is present and focusable
    - expect: 'Join the club' button is present and enabled
  3. Submit the form with an empty email field by clicking 'Join the club'.
    - expect: Form does not submit to a new page
    - expect: A validation message or error state is shown (browser-native or custom)

#### 7.4. TC-042: Extended menu accordion expands and collapses

**File:** `tests/parity/homepage/footer/TC-042-extended-menu.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Scroll to footer. Locate the Extended Menu toggle button.
    - expect: Extended menu toggle button is present in the footer
  2. Record the initial aria-expanded state of the accordion button. Click it.
    - expect: aria-expanded transitions from 'false' to 'true'
    - expect: The expanded menu panel becomes visible with additional links
  3. Click the accordion button again.
    - expect: aria-expanded transitions back to 'false'
    - expect: The expanded panel collapses

#### 7.5. TC-043: Language toggle links render (English/Spanish)

**File:** `tests/parity/homepage/footer/TC-043-language-toggle.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Scroll to footer Privacy & Settings nav.
    - expect: Language section is visible
  2. Locate `link 'Language - English'` and `link 'Language - Spanish'`.
    - expect: Both language links are visible
    - expect: English link href is '#' (current page indicator)
    - expect: Spanish link href points to the Spanish Pampers domain

#### 7.6. TC-044: Footer layout at 375px – columns stack vertically

**File:** `tests/parity/homepage/footer/TC-044-footer-responsive-375.spec.ts`

**Steps:**
  1. Set viewport to 375×812. Navigate to baseURL. Scroll to footer.
    - expect: Footer is visible at mobile width
  2. Assert bounding boxes of the 3 nav column elements: Pampers, Contact, Privacy & Settings. Confirm they do not share the same row (Y positions differ significantly).
    - expect: Footer nav columns stack vertically at 375px
    - expect: All footer nav links remain accessible (in DOM and focusable)
    - expect: Layout stacking behaviour matches PROD

#### 7.7. TC-045: Visual checkpoint – Footer at 1280px

**File:** `tests/parity/homepage/footer/TC-045-visual-1280.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to baseURL. Scroll to footer.
    - expect: Footer fully rendered at desktop width
  2. Take Percy snapshot of `contentinfo` landmark named 'Footer – 1280px'.
    - expect: Snapshot captured
    - expect: PROD vs UAT diff shows no differences in column layout, social icons, newsletter form, or typography

### 8. Homepage – Breakpoint Behaviour

**Seed:** `tests/seed.spec.ts`

#### 8.1. TC-046: CSS grid/flex column count on product grid at each breakpoint

**File:** `tests/parity/homepage/breakpoints/TC-046-product-grid-columns.spec.ts`

**Steps:**
  1. For each breakpoint (375, 640, 768, 992, 1024, 1280), set viewport width and navigate to baseURL. Scroll to product grid. Evaluate computed CSS grid-template-columns or measure bounding boxes of first 3 product cards.
    - expect: 375px: 1 column (cards stack)
    - expect: 640px: 1 or 2 columns
    - expect: 768px: 2 columns minimum
    - expect: 992px (CRITICAL): 3 or more columns — this value must be identical between PROD and UAT
    - expect: 1024px: same as 992px or wider
    - expect: 1280px: maximum column count visible

#### 8.2. TC-047: Hero aspect ratio and layout class changes at 992px CRITICAL

**File:** `tests/parity/homepage/breakpoints/TC-047-hero-992.spec.ts`

**Steps:**
  1. Set viewport to 991×768. Navigate to baseURL. Evaluate the hero slide container's computed height and flex/grid layout properties. Record values.
    - expect: At 991px, hero uses mobile layout
  2. Set viewport to 992×768 and navigate to baseURL. Re-evaluate hero slide container's computed height and layout properties.
    - expect: At 992px, hero transitions to desktop layout
    - expect: The height or aspect-ratio change matches between PROD and UAT (same values at same breakpoint)

#### 8.3. TC-048: Journey card row layout at 992px vs 640px

**File:** `tests/parity/homepage/breakpoints/TC-048-journey-breakpoint.spec.ts`

**Steps:**
  1. Set viewport to 640×812. Navigate to baseURL. Scroll to Journey section. Evaluate number of journey cards visible in first row (same top Y-coordinate).
    - expect: At 640px, fewer cards fit per row (1–2 visible in a row)
  2. Set viewport to 992×768 and navigate to baseURL. Scroll to Journey section. Re-evaluate first-row card count.
    - expect: At 992px, more cards appear in a single row (3 or more)
    - expect: Row count matches between PROD and UAT at this breakpoint

#### 8.4. TC-049: Testimonials section video cards render at all breakpoints

**File:** `tests/parity/homepage/breakpoints/TC-049-testimonials-breakpoints.spec.ts`

**Steps:**
  1. For breakpoints 375, 768, 992, 1280: set viewport and navigate to baseURL. Scroll to '#1 Pediatrician Recommended Brand' section. Assert all 4 testimonial buttons (Dr. Charlotte Wool, Dr. Stephen DeMeo, Kati Knudsen, Dr. Christopher B. Peltier) are present in the DOM.
    - expect: All 4 testimonial selector buttons are present at every breakpoint
    - expect: The active video region is visible
    - expect: No buttons are orphaned outside the visible content area

### 9. Product Listing Page

**Seed:** `tests/seed.spec.ts`

#### 9.1. TC-050: Product listing page renders header and product cards

**File:** `tests/parity/product-page/TC-050-product-listing.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to `${process.env.BASE_URL}/en-us/products`.
    - expect: Product listing page loads without 404
  2. Assert the banner/navigation landmark is visible with the Pampers logo and primary nav links.
    - expect: Header renders identically to the homepage header
    - expect: All primary nav links are present
  3. Assert at least 3 product cards are visible in the main content area. Each card should have a heading level 3 for the product name.
    - expect: Product cards are visible with product names
    - expect: Product count and names match between PROD and UAT

#### 9.2. TC-051: Product listing grid responsive layout at 375px and 1280px

**File:** `tests/parity/product-page/TC-051-product-listing-responsive.spec.ts`

**Steps:**
  1. Set viewport to 375×812. Navigate to `${process.env.BASE_URL}/en-us/products`.
    - expect: Product page loads at mobile width
  2. Evaluate that product cards stack in a single column (first two cards have different Y positions).
    - expect: Single-column layout at 375px
  3. Set viewport to 1280×800 and navigate to the same page. Evaluate first two cards' Y positions.
    - expect: Multi-column layout at 1280px (first two cards share similar Y position)
    - expect: Column count matches PROD and UAT

#### 9.3. TC-052: Product listing page category filter/tab controls exist and function

**File:** `tests/parity/product-page/TC-052-product-filters.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to `${process.env.BASE_URL}/en-us/products`.
    - expect: Product listing page loaded
  2. Inspect for any filter controls (radiogroup, tablist, or button group) that segment products by category.
    - expect: Filter controls are present (e.g. Diapers, Wipes, Pants, Training Pants tabs)
    - expect: Same filter labels are present on PROD and UAT
  3. Click a non-default filter option. Assert the product list updates.
    - expect: Product list refreshes to show filtered items
    - expect: URL or page state reflects the selected filter

#### 9.4. TC-053: Product card 'Learn more' links navigate to individual product pages

**File:** `tests/parity/product-page/TC-053-product-card-links.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to `${process.env.BASE_URL}/en-us/products`.
    - expect: Product listing loads
  2. Locate the first visible 'Learn more' link on a product card. Record the href. Assert it is a relative path starting with /products/.
    - expect: 'Learn more' link is visible
    - expect: href is a valid relative product detail path (e.g. /products/pampers-swaddlers-diapers)
  3. Click the 'Learn more' link.
    - expect: Browser navigates to the product detail page
    - expect: Page loads without 404 or error
    - expect: Product name heading is visible on the detail page

#### 9.5. TC-054: Visual checkpoint – Product listing at 992px

**File:** `tests/parity/product-page/TC-054-visual-992.spec.ts`

**Steps:**
  1. Set viewport to 992×768. Navigate to `${process.env.BASE_URL}/en-us/products`.
    - expect: Product listing page loaded at CRITICAL breakpoint
  2. Take Percy snapshot of the `main` landmark named 'Product Listing – 992px'.
    - expect: Snapshot captured
    - expect: PROD vs UAT diff shows no layout, filter tab, or card style regressions

### 10. Article Page

**Seed:** `tests/seed.spec.ts`

#### 10.1. TC-055: Article page loads with a main heading and body content

**File:** `tests/parity/article-page/TC-055-article-content.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to `${process.env.BASE_URL}/en-us/baby/diapering/article/how-to-change-a-diaper`.
    - expect: Article page loads without 404
  2. Assert: a `heading level 1` is visible with non-empty text. Assert a byline element with author text is visible. Assert body copy paragraphs are visible in the main landmark.
    - expect: Article h1 heading matches expected title 'How to Change a Diaper: Your Step-by-Step Guide'
    - expect: Byline contains author name
    - expect: Body paragraphs are present and readable
    - expect: Heading, byline, and body text match between PROD and UAT

#### 10.2. TC-056: Article page renders header navigation identically to homepage

**File:** `tests/parity/article-page/TC-056-article-header.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to `${process.env.BASE_URL}/en-us/baby/diapering/article/how-to-change-a-diaper`.
    - expect: Article page loads
  2. Assert all primary nav links (Products, Pampers Rewards, Pregnancy, Parenting, About Us, Sign in, Shop now) are present in the banner landmark.
    - expect: All 7 nav links are visible
    - expect: Nav structure is identical to the homepage header
    - expect: No nav link is missing in UAT that is present in PROD

#### 10.3. TC-057: Article page has a related articles section

**File:** `tests/parity/article-page/TC-057-related-articles.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to `${process.env.BASE_URL}/en-us/baby/diapering/article/how-to-change-a-diaper`. Scroll to the bottom of the article content.
    - expect: Related articles section is visible
  2. Assert that at least 2 related article card links are present, each with a heading and a valid internal href.
    - expect: Related article cards are present and navigable
    - expect: Card count matches between PROD and UAT
    - expect: Card hrefs are consistent between environments

#### 10.4. TC-058: Article page responsive layout at 375px – single column, readable text

**File:** `tests/parity/article-page/TC-058-article-responsive-375.spec.ts`

**Steps:**
  1. Set viewport to 375×812. Navigate to `${process.env.BASE_URL}/en-us/baby/diapering/article/how-to-change-a-diaper`.
    - expect: Article page loads at mobile width
  2. Assert the article `main` content width is not wider than the viewport (check bounding box). Assert the h1 heading is visible without overflow.
    - expect: Article content is constrained to viewport width
    - expect: H1, byline, and body text are fully visible — no horizontal overflow
    - expect: Mobile layout matches PROD layout

#### 10.5. TC-059: Visual checkpoint – Article page at 1280px

**File:** `tests/parity/article-page/TC-059-visual-1280.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to `${process.env.BASE_URL}/en-us/baby/diapering/article/how-to-change-a-diaper`.
    - expect: Article page loaded at desktop width
  2. Take Percy snapshot of the article `main` content area named 'Article Page – 1280px'.
    - expect: Snapshot captured
    - expect: PROD vs UAT diff shows no differences in heading styles, byline, body typography, hero image, or sidebar layout

### 11. Category / Listing Page

**Seed:** `tests/seed.spec.ts`

#### 11.1. TC-060: Category page loads with product list headings and filter controls

**File:** `tests/parity/category-page/TC-060-category-listing.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to `${process.env.BASE_URL}/en-us/products/diapers`.
    - expect: Category page for Diapers loads without 404
  2. Assert: a page heading (level 1 or 2) describing the category is visible. Assert at least 3 product card headings are present in the main landmark.
    - expect: Category heading is visible
    - expect: At least 3 product cards are rendered
    - expect: Heading text and product list match between PROD and UAT

#### 11.2. TC-061: Category page header is consistent with homepage header

**File:** `tests/parity/category-page/TC-061-category-header.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to `${process.env.BASE_URL}/en-us/products/diapers`.
    - expect: Category page loads
  2. Assert all 7 primary nav links are visible in the banner landmark.
    - expect: Nav structure matches the homepage header
    - expect: All nav links navigable
    - expect: No link missing in UAT vs PROD

#### 11.3. TC-062: Category page product grid layout at 375px and 992px CRITICAL

**File:** `tests/parity/category-page/TC-062-category-responsive.spec.ts`

**Steps:**
  1. Set viewport to 375×812. Navigate to `${process.env.BASE_URL}/en-us/products/diapers`.
    - expect: Category page loaded at 375px
  2. Evaluate first two product cards: assert they stack vertically (different Y positions).
    - expect: Single-column layout at 375px
  3. Set viewport to 992×768 and navigate to the same URL. Re-evaluate first two product cards.
    - expect: Multi-column layout at 992px — first two cards are in the same row
    - expect: Column count at 992px is identical between PROD and UAT

#### 11.4. TC-063: Category filter controls function and update the product list

**File:** `tests/parity/category-page/TC-063-category-filters.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to `${process.env.BASE_URL}/en-us/products/diapers`.
    - expect: Category page loaded
  2. Identify any sort or filter controls (e.g. radiogroup, combobox, or button group). Record the initial product heading list. Apply a filter or sort option.
    - expect: Product list updates after filter/sort is applied
    - expect: Filter controls behave identically on PROD and UAT

#### 11.5. TC-064: Category page footer renders consistently with homepage footer

**File:** `tests/parity/category-page/TC-064-category-footer.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to `${process.env.BASE_URL}/en-us/products/diapers`. Scroll to footer.
    - expect: Footer is visible on category page
  2. Assert all 3 footer nav columns (Pampers, Contact, Privacy & Settings) are present with their link lists. Assert social media links (Instagram, TikTok, Twitter, Facebook, Youtube, Pinterest) are present.
    - expect: Footer structure is identical to homepage footer
    - expect: All nav columns and social links are present
    - expect: No footer elements missing in UAT vs PROD

#### 11.6. TC-065: Visual checkpoint – Category page at 992px CRITICAL

**File:** `tests/parity/category-page/TC-065-visual-992.spec.ts`

**Steps:**
  1. Set viewport to 992×768. Navigate to `${process.env.BASE_URL}/en-us/products/diapers`.
    - expect: Category page loaded at CRITICAL 992px breakpoint
  2. Take Percy snapshot of the `main` landmark named 'Category Page – 992px'.
    - expect: Snapshot captured
    - expect: PROD vs UAT diff shows no differences in grid layout, filter controls, product cards, or page heading styles

#### 11.7. TC-066: Category page – Extended menu in footer expands correctly

**File:** `tests/parity/category-page/TC-066-extended-menu.spec.ts`

**Steps:**
  1. Set viewport to 1280×800. Navigate to `${process.env.BASE_URL}/en-us/products/diapers`. Scroll to the footer extended menu area.
    - expect: Extended menu accordion button is present in the footer
  2. Click the extended menu accordion button. Inspect aria-expanded attribute after click.
    - expect: aria-expanded transitions from false to true
    - expect: Expanded menu content panel becomes visible
    - expect: Expand/collapse behaviour is identical on PROD and UAT
