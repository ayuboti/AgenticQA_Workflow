# Pampers US Homepage - Detailed Test Story

## Overview

This test story describes a comprehensive walkthrough of the Pampers US homepage (`https://www.pampers.com/en-us`) from the perspective of a first-time visitor.

It is structured as a narrative scenario that covers every section of the page, the user actions required to explore and interact with each element, and the expected outcomes for a successful experience.

It includes checks for:

- Content accuracy
- Navigation behavior
- Links
- Forms
- Accessibility
- Visual cues

Citations from the live site are included for factual references.

All times are relative to a visit on **30 March 2026** in the **Europe/Warsaw** timezone.

---

## Pre-conditions

- The visitor uses a modern web browser on a desktop or laptop.
- Browser cookies are accepted to allow the site to render content properly.
- No prior login or user account exists.
- The test uses the U.S. version of the site in English.
- A cookie banner and regional selector may appear on first visit, and the user accepts the defaults.

---

## Narrative Test Flow

## 1. Page Load and Hero Carousel

### 1.1 Navigate to the URL

The visitor enters:

`https://www.pampers.com/en-us`

in the browser address bar and loads the page.

### Expected Result

- The page loads quickly.
- The Pampers logo is visible in the header.

### 1.2 Header and Navigation Check

At the top of the page, verify that the following links and controls appear:

- Products
- Pampers Rewards
- Pregnancy
- Parenting
- About Us
- Search icon
- Sign in
- Shop now

### Expected Result

- All listed items are visible.
- All listed items are accessible.
- The header layout is stable and readable.

### 1.3 Hero Section Check

The landing hero is a carousel.

The first slide advertises the **Spring into Savings** rewards promotion with the heading:

`Spring into Savings with the FREE Rewards App!`

It describes that users can get:

`$10 off for every 10 diaper scans in Pampers Rewards App`

It also includes a **Download now** call-to-action button linking to an external app store destination such as `app.adjust.com`.

The slide also shows an image of a baby lying on a bed next to a smartphone showing the app.

### Expected Result

- The first hero slide is displayed correctly.
- The heading text is visible and accurate.
- The CTA button is visible and clickable.
- The image loads correctly without distortion.

### 1.4 Carousel Interaction

Use the arrow controls or swipe behavior to view additional slides.

The second slide promotes the sleep app with the heading:

`The app to solve your baby’s sleep`

and a CTA:

`Try it for free`

### Expected Result

- Carousel controls work correctly.
- The second slide loads correctly.
- Clicking the CTA opens the expected destination.
- The carousel auto-rotates every few seconds if designed to do so.
- Rotation pauses when hovered or focused.

---

## 2. Our Products Section

### 2.1 Identify Section

Scroll to the **Our Products** section.

It contains tabs or filter buttons labeled:

- Pants
- Diapers
- Wipes

The default view shows diapers.

### Expected Result

- The section is visible.
- The tab labels are readable.
- Diapers is selected by default.

### 2.2 Product Cards

Each card lists a product name and category, for example:

`Pampers® Swaddlers™ - Diapers - Dryness & Comfort - 4.8 / 5`

Use the arrow controls to browse additional cards such as:

- `Pampers® AMORE™ Diapers - Hypoallergenic`
- `Pampers® Zzz - More Absorbent`

### Expected Result

- Product cards are displayed correctly.
- Star ratings are visible and aligned.
- Category tags are visible and aligned.
- Carousel controls move between products correctly.

### 2.3 Interactivity

For each product card, click to open its detail page in a new tab if possible.

### Expected Result

- The opened page matches the selected product.
- The product page contains pricing information if available.
- The product page contains size information if available.
- The product page contains reviews if available.

After validation, return to the homepage.

### 2.4 Filters

Switch between:

- Pants
- Diapers
- Wipes

### Expected Result

- Product cards update accordingly.
- The active tab has a visual indicator such as highlight or underline.
- Keyboard navigation using the Tab key follows a logical order.

---

## 3. Care is Our Legacy Trust Section

### 3.1 Section Heading and Tagline

Continue scrolling to the **Care is Our Legacy** section.

It explains that Pampers has been:

`chosen by millions for 60+ years`

and is committed to keeping babies:

`dry, comfortable & protected`

### Expected Result

- Section heading is visible.
- Supporting text is visible and accurate.

### 3.2 Feature Icons

The section uses three illustrated icons with headings:

- **Trusted Protection**  
  Describes that Pampers goes beyond industry standards.

- **#1 Choice of NICU Professionals**  
  Emphasizes protection for the most delicate skin.

- **Certified by Experts**  
  States that products are externally accredited and dermatologically approved.

### Expected Result

- Each icon is displayed correctly.
- Each icon has alt text.
- Any tooltip or link associated with an icon works correctly.

### 3.3 Find Your Match Call-to-Action

The section ends with:

`Pampers for Every Step of the Journey`

and a button:

`Find your match`

### Expected Result

- Clicking the button opens a product finder or quiz.
- The tool loads correctly.
- The flow asks relevant questions such as baby age or baby needs.

---

## 4. Journey Milestone Cards

