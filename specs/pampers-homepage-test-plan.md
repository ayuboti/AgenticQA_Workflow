# Pampers US Homepage Comprehensive Test Plan

## Application Overview

Comprehensive QA test plan for the Pampers US homepage (https://www.pampers.com/en-us). The page title is "Diapers, Baby Care, and Parenting Information | Pampers US". The homepage includes: a sticky header with navigation links (Logo, Products, Pampers Rewards, Pregnancy, Parenting, About Us, Sign in, Shop now, Search); a 3-slide hero carousel with slides for Smart Sleep Coach, Spring into Savings / Rewards App, and Save on Pampers; an Our Products section with Pants/Diapers/Wipes tabs and 5 product cards (Swaddlers, AMORE, Zzz, Pure, Baby-Dry) with a product image carousel and Learn more CTA; a Find My Perfect Diaper CTA; a Care is Our Legacy section with three pillars (Trusted Protection, #1 Choice of NICU Professionals, Certified by Experts); a Pampers for Every Step of the Journey section with 6 milestone links (Newborn, Better Sleep, Crawling, Walking, Potty Training, Best of Pampers) and Find your match CTA; a Discover Our Rewards Program section with app screenshot, Rewards logo, copy, and Download app CTA; a #1 Pediatrician Recommended Brand section with 4 testimonial cards (Dr. Charlotte Wool, Dr. Stephen DeMeo, Kati Knudsen, Dr. Christopher B. Peltier) with video controls; a Behind Every Baby As They Size Up section with Learn more CTA; an Expert Advice for Parents section with a 6-slide article carousel featuring article cards with category labels, read times, headings, bylines, and Read more links; and a footer with newsletter signup, social icons (Instagram, TikTok, Twitter, Facebook, YouTube, Pinterest), three navigation columns (Pampers, Contact, Privacy & Settings), language toggles (English/Spanish), country change link, Extended Menu accordion button, and P&G copyright.

## Test Scenarios

### 1. Header Navigation

**Seed:** `tests/seed.spec.ts`

#### 1.1. HP-001: Pampers logo is visible and links to homepage

**File:** `tests/header/HP-001-logo-link.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: Page loads with title 'Diapers, Baby Care, and Parenting Information | Pampers US'
  2. Locate the Pampers logo image in the header navigation (link[aria-label='Home'] or link 'Home' with img child)
    - expect: Logo image is visible in the top-left area of the header
    - expect: Logo has a valid src attribute (not broken)
  3. Click the Pampers logo
    - expect: URL remains https://www.pampers.com/en-us or redirects back to the homepage
    - expect: No 404 or error page is displayed

#### 1.2. HP-002: Primary nav links render correctly

**File:** `tests/header/HP-002-nav-links.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: Page loads successfully
  2. Inspect the main navigation list and verify all expected links are present: Products, Pampers Rewards, Pregnancy, Parenting, About Us, Sign in, Shop now
    - expect: All 7 navigation links are visible and readable
    - expect: No nav item text is truncated or overlapping
  3. Verify the Search button (icon button) is present next to Shop now
    - expect: Search button with an icon is visible in the header

#### 1.3. HP-003: Products nav link navigates to /en-us/products

**File:** `tests/header/HP-003-products-nav.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: Homepage loads
  2. Click the 'Products' navigation link in the header
    - expect: Browser navigates to a URL containing /en-us/products
    - expect: Products page loads without errors

#### 1.4. HP-004: Pampers Rewards nav link navigates to /en-us/rewards

**File:** `tests/header/HP-004-rewards-nav.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: Homepage loads
  2. Click the 'Pampers Rewards' link in the header navigation
    - expect: Browser navigates to a URL containing /en-us/rewards
    - expect: Rewards page loads without errors

#### 1.5. HP-005: Pregnancy nav link navigates to /en-us/pregnancy

**File:** `tests/header/HP-005-pregnancy-nav.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: Homepage loads
  2. Click the 'Pregnancy' navigation link
    - expect: Browser navigates to a URL containing /en-us/pregnancy
    - expect: Page loads without errors

#### 1.6. HP-006: About Us nav link navigates to /en-us/about-us

**File:** `tests/header/HP-006-about-us-nav.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: Homepage loads
  2. Click the 'About Us' navigation link
    - expect: Browser navigates to a URL containing /en-us/about-us
    - expect: Page loads without errors

#### 1.7. HP-007: Sign in link navigates to auth/register page

**File:** `tests/header/HP-007-sign-in-nav.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: Homepage loads
  2. Click the 'Sign in' link in the header
    - expect: Browser navigates to a URL containing /en-us/auth?flowname=register
    - expect: Sign in / registration page is displayed

#### 1.8. HP-008: Shop now CTA link navigates to /products

**File:** `tests/header/HP-008-shop-now.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: Homepage loads
  2. Click the 'Shop now' link (styled as a button) in the header
    - expect: Browser navigates to a URL containing /products
    - expect: No 404 is displayed

#### 1.9. HP-009: Search icon opens search interface

**File:** `tests/header/HP-009-search-icon.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: Homepage loads
  2. Click the Search button (button[name='Search']) in the header
    - expect: A search input field or search overlay becomes visible
    - expect: User can type a search query into the search field
  3. Type 'Swaddlers' into the search input and press Enter
    - expect: Search results page loads or results are displayed related to 'Swaddlers'

#### 1.10. HP-010: Parenting nav link is present (href='#') – no navigation on click

**File:** `tests/header/HP-010-parenting-nav.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: Homepage loads
  2. Inspect the 'Parenting' nav link and verify its href value
    - expect: The link has href='#' indicating it is a placeholder or triggers a sub-menu
    - expect: Clicking it does not navigate away from the homepage or opens a mega-menu dropdown

#### 1.11. HP-011: Skip to main content and skip to search accessibility links are present

**File:** `tests/header/HP-011-skip-links.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: Homepage loads
  2. Tab to the top of the page using keyboard; inspect for 'Skip to main content' and 'Skip to search' links
    - expect: Both skip links are present in the DOM, target '#to-main-content' and '#to-search' respectively
    - expect: Links become visible on keyboard focus
  3. Click or activate 'Skip to main content' link
    - expect: Focus moves to the main content area of the page, bypassing the header

#### 1.12. HP-012: Header is visible and not obstructed at 1280px desktop viewport

**File:** `tests/header/HP-012-responsive-desktop.spec.ts`

**Steps:**
  1. Set viewport to 1280x800 and navigate to https://www.pampers.com/en-us
    - expect: All header elements (logo, nav links, Shop now, Search) are fully visible without overlapping or overflow

#### 1.13. HP-013: Header collapses to hamburger menu at 768px tablet viewport

**File:** `tests/header/HP-013-responsive-tablet.spec.ts`

**Steps:**
  1. Set viewport to 768x1024 and navigate to https://www.pampers.com/en-us
    - expect: Header adapts: either a hamburger/menu icon appears, or all nav items remain accessible
  2. If hamburger icon is present, click it
    - expect: Navigation menu expands showing all nav items: Products, Pampers Rewards, Pregnancy, Parenting, About Us, Sign in, Shop now

#### 1.14. HP-014: Header is navigable via keyboard (tab order)

**File:** `tests/header/HP-014-keyboard-nav.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: Homepage loads
  2. Press Tab repeatedly from the top of the page and track focus indicators through header elements
    - expect: Each focusable header element (logo, nav links, Sign in, Shop now, Search) receives visible focus in a logical left-to-right order
    - expect: No focus traps appear in the header

### 2. Hero Carousel

**Seed:** `tests/seed.spec.ts`

#### 2.1. HP-015: Hero carousel first slide is visible on load

**File:** `tests/hero/HP-015-first-slide.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: Homepage loads
  2. Observe the hero carousel section immediately below the header
    - expect: Slide 1 ('Spring into Savings' – Rewards App) is the active selected slide
    - expect: The slide heading is visible and readable
    - expect: The slide paragraph text 'with the FREE Rewards App!' is present
    - expect: A 'Download now' CTA link is visible

#### 2.2. HP-016: Hero carousel slide navigation – next arrow

**File:** `tests/hero/HP-016-next-arrow.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and locate the hero carousel
    - expect: Slide 1 is active (slide indicator 1 of 3 is selected)
  2. Click the 'Go to next slide' button (right arrow)
    - expect: Carousel transitions to Slide 2
    - expect: Slide indicator 2 of 3 becomes selected
    - expect: Slide 2 content is visible (Save on Pampers / $10 off copy)
  3. Click the 'Go to next slide' button again
    - expect: Carousel transitions to Slide 3
    - expect: Slide indicator 3 of 3 is selected
    - expect: Slide 3 content is visible (Smart Sleep Coach content)
  4. Click the 'Go to next slide' button a third time
    - expect: Carousel wraps back to Slide 1 (or cycles to the first slide)

#### 2.3. HP-017: Hero carousel slide navigation – previous arrow

**File:** `tests/hero/HP-017-prev-arrow.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: Slide 1 is active
  2. Click the 'Go to previous slide' button (left arrow)
    - expect: Carousel transitions to the last slide (Slide 3) or loops back correctly
    - expect: Slide indicator updates accordingly

#### 2.4. HP-018: Hero carousel dot/tab pagination indicators

**File:** `tests/hero/HP-018-pagination-dots.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: 3 tab indicators are visible in the Slide navigation tablist (Go to slide 1 of 3, Go to slide 2 of 3, Go to slide 3 of 3)
  2. Click 'Go to slide 2 of 3' tab
    - expect: Carousel jumps to Slide 2
    - expect: Tab 2 indicator is now in selected state
    - expect: Slide 2 content is visible
  3. Click 'Go to slide 3 of 3' tab
    - expect: Carousel jumps to Slide 3
    - expect: Tab 3 indicator is selected
  4. Click 'Go to slide 1 of 3' tab
    - expect: Carousel returns to Slide 1
    - expect: Tab 1 indicator is selected

#### 2.5. HP-019: Hero carousel CTA – Download now (Spring into Savings)

**File:** `tests/hero/HP-019-cta-download-now.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and ensure Slide 1 (Spring into Savings) is active
    - expect: Slide 1 heading 'Spring into Savings' is visible
  2. Click the 'Download now' link on Slide 1
    - expect: Browser navigates to the Adjust tracking URL for the Rewards App
    - expect: The ultimate destination is either the Pampers app QR code page (/en-us/app-qr-code) or an app store page
    - expect: No 404 error occurs

#### 2.6. HP-020: Hero carousel CTA – Try it for free (Smart Sleep Coach)

**File:** `tests/hero/HP-020-cta-try-free.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and navigate to Slide 3 (Smart Sleep Coach) using the next arrow or dot indicator
    - expect: Slide 3 heading 'The app to solve your baby's sleep' is visible
  2. Click the 'Try it for free' link
    - expect: Browser navigates to the Smart Sleep Coach assessment URL (smartsleepcoach.com)
    - expect: No 404 or broken redirect occurs

#### 2.7. HP-021: Hero carousel auto-rotation behavior

**File:** `tests/hero/HP-021-auto-rotation.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and observe the hero carousel without interacting with it for 5–10 seconds
    - expect: If auto-rotation is enabled, the carousel advances from Slide 1 to Slide 2 automatically
    - expect: If auto-rotation is disabled, slides remain static until user interaction
  2. If auto-rotation is active, verify the slide indicator updates correspondingly
    - expect: Pagination dot updates to reflect the current active slide during auto-rotation

#### 2.8. HP-022: Hero carousel images are not broken

**File:** `tests/hero/HP-022-images-not-broken.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: Homepage loads
  2. For each of the 3 hero slides, verify the background or foreground image renders correctly (no broken image placeholder icons)
    - expect: All hero slide images load successfully with naturalWidth > 0
    - expect: No alt text fallback placeholder is displayed as a broken image

### 3. Our Products Section

**Seed:** `tests/seed.spec.ts`

#### 3.1. HP-023: Our Products section heading and Discover label are visible

**File:** `tests/products/HP-023-products-heading.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to the 'Our Products' section
    - expect: The label 'Discover' and the heading 'Our Products' are visible
    - expect: Three radio tabs are present: Pants, Diapers (default checked), Wipes

#### 3.2. HP-024: Diapers tab is selected by default and shows product cards

**File:** `tests/products/HP-024-diapers-tab-default.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to the 'Our Products' section
    - expect: The 'Diapers' radio button is checked by default
  2. Verify 5 product cards are displayed: Pampers® Swaddlers™ (4.8/5), Pampers® AMORE™ Diapers (4.8/5), Pampers® Zzz (3.7/5), Pampers® Pure (4.7/5), Pampers® Baby-Dry™ (4.5/5)
    - expect: All 5 product cards are visible with their names, category tags (DIAPERS), feature tags (e.g., DRYNESS & COMFORT, HYPOALLERGENIC, MORE ABSORBENT), and star ratings

#### 3.3. HP-025: Pants tab switches product cards to Pants products

**File:** `tests/products/HP-025-pants-tab.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to the 'Our Products' section
    - expect: Diapers tab is active by default
  2. Click the 'Pants' radio tab
    - expect: Product cards update to display Pants products
    - expect: DIAPERS category label is replaced with a PANTS or equivalent label
    - expect: No layout break or blank card area appears

#### 3.4. HP-026: Wipes tab switches product cards to Wipes products

**File:** `tests/products/HP-026-wipes-tab.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to the 'Our Products' section
    - expect: Diapers tab is active by default
  2. Click the 'Wipes' radio tab
    - expect: Product cards update to display Wipes products
    - expect: Wipes-related product names and category tags appear
    - expect: No errors or blank sections

#### 3.5. HP-027: Product image carousel – next and previous buttons

**File:** `tests/products/HP-027-product-image-carousel.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us, scroll to the product section, and locate the product image carousel (10 grouped product images)
    - expect: Product images are visible in a carousel (Groups 1–10 are present)
  2. Click the 'Go to next slide' button within the product image carousel
    - expect: The product image carousel advances to the next image group
    - expect: No JavaScript error is thrown
  3. Click the 'Go to previous slide' button
    - expect: The product image carousel returns to the previous image group

#### 3.6. HP-028: Learn more CTA links to a valid product page

**File:** `tests/products/HP-028-learn-more-cta.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us, scroll to the 'Our Products' section
    - expect: The Learn more link is visible below the product card carousel
  2. Click 'Learn more about Pampers® Swaddlers™'
    - expect: Browser navigates to /products/pampers-swaddlers-diapers
    - expect: No 404 error is displayed

#### 3.7. HP-029: Product star ratings are displayed with numeric values

**File:** `tests/products/HP-029-star-ratings.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and view the Diapers tab product cards
    - expect: Each product card shows a numeric rating (e.g., '4.8', '4.8', '3.7', '4.7', '4.5')
    - expect: Star images render correctly (filled and empty stars)
    - expect: ARIA label on ratings reads e.g. '4.8 out of 5 stars rating'

#### 3.8. HP-030: Products section is responsive at 375px mobile viewport

**File:** `tests/products/HP-030-responsive-mobile.spec.ts`

**Steps:**
  1. Set viewport to 375x812 and navigate to https://www.pampers.com/en-us, scroll to the 'Our Products' section
    - expect: Tabs (Pants, Diapers, Wipes) are still accessible and tappable
    - expect: Product cards are displayed in a mobile-friendly layout without horizontal overflow
    - expect: Star ratings are legible at mobile size

### 4. Find My Perfect Diaper CTA

**Seed:** `tests/seed.spec.ts`

#### 4.1. HP-031: Find My Perfect Diaper CTA is visible and links to the quiz

**File:** `tests/cta/HP-031-find-perfect-diaper.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll past the products section
    - expect: A paragraph reading 'Not sure what baby needs?' is visible
    - expect: A 'Find My Perfect Diaper' link with an arrow icon is present
  2. Click the 'Find My Perfect Diaper' link
    - expect: Browser navigates to https://www.pampers.com/en-us/quizzes/find-the-perfect-diaper
    - expect: The diaper quiz page loads without errors

### 5. Care is Our Legacy Section

**Seed:** `tests/seed.spec.ts`

#### 5.1. HP-032: Care is Our Legacy section renders all three pillars

**File:** `tests/legacy/HP-032-care-pillars.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to the 'Care is Our Legacy' section
    - expect: The label 'Why Pampers?' and heading 'Care is Our Legacy' are visible
    - expect: Descriptive paragraph 'Chosen by millions for 60+ years...' is present
  2. Verify the three pillar cards are visible with their headings and descriptions
    - expect: Pillar 1: 'Trusted Protection' with description 'Going beyond industry standards to ensure the best for your baby'
    - expect: Pillar 2: '#1 Choice of NICU Professionals' with description 'Thoughtfully made to protect even the most delicate skin'
    - expect: Pillar 3: 'Certified by Experts' with description 'Externally Accredited & Dermatologically-Approved'

#### 5.2. HP-033: Care is Our Legacy pillar icons/images load correctly

**File:** `tests/legacy/HP-033-care-images.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us, scroll to 'Care is Our Legacy' section
    - expect: Homepage loads
  2. Inspect each pillar icon/image for naturalWidth > 0 (not broken)
    - expect: Icon for 'Trusted Protection' (science/testing icon) loads
    - expect: Image for '#1 Choice of NICU Professionals' (hand holding preemie diaper) loads
    - expect: Image for 'Certified by Experts' (Skin Health Alliance certification) loads
    - expect: Pampers heart logo at the bottom-right of the section loads

### 6. Pampers for Every Step of the Journey

**Seed:** `tests/seed.spec.ts`

#### 6.1. HP-034: Journey section shows all 6 milestone links

**File:** `tests/journey/HP-034-milestone-links.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to 'Pampers for Every Step of the Journey'
    - expect: Section heading 'Pampers for Every Step of the Journey' is visible
    - expect: Label 'What milestone is your little one discovering?' is present
  2. Verify all 6 milestone links are present: Newborn, Better Sleep, Crawling, Walking, Potty Training, Best of Pampers
    - expect: All 6 milestone tiles are visible with their labels and 'See more' links

#### 6.2. HP-035: Journey milestone links navigate to correct product pages

**File:** `tests/journey/HP-035-milestone-navigation.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: Homepage loads
  2. Click the 'Newborn See more' link
    - expect: URL navigates to /products/newborn-products
    - expect: Newborn products page loads
  3. Go back; click 'Potty Training See more'
    - expect: URL navigates to /products/potty-training-pants
    - expect: Potty training products page loads
  4. Go back; click 'Best of Pampers See more'
    - expect: URL navigates to /products/bestsellers
    - expect: Bestsellers page loads

#### 6.3. HP-036: Find your match CTA links to the quiz

**File:** `tests/journey/HP-036-find-your-match.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us, scroll to 'Pampers for Every Step of the Journey'
    - expect: The 'Find your match' link is visible next to the section heading
  2. Click 'Find your match'
    - expect: Browser navigates to https://www.pampers.com/en-us/quizzes/find-the-perfect-diaper
    - expect: Quiz page loads without errors

### 7. Discover Our Rewards Program

**Seed:** `tests/seed.spec.ts`

#### 7.1. HP-037: Rewards section displays program copy and app screenshot

**File:** `tests/rewards/HP-037-rewards-section.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to 'Discover Our Rewards Program'
    - expect: Label 'Save on Pampers' and heading 'Discover Our Rewards Program' are visible
  2. Verify the rewards section content
    - expect: App screenshot image (hand holding phone showing rewards homescreen) loads without being broken
    - expect: Pampers Rewards logo image loads
    - expect: Heading 'Start saving now with Pampers!' is present
    - expect: Body copy mentioning '$10 off for every 10 diaper scans' is visible

#### 7.2. HP-038: Download app CTA in Rewards section links to app download

**File:** `tests/rewards/HP-038-download-app-cta.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us, scroll to 'Discover Our Rewards Program'
    - expect: The 'Download app' link is visible
  2. Click the 'Download the Pampers Rewards App' (Download app) link
    - expect: Browser navigates to the Adjust tracking URL for the Rewards App
    - expect: The fallback destination is /en-us/app-qr-code or an app store page
    - expect: No 404 error occurs

### 8. #1 Pediatrician Recommended Brand

**Seed:** `tests/seed.spec.ts`

#### 8.1. HP-039: Pediatrician section heading and 4 testimonial cards are visible

**File:** `tests/pediatrician/HP-039-testimonial-cards.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to the '#1 Pediatrician Recommended Brand' section
    - expect: Section heading '#1 Pediatrician Recommended Brand' is visible with badge/logo
  2. Verify 4 testimonial cards appear with the professional's name and location
    - expect: Card 1: Dr. Charlotte Wool – York, PA
    - expect: Card 2: Dr. Stephen DeMeo – Raleigh, NC
    - expect: Card 3: Kati Knudsen – Portland, OR
    - expect: Card 4: Dr. Christopher B. Peltier – Cincinnati, OH

#### 8.2. HP-040: First testimonial video – play/pause controls

**File:** `tests/pediatrician/HP-040-video-controls.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us, scroll to '#1 Pediatrician Recommended Brand' section
    - expect: The first video (Dr. Charlotte Wool) is playing by default or paused with a play button visible
  2. Click the 'Pause video - Dr. Charlotte Wool' button
    - expect: The video pauses
    - expect: Button state changes to indicate it is now paused (play option available)
  3. Click the 'Unmute video - Dr. Charlotte Wool' button
    - expect: Video audio is unmuted
    - expect: Button state changes to indicate muted/unmuted status

#### 8.3. HP-041: Clicking a testimonial card activates that expert's video

**File:** `tests/pediatrician/HP-041-card-switch-video.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us, scroll to the testimonial section. Note that Dr. Charlotte Wool's video is active by default.
    - expect: Dr. Charlotte Wool card is visually highlighted/selected
  2. Click the card for Dr. Stephen DeMeo (currently disabled/inactive)
    - expect: The video for Dr. Stephen DeMeo becomes active
    - expect: The 'Play video - Dr. Stephen DeMeo' button changes from disabled to enabled or plays automatically
    - expect: The testimonial description for Dr. Stephen DeMeo is shown ('Neonatologist')

#### 8.4. HP-042: Testimonial descriptions match the displayed professional

**File:** `tests/pediatrician/HP-042-testimonial-descriptions.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us, scroll to the '#1 Pediatrician Recommended Brand' section
    - expect: Homepage loads
  2. Inspect the text descriptions under each video/card
    - expect: Dr. Charlotte Wool: 'I'm a nurse, scholar, and professor (PhD, RN, FAAN) with expertise in maternal-child research and educational strategies'
    - expect: Dr. Stephen DeMeo: 'I'm a Neonatologist (DO, MEd) specializing in the care of critically ill newborns...'
    - expect: Kati Knudsen: 'I've spent 25 years specializing in neonatal and pediatric physical therapy'
    - expect: Dr. Christopher B. Peltier: 'I'm a pediatrics and medical education expert (MD, FAAP) and the President of the Ohio Chapter of the American Academy of Pediatrics'

### 9. Behind Every Baby As They Size Up

**Seed:** `tests/seed.spec.ts`

#### 9.1. HP-043: Behind Every Baby section renders correctly

**File:** `tests/sizing/HP-043-size-up-section.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to the 'Behind Every Baby As They Size Up' section
    - expect: Section image (baby smiling on bed) is visible and not broken
    - expect: 'Care & Comfort' badge image is visible
    - expect: Heading 'Behind Every Baby As They Size Up' is present
    - expect: Subtitle 'Find the right fit to help avoid leaks' is visible

#### 9.2. HP-044: Learn more CTA links to diaper size chart article

**File:** `tests/sizing/HP-044-learn-more-size-chart.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us, scroll to 'Behind Every Baby As They Size Up' section
    - expect: A 'Learn more' link is visible within the section
  2. Click 'Learn more'
    - expect: Browser navigates to /en-us/baby/diapering/article/diaper-size-and-weight-chart
    - expect: Article page loads without errors

### 10. Expert Advice for Parents Section

**Seed:** `tests/seed.spec.ts`

#### 10.1. HP-045: Expert Advice section heading and See more articles CTA are visible

**File:** `tests/articles/HP-045-articles-heading.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to 'Expert Advice for Parents'
    - expect: Heading 'Expert Advice for Parents' is visible
    - expect: 'See more articles' link pointing to /en-us/baby is present

#### 10.2. HP-046: Article cards display category label, read time, heading, and Read more

**File:** `tests/articles/HP-046-article-cards.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to 'Expert Advice for Parents'
    - expect: At least 4 article cards are visible in the initial carousel slide
  2. For the first visible article card, inspect its content
    - expect: A category label is displayed (e.g., 'Tips', 'Product Deepdive', 'Diapering Challenges')
    - expect: A read time is displayed (e.g., '11 min read', '8 min read')
    - expect: Article heading is present (e.g., 'How Much Sleep Does a Toddler Need?')
    - expect: Author name or byline is visible
    - expect: A 'Read more' CTA is present within the article card

#### 10.3. HP-047: Article cards link to correct article pages

**File:** `tests/articles/HP-047-article-links.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us, scroll to 'Expert Advice for Parents'
    - expect: Article cards are visible
  2. Click the first article card (toddler sleep article)
    - expect: Browser navigates to /toddler/sleep/article/understanding-toddler-sleep
    - expect: Article page loads without errors
    - expect: Article content is relevant to toddler sleep topic
  3. Go back; click a second article card (e.g., best overnight diapers)
    - expect: Browser navigates to /baby/diapering/article/best-diapers-for-nighttime
    - expect: Article page loads without errors

#### 10.4. HP-048: Article section carousel – 6 pagination indicators

**File:** `tests/articles/HP-048-article-carousel.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us, scroll to 'Expert Advice for Parents'
    - expect: 6 slide navigation tabs are visible (Go to slide 1 of 6 through Go to slide 6 of 6)
  2. Click 'Go to slide 2 of 6' dot indicator
    - expect: Carousel advances to slide 2, showing the next set of article cards
    - expect: Slide 2 indicator is selected
  3. Click the 'Go to previous slide' button
    - expect: Carousel returns to slide 1
    - expect: Slide 1 indicator is selected

#### 10.5. HP-049: See more articles CTA navigates to /en-us/baby

**File:** `tests/articles/HP-049-see-more-articles.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us, scroll to 'Expert Advice for Parents'
    - expect: 'See more articles' link is visible
  2. Click 'See more articles'
    - expect: Browser navigates to https://www.pampers.com/en-us/baby
    - expect: Baby articles/parenting articles page loads without errors

#### 10.6. HP-050: Article thumbnail images load correctly

**File:** `tests/articles/HP-050-article-images.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us, scroll to 'Expert Advice for Parents'
    - expect: Homepage loads
  2. Verify all visible article card thumbnail images are loaded (naturalWidth > 0, no broken image icons)
    - expect: All 4+ visible article thumbnails are properly loaded images with descriptive alt text

### 11. Footer

**Seed:** `tests/seed.spec.ts`

#### 11.1. HP-051: Footer newsletter signup – valid email submission

**File:** `tests/footer/HP-051-newsletter-signup.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to the footer
    - expect: Footer is visible with Pampers logo, newsletter section, and navigation columns
  2. Click the 'Your email address' text input in the footer
    - expect: Input field receives focus
  3. Type a valid email address: 'testuser@example.com'
    - expect: Email address is typed correctly into the field
  4. Click the 'Join the club' button
    - expect: A success message or confirmation is shown (e.g., subscription confirmed)
    - expect: No JavaScript errors are thrown
    - expect: User is not navigated away from the page unexpectedly

#### 11.2. HP-052: Footer newsletter signup – invalid email shows error

**File:** `tests/footer/HP-052-newsletter-invalid-email.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to the footer newsletter input
    - expect: Newsletter section is visible
  2. Type an invalid email address: 'notanemail'
    - expect: Input accepts the text
  3. Click 'Join the club' button
    - expect: An error message is shown indicating the email is invalid
    - expect: Subscription does not succeed
    - expect: User remains on the page

#### 11.3. HP-053: Footer newsletter signup – empty email shows error

**File:** `tests/footer/HP-053-newsletter-empty.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to the footer newsletter section
    - expect: Newsletter email field is empty
  2. Click 'Join the club' without entering any email
    - expect: An error message is displayed prompting the user to enter an email address
    - expect: No subscription request is sent

#### 11.4. HP-054: Social icons are present and link to correct platforms

**File:** `tests/footer/HP-054-social-icons.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to the footer social icons section
    - expect: 6 social icons are visible under 'Follow us on': Instagram, TikTok, Twitter, Facebook, YouTube, Pinterest
  2. Inspect the href values of each social icon link
    - expect: Instagram links to https://www.instagram.com/pampersus/
    - expect: TikTok links to https://www.tiktok.com/@pampers
    - expect: Twitter links to https://x.com/pampers
    - expect: Facebook links to https://www.facebook.com/Pampers
    - expect: YouTube links to https://www.youtube.com/user/Pampers
    - expect: Pinterest links to https://www.pinterest.com/Pampers/

#### 11.5. HP-055: Footer navigation columns – Pampers column links

**File:** `tests/footer/HP-055-pampers-column.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to the footer
    - expect: Footer navigation column 'Pampers' is visible
  2. Verify all links in the Pampers column are present
    - expect: Diapers → /en-us/products/diapers
    - expect: Wipes → /en-us/products/wipes
    - expect: Smart Sleep Coaching → https://baby.pampers.com/en-us/baby-sleep-coach-app
    - expect: What is Pampers Rewards? → /en-us/rewards
    - expect: Join Pampers Rewards → /en-us/auth?flowname=register

#### 11.6. HP-056: Footer navigation columns – Contact column links

**File:** `tests/footer/HP-056-contact-column.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to the footer Contact column
    - expect: Contact navigation column is visible with its heading
  2. Verify all links in the Contact column
    - expect: Contact Us → https://support.pampers.com/hc/en-us
    - expect: Careers → https://www.pgcareers.com/
    - expect: Editorial Guidelines and Contributors → /en-us/about-us/editorial-guidelines-and-contributors
    - expect: Terms and Conditions → https://www.pg.com/en_US/terms_conditions/index.shtml
    - expect: Privacy → https://privacypolicy.pg.com/en-US/
    - expect: Consumer Health Data Privacy Policy → https://privacypolicy.pg.com/CHD-en

#### 11.7. HP-057: Footer Privacy & Settings column links

**File:** `tests/footer/HP-057-privacy-settings-column.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us, scroll to footer 'Privacy & Settings' column
    - expect: Privacy & Settings column is visible
  2. Verify all links in the Privacy & Settings column
    - expect: Your privacy choices → https://preferencecenter.pg.com/en-us/
    - expect: Cookies → https://privacypolicy.pg.com/
    - expect: Site Map → /en-us/sitemap
    - expect: PG Site → https://us.pg.com/
    - expect: Accredited Business → https://www.bbb.org/...
    - expect: Do Not Sell or Share My Personal Information / Opt-Out of Targeted Advertising → #onetrust

#### 11.8. HP-058: Language toggle – English and Spanish options present

**File:** `tests/footer/HP-058-language-toggle.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us, scroll to the footer Privacy & Settings section
    - expect: A Language selector is visible with 'English' and 'Spanish' options
  2. Click the 'Spanish' language link
    - expect: Browser navigates to https://www.pampers-es.com/es-us or equivalent Spanish language version of the site
    - expect: Page content appears in Spanish
  3. Verify the 'English' link has href='#' (current language)
    - expect: English link does not navigate away from the current page when clicked

#### 11.9. HP-059: Change country/region link navigates to country selector

**File:** `tests/footer/HP-059-country-selector.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us, scroll to the footer
    - expect: 'Change country/region' link is visible in the footer
  2. Click 'Change country/region'
    - expect: Browser navigates to /en-us/country-selector
    - expect: Country selector page loads with a list of countries/regions

#### 11.10. HP-060: Extended Menu button expands/collapses accordion

**File:** `tests/footer/HP-060-extended-menu.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to the footer
    - expect: Extended Menu button is visible
  2. Click the 'Extended Menu' button
    - expect: An accordion or extended navigation section expands below the button
    - expect: Additional navigation sections are revealed (Pregnancy Topics, Parenting Topics, Tools, About Us)
  3. Click the 'Extended Menu' button again
    - expect: The accordion collapses and the extended navigation is hidden

#### 11.11. HP-061: Footer P&G copyright text and logo are present

**File:** `tests/footer/HP-061-copyright.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to the very bottom of the footer
    - expect: Procter & Gamble logo image is visible and not broken
    - expect: Copyright text '© 2026 Procter & Gamble' is displayed
    - expect: 'Terms & Conditions' link is present in the copyright paragraph and links to https://termsandconditions.pg.com/en-us/

#### 11.12. HP-062: Footer Pampers logo links to homepage

**File:** `tests/footer/HP-062-footer-logo.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to the footer
    - expect: Pampers logo is visible in the footer
  2. Click the footer Pampers logo link
    - expect: Browser navigates to https://www.pampers.com/en-us
    - expect: Homepage loads correctly

### 12. Accessibility and Cross-Viewport Tests

**Seed:** `tests/seed.spec.ts`

#### 12.1. HP-063: Page title is correct

**File:** `tests/accessibility/HP-063-page-title.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: Page title is exactly 'Diapers, Baby Care, and Parenting Information | Pampers US'

#### 12.2. HP-064: ARIA labels are present on interactive carousel elements

**File:** `tests/accessibility/HP-064-aria-labels.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: Homepage loads
  2. Inspect carousel navigation buttons for accessible names
    - expect: Hero carousel: 'Go to previous slide' and 'Go to next slide' buttons have accessible names
    - expect: Slide tabs: 'Go to slide 1 of 3', 'Go to slide 2 of 3', 'Go to slide 3 of 3' have accessible names
    - expect: Products image carousel: 'Go to previous slide' and 'Go to next slide' have accessible names
    - expect: Articles carousel: 'Go to slide 1 of 6' through 'Go to slide 6 of 6' tabs have accessible names

#### 12.3. HP-065: Images have descriptive alt text

**File:** `tests/accessibility/HP-065-alt-text.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: Homepage loads
  2. Inspect key images for alt text
    - expect: Instagram icon has alt='Instagram'
    - expect: TikTok icon has alt='Tiktok'
    - expect: Facebook icon has alt='Facebook'
    - expect: YouTube icon has alt='Youtube'
    - expect: Pinterest icon has alt='Pinterest'
    - expect: Twitter icon has alt='Twitter'
    - expect: Pampers footer logo has alt='Pampers home page'
    - expect: P&G logo has alt='Procter and Gamble logo'
    - expect: Care legacy images have meaningful alt text

#### 12.4. HP-066: Full homepage scroll – no JavaScript errors

**File:** `tests/accessibility/HP-066-no-js-errors.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll from top to bottom of the page
    - expect: No JavaScript console errors appear as sections come into view
    - expect: All lazy-loaded images load correctly as they enter the viewport

#### 12.5. HP-067: Responsive layout at 375px mobile – no horizontal overflow

**File:** `tests/accessibility/HP-067-responsive-mobile.spec.ts`

**Steps:**
  1. Set viewport to 375x812 and navigate to https://www.pampers.com/en-us
    - expect: Homepage loads without horizontal scroll bar
    - expect: No content is clipped or overflowing the viewport
  2. Scroll through key sections: header, hero, products, journey, rewards, articles, footer
    - expect: All sections are visible and readable at 375px width
    - expect: No text is overlapping or unreadable
    - expect: CTAs and buttons are tappable (minimum 44x44px touch target)

#### 12.6. HP-068: Responsive layout at 768px tablet – layout is correct

**File:** `tests/accessibility/HP-068-responsive-tablet.spec.ts`

**Steps:**
  1. Set viewport to 768x1024 and navigate to https://www.pampers.com/en-us
    - expect: Homepage loads without horizontal overflow
  2. Scroll through the homepage and observe key layout areas
    - expect: Header is appropriately displayed for tablet
    - expect: Hero carousel fills the width or appropriate responsive width
    - expect: Our Products section shows correct grid/card layout for tablet
    - expect: Footer columns stack or align properly for tablet

#### 12.7. HP-069: Focus indicators are visible on all interactive elements

**File:** `tests/accessibility/HP-069-focus-indicators.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us
    - expect: Homepage loads
  2. Tab through all interactive elements on the page (links, buttons, inputs, tabs)
    - expect: Every focused element displays a visible focus ring or outline
    - expect: Focus does not disappear or jump unexpectedly
    - expect: Focus order follows a logical top-to-bottom, left-to-right reading order

#### 12.8. HP-070: Do Not Sell / Opt-Out link is present

**File:** `tests/accessibility/HP-070-do-not-sell.spec.ts`

**Steps:**
  1. Navigate to https://www.pampers.com/en-us and scroll to the footer Privacy & Settings section
    - expect: 'Do Not Sell or Share My Personal Information / Opt-Out of Targeted Advertising' link is visible in the footer
  2. Inspect the link target (href='#onetrust')
    - expect: The link references the OneTrust privacy management tool
    - expect: Clicking the link triggers the privacy preference center or OneTrust consent modal
