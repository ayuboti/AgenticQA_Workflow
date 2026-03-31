# End-to-End QA Workflow with Natural Language - Pampers Homepage

## Workflow Overview

This workflow defines a complete 7-step QA process for testing the Pampers US homepage using MCP agents, Playwright, and text-based browser/terminal interactions.

Application URL: https://www.pampers.com/en-us

## Important Constraints

This workflow must operate in a no-vision environment.

Rules:

- Do not use image analysis
- Do not use screenshot analysis
- Do not rely on multimodal or vision capabilities
- Screenshots may be captured for evidence only
- All validation must be based on:
  - browser interaction
  - DOM inspection
  - visible text
  - URLs
  - page titles
  - element states
  - terminal output
  - console logs

Recommended execution style:

- Run one step at a time
- Do not run the full workflow in a single prompt
- Use terminal commands directly in VS Code terminal when executing Playwright tests
- Use the agent for planning, analysis, debugging, reporting, and code generation only

---

## STEP 1: Read User Story

### Prompt

I need to start a new QA workflow.

Please read the user story from:

user-stories/PAMPERS-001-homepage.md

Summarize:

- key requirements
- acceptance criteria
- testing scope
- key homepage areas to validate

### Expected Output

- Summary of the user story
- Acceptance criteria list
- Application URL
- Main homepage features to test

---

## STEP 2: Create Test Plan

### Prompt

Based on the user story PAMPERS-001, use the playwright-test-planner agent to create a complete homepage test plan.

Read the application URL from the user story, then explore the Pampers homepage using browser interaction only.

Create a comprehensive test plan that covers:

- happy path scenarios
- negative scenarios
- edge cases and boundary conditions
- navigation flow tests
- UI element validation
- responsive behavior
- accessibility-focused checks
- content visibility and layout consistency

Save the output as:

specs/pampers-homepage-test-plan.md

Each test scenario must include:

- test case title
- detailed steps
- expected result for each step
- test data if applicable

### Required Coverage

The test plan must cover at minimum:

#### Header Navigation

- Pampers logo
- Products
- Pampers Rewards
- Pregnancy
- Parenting
- About Us
- Sign in
- Shop now
- Search icon

#### Hero Carousel

- slide visibility
- CTA buttons
- left and right arrow controls
- pagination indicators
- auto-rotation behavior if applicable

#### Our Products Section

- Pants tab
- Diapers tab
- Wipes tab
- product cards
- product names
- ratings
- Learn more CTA
- carousel controls

#### Find My Perfect Diaper CTA

#### Care is Our Legacy Section

- Trusted Protection
- #1 Choice of NICU Professionals
- Certified by Experts

#### Pampers for Every Step of the Journey

- Newborn
- Better Sleep
- Crawling
- Walking
- Potty Training
- Best of Pampers
- Find your match CTA

#### Discover Our Rewards Program

- program copy
- QR code presence
- Download app CTA

#### #1 Pediatrician Recommended Brand

- testimonial cards
- names and locations
- carousel behavior if dynamic

#### Behind Every Baby As They Size Up

- Learn more CTA

#### Expert Advice for Parents

- article cards
- category labels
- read time
- Read more links
- See more articles CTA
- carousel controls

#### Footer

- newsletter email field
- Join the club button
- social icons
- footer navigation links
- privacy/settings links
- language option
- country/region link
- Extended Menu accordion

#### Extended Menu Sections

- Pregnancy Topics
- Parenting Topics
- Tools
- About Us

### Important Constraints

- Do not use screenshot analysis
- Do not use image-based reasoning
- Optional screenshots may be captured for documentation only
- Use browser observations and text content only

### Expected Output

- Complete test plan in markdown
- Clear, structured scenarios
- Text-based exploration notes only

---

## STEP 3: Perform Exploratory Testing

### Prompt

Now perform manual exploratory testing using Playwright MCP browser tools.

Read the test plan from:

specs/pampers-homepage-test-plan.md

Execute each test scenario defined in that plan.

### Execution Rules

1. Use Playwright browser tools to manually execute each test scenario
2. Follow the step-by-step instructions in each test case
3. Validate expected results against actual results using:
   - browser navigation
   - visible text
   - DOM inspection
   - URLs
   - page titles
   - element states
   - keyboard interaction
4. Capture screenshots for documentation only
5. Do not analyze screenshots or image attachments
6. Document findings in text only

### During exploratory testing, pay special attention to:

- header navigation opens correct destinations
- hero carousel controls work correctly
- CTA buttons open expected pages or external destinations
- product tabs update visible content correctly
- product cards display correct data
- journey cards route correctly
- rewards links work correctly
- article cards open valid article pages
- footer links are functional
- Extended Menu expands and collapses correctly
- search interaction works if available
- sign in opens expected authentication page
- shop now routes correctly
- social links open expected platforms
- newsletter form shows correct validation behavior
- language and country links are functional

### Document Findings

Include:

- test execution result for each scenario
- broken links or redirect issues
- missing validations
- unexpected behavior
- layout or responsiveness issues observed directly in browser
- lazy loading issues
- accessibility observations
- console errors if visible
- screenshot filenames or references as evidence only

### Important Constraints

- do not use screenshot analysis
- do not use image analysis
- do not rely on vision
- screenshots are evidence only
- all reasoning must be based on direct browser interaction and text output

### Expected Output

- manual test execution results
- text-based findings
- screenshot references only
- list of issues discovered

---

## STEP 4: Generate Automation Scripts

### Prompt

Now generate Playwright automation scripts using the playwright-test-generator agent.

Use these inputs:

1. specs/pampers-homepage-test-plan.md
2. exploratory testing results from Step 3 in text form only

Use only:

- selectors observed during browser interaction
- DOM observations
- URLs
- UI behavior observed directly
- terminal/log/debug output if available

Do not use screenshots or image attachments as input.

### Script Requirements

Generate Playwright TypeScript or JavaScript test files for the homepage scenarios.

Requirements:

- use stable selectors such as roles, labels, aria attributes, and data attributes
- avoid nth-child selectors and unstable generated classes
- add assertions using expect()
- use appropriate waits for dynamic content
- handle carousels, lazy loading, and delayed rendering
- include comments for complex logic
- use beforeEach and shared helpers where appropriate
- keep tests modular and maintainable
- support chromium at minimum
- optionally support firefox and webkit if environment allows

### Save scripts in:

tests/pampers-homepage/

### Suggested File Structure

- tests/pampers-homepage/header.spec.ts
- tests/pampers-homepage/hero-carousel.spec.ts
- tests/pampers-homepage/products-section.spec.ts
- tests/pampers-homepage/journey-section.spec.ts
- tests/pampers-homepage/rewards-section.spec.ts
- tests/pampers-homepage/testimonials.spec.ts
- tests/pampers-homepage/articles-section.spec.ts
- tests/pampers-homepage/footer.spec.ts
- tests/pampers-homepage/responsive.spec.ts

### After Generation

Do not run tests through image-based tooling.

Use terminal commands only for execution.

### Expected Output

- Playwright test files created
- stable selectors used
- scripts aligned with the test plan
- maintainable suite structure

---

## STEP 5: Execute and Heal Automation Tests

### Prompt

Now execute the generated automation scripts and heal any failures.

Use terminal-based Playwright execution.

### Important Rule

Do not ask the agent to execute tests using screenshot analysis or vision.
Run Playwright commands in the VS Code terminal directly.

### Terminal Commands

Examples:

```bash
npx playwright test tests/pampers-homepage/header.spec.ts --project=chromium --reporter=list
```

---

## STEP 6: Generate QA Defect Report

### Prompt

Based on the exploratory testing findings and automation test results, generate a QA defect report.

The report must be saved as:

specs/README.md

The report must include:

- Executive summary of test coverage
- Total test count and pass/fail breakdown
- List of confirmed defects with severity (Critical / High / Medium / Low)
- List of accessibility issues discovered
- Flaky test notes and root cause
- Recommendations

Use only findings from:

- exploratory testing observations
- automation test failure messages
- DOM inspection results

### Expected Output

- Defect report saved to specs/README.md
- Severity-classified issue list
- Recommendations for the development team

---

## STEP 7: Push to GitHub

### Prompt

Initialize a git repository, commit all project files, create a GitHub repository, and push.

Steps:

1. Run `git init` in the project root
2. Create a `.gitignore` excluding `node_modules/`, `test-results/`, `playwright-report/`
3. `git add` all relevant files
4. `git commit -m "feat: add Pampers homepage E2E test suite"`
5. Create a new GitHub repository named `AgenticQA_Workflow`
6. Push the commit to the main branch

### Expected Output

- GitHub repository created
- All test files, specs, user stories, and config pushed
- Repository URL returned