### 4.1 Visible Categories

Below the trust section, verify that milestone cards are displayed for:

- Newborn
- Better Sleep
- Crawling
- Walking
- Potty Training
- Best of Pampers

Each card should include:

- An image
- A title
- An arrow icon

### Expected Result

- All cards are visible.
- Images load correctly.
- Titles are readable.

### 4.2 Interaction

Click each card and verify expected behavior.

### Expected Result

- **Newborn** opens a page listing Pampers newborn-appropriate diapers and resources.
- **Better Sleep** links to sleep resources or the sleep-coaching app.
- **Crawling**, **Walking**, **Potty Training**, and **Best of Pampers** route to relevant product or article collections.

### 4.3 Hover and Focus States

### Expected Result

- Hovering over cards shows a subtle visual response such as scale or shadow.
- Cards are keyboard focusable.
- Screen readers can announce the card purpose correctly.

---

## 5. Rewards Program Promotion

### 5.1 Identify the Section

Locate the **Discover Our Rewards Program** section.

The section text invites users to:

`Start saving now with Pampers`

and explains:

`Get $10 off for every 10 diaper scans and earn extra bonuses when reaching new milestones`

### Expected Result

- Section content is visible.
- Promotional text is clear and readable.

### 5.2 Scan Instructions

Verify that the section states most boxes have two scans, making rewards easier to earn.

### Expected Result

- The scan explanation is visible.
- The wording is understandable.
- The content is not cut off or hidden.

### 5.3 Call-to-Action

The section includes:

- A QR code
- A `Download app` button

### Expected Result

- The QR code is high resolution.
- The QR code is scannable from a mobile phone.
- Clicking `Download app` opens the expected app-store destination in a new tab.

---

## 6. #1 Pediatrician Recommended Brand Testimonials

### 6.1 Heading and Layout

Scroll to the section labeled:

`#1 Pediatrician Recommended Brand`

The section displays names and locations of healthcare professionals such as:

- Dr. Charlotte Wool - York, PA
- Dr. Stephen DeMeo - Raleigh, NC
- Kati Knudsen - Portland, OR
- Dr. Christopher B. Peltier - Cincinnati, OH

### Expected Result

- The heading is visible.
- Names and locations are readable.
- Layout is aligned and stable.

### 6.2 Quotes

When selecting or hovering over a professional’s name, a testimonial or quote should appear.

Examples include descriptions such as:

- Dr. Charlotte Wool being a nurse, scholar, and professor with expertise in maternal-child research and educational strategies
- Dr. Peltier being a neonatologist specializing in critically ill newborn care

### Expected Result

- Each quote matches the selected healthcare professional.
- The displayed content updates correctly.
- No quote overlaps or truncation occurs.

### 6.3 Carousel Controls

If this section is implemented as a slider, test the controls.

### Expected Result

- Arrow navigation works correctly.
- Focus indicators are visible.
- The slider pauses on hover or keyboard interaction if applicable.

---

## 7. Behind Every Baby As They Size Up Section

### 7.1 Content Check

This section includes the heading:

`Behind Every Baby As They Size Up`

and the subtext:

`Find the right fit to help avoid leaks`

It contains an image showing a parent adjusting a baby’s diaper and a `Learn more` link.

### Expected Result

- Section heading and subtext are visible.
- The image loads correctly.
- Clicking `Learn more` opens an article about diaper sizing.

### Article Validation

Verify that the linked article includes guidance on choosing the right diaper size.

---

## 8. Expert Advice for Parents Article Feed

### 8.1 Section Heading

Confirm the section titled:

`Expert Advice for Parents`

appears below the sizing section.

### Expected Result

- Heading is visible and readable.

### 8.2 Article Cards

Several article cards should appear in a carousel.

Each card should include:

- A category label such as:
  - Tips
  - Product Deepdive
  - Diapering Challenges
  - Diapering
  - Skin & Diaper rash

- Estimated reading time such as:
  - 11 min read
  - 8 min read

- A title and brief description, for example:
  - `How Much Sleep Does a Toddler Need?`
  - `Best Overnight Diapers for Your Baby`
  - `How Often to Change a Newborn’s Diaper`
  - `Diapering Made Easy - Quick Solutions for Everyday Challenges`
  - `How to Change a Diaper`
  - `Choosing Comfort: Pampers Best Hypoallergenic Diapers for Sensitive Skin`

- A `Read more` link

### Expected Result

- Article cards render correctly.
- Labels and reading times are visible.
- Titles and descriptions are readable.
- `Read more` links are clickable.

### 8.3 Interactions

Click each article card or `Read more` link.

### Expected Result

- The correct article page opens.
- The category tag matches the destination content.
- The reading time shown on the card is consistent with the article page if applicable.
- Carousel arrows or swipe controls load additional articles correctly.
- The `See more articles` button opens the hub page listing parenting articles.

### 8.4 Accessibility

### Expected Result

- Each article card is keyboard focusable.
- Screen readers announce:
  - Article title
  - Category
  - Reading time
  - Read more CTA

---

## 9. Footer and Extended Menu

### 9.1 Primary Footer Content

At the bottom of the page, verify the Pampers tagline:

`Trusted for decades, Pampers supports families through every milestone with care, expertise, and a legacy of comfort that spans generations.`

### Expected Result

- The statement is visible.
- The statement is legible.

### 9.2 Newsletter Sign-up

Verify the footer includes:

- An email input with placeholder `Your email address`
- A `Join the club` button

### Expected Result

- Entering an invalid email such as `invalid` produces validation feedback.
- Entering a valid email enables submission behavior if designed that way.
- Do not actually submit personal data.

### 9.3 Social Media Icons

Check for icons linking to:

- Instagram
- TikTok
- Twitter
- Facebook
- YouTube
- Pinterest

### Expected Result

- All icons are present.
- Each icon opens the expected official Pampers social page in a new tab.

### 9.4 Footer Link Columns

Confirm three columns exist:

- Pampers
- Contact
- Privacy & Settings

#### Pampers Column

- Diapers
- Wipes
- Smart Sleep Coaching
- What is Pampers Rewards?
- Join Pampers Rewards

#### Contact Column

- Contact Us
- Careers
- Editorial Guidelines and Contributors
- Terms and Conditions
- Privacy
- Consumer Health Data Privacy Policy

#### Privacy & Settings Column

- Your privacy choices
- Cookies
- Site Map
- PG Site
- Additional related privacy links if present

### Expected Result

- Each footer link opens the correct destination.
- No broken links are present.

### 9.5 Extended Menu

Click the `Extended Menu` toggle.

Verify that categories appear for:

- Pregnancy Topics
- Parenting Topics
- Tools
- About Us

Examples of links that may appear:

- Pregnancy Symptoms
- Baby Name Generator
- Due Date Calculator
- Quality and Safety

### Expected Result

- The menu expands and collapses correctly.
- Several links navigate correctly.
- Keyboard navigation supports expanding and collapsing.
- Screen reader accessibility is preserved.

### 9.6 Language and Region Selection

Look for:

- `Language: English | Spanish`
- `Change country/region`

### Expected Result

- Clicking Spanish loads the Spanish version of the site.
- Returning to English works correctly.
- The country selector opens available country or region options.
- Avoid selecting a different country during the test if that changes market context.

### 9.7 Privacy Controls

Click options such as:

- `Your privacy choices`
- `Do Not Sell or Share My Personal Information / Opt-Out of Targeted Advertising`

if present.

### Expected Result

- A preference center loads.
- Privacy settings can be adjusted.
- Save or confirmation behavior works if exposed in the flow.

---

## 10. Header Navigation and Global Elements

### 10.1 Top Navigation Links

From anywhere on the page, click `Products`.

It should open a mega-menu or landing page categorizing:

- Diapers
- Pants
- Wipes
- Newborn
- Baby
- Toddler
- Other age or stage-based categories

Underlying categories may include:

- `By Category - Diapers, Pull On Diapers, Potty Training Pants, Wipes`
- `By Age & Stage - Newborn (0-3 months), Baby (3-12 months), Toddler (12+ months)`

### Expected Result

- The menu opens correctly on hover or click.
- Categories are visible.
- Links navigate correctly.

### 10.2 Rewards Navigation Item

Click `Pampers Rewards`.

### Expected Result

- The user lands on a Pampers Rewards page.
- The page includes rewards explanation and sign-up instructions.
- The content is consistent with homepage messaging.

### 10.3 Pregnancy and Parenting Navigation Items

Click `Pregnancy` and `Parenting`.

### Expected Result

- Each opens the correct knowledge hub or category page.

Use the search icon and search for a keyword such as:

`sleep`

### Expected Result

- Relevant search results appear.
- The search overlay or modal can be dismissed correctly.

### 10.4 Sign In and Shop Now

Click `Sign in`.

### Expected Result

- A login page opens with email and password fields.
- Do not enter real credentials.

Click `Shop now`.

### Expected Result

- The link redirects to a retailer partner or Pampers store page with product listings.

---

## 11. Non-Functional Checks

### 11.1 Responsiveness

Resize the browser window or simulate tablet and mobile widths.

### Expected Result

- Layout adjusts appropriately.
- Navigation collapses into a hamburger menu if designed that way.
- Images resize properly.
- Carousels remain usable and swipeable.

### 11.2 Performance

Use browser performance tools to measure load behavior.

### Expected Result

- No blocking scripts or broken assets are observed.
- Homepage loads in under 3 seconds on a high-speed connection.

### 11.3 Accessibility

Use keyboard navigation and an accessibility checker such as Lighthouse.

### Expected Result

- All interactive elements are reachable.
- Focus indicators are visible.
- Contrast ratios are acceptable.
- Images have alt text.
- ARIA labels are present where needed.
- Heading hierarchy is logical.

---

## Summary

This test story guides a tester through every major element of the Pampers US homepage.

By following these steps, a tester verifies that:

- The page content matches the live site
- Navigation is intuitive
- Links and call-to-action elements function correctly
- Forms and carousels behave as expected
- The site meets basic performance and accessibility standards

The citations provided highlight key pieces of on-page content that should match the tester’s observations.