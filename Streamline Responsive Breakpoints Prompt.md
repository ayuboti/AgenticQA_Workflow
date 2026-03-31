# PAMPERS ENV PARITY QA WORKFLOW (PROD vs UAT)

---

# USER STORY

## PAMPERS-002 - Production vs UAT Parity Validation

### User Story

As a QA engineer,  
I want to validate that the UAT environment matches Production across functionality, responsive behavior, and visual layout,  
so that changes (especially responsive breakpoint updates) do not introduce regressions before release.

---

## Goal

Validate that:

- PROD: https://www.pampers.com/en-us
- UAT: https://uat-02-en-us.pampers.com/en-us

match across:

- functionality
- DOM structure
- responsive behavior
- visual layout (via Percy)
- reusable components

---

## Scope

### Page Types

- Homepage
- Product page
- Article page
- Category/listing page

### Components

- Header / Navigation
- Hero / banners
- Product grids
- Carousels
- Journey cards
- Rewards section
- Articles section
- Footer
- Extended menu
- Search
- Sign-in entry
- Shop flow entry

---

## Breakpoints

Test at:

- 375
- 640
- 768
- 992 (CRITICAL)
- 1024
- 1280

---

## Acceptance Criteria

### Functional Parity

- Navigation works identically
- CTAs behave identically
- Links and redirects match

### Responsive Parity

- Layout transitions match across all breakpoints
- No early/late switching

### Breakpoint Consistency

- 992px behavior consistent
- No skipped breakpoint behavior

### Component Consistency

- Header, grids, carousels, footer behave the same

### Visual Parity (Percy)

- No layout regressions
- No overlaps, clipping, or missing elements

### JS Logic Consistency

- Breakpoint-based logic behaves the same
- No runtime issues

---

## Definition of Done

- Both envs tested
- Breakpoints validated
- Percy visual comparison complete
- Playwright tests stable
- Report created
- Artifacts committed to Git

---

# QA WORKFLOW

---

## IMPORTANT RULES

- Do NOT use vision or image analysis
- Do NOT rely on screenshots for reasoning
- Use DOM, browser interaction, and text
- Percy is used for visual comparison

---

## ENVIRONMENT CONFIG

BASELINE:
https://www.pampers.com/en-us

CANDIDATE:
https://uat-02-en-us.pampers.com/en-us

---

# STEP 1: READ USER STORY

Read this file.

Output:

- summary
- acceptance criteria
- scope
- key risks

---

# STEP 2: CREATE TEST PLAN

Use playwright-test-planner agent.

Save:
specs/pampers-env-parity-test-plan.md

---

## Must include:

### Pages

- homepage
- product page
- article page
- category page

### Components

- header
- hero
- products
- journey
- rewards
- testimonials
- articles
- footer
- extended menu

### Test Types

- functional parity
- responsive parity
- visual checkpoints
- breakpoint behavior

---

## Each test case must include:

- ID
- title
- page
- viewport
- steps
- expected result
- parity assertion
- type (manual / auto / visual)

---

# STEP 3: EXPLORATORY TESTING

Run on BOTH envs:

1. Open PROD
2. Open UAT
3. Perform same actions
4. Compare behavior

---

## Validate:

- navigation
- CTAs
- content
- layout behavior
- breakpoint transitions
- grid changes
- carousel behavior

---

## Focus:

- 768 → 992
- 992 → 1280
- header switching
- layout shifts

---

## Document:

Save:
test-results/exploratory-results.md

Include:

- pass/fail
- mismatches
- layout issues
- functional issues
- console errors

---

# STEP 4: GENERATE PLAYWRIGHT TESTS

Use playwright-test-generator agent.

---

## Requirements:

Use env variable:

```ts
const baseURL = process.env.BASE_URL;
await page.goto(baseURL);

Use stable selectors:

roles
aria-labels
data attributes

Avoid:

nth-child
dynamic classes
Output:

tests/pampers-env-parity/

Files:

header.spec.ts
hero.spec.ts
products.spec.ts
responsive.spec.ts
navigation.spec.ts
footer.spec.ts

STEP 5: ADD PERCY VISUAL TESTING

Integrate Percy into Playwright.

Add snapshots for:
homepage
hero
products
rewards
articles
footer
product page
article page
Snapshot rules:
only stable states
no excessive snapshots
consistent naming
Example:
await percySnapshot(page, 'Homepage - 992');
STEP 6: EXECUTE TESTS
Functional (Playwright)

Run PROD:

BASE_URL=https://www.pampers.com/en-us npx playwright test

Run UAT:

BASE_URL=https://uat-02-en-us.pampers.com/en-us npx playwright test
Visual (Percy)

Run Percy for both environments.

Compare:

layout differences
breakpoint differences
STEP 7: HEAL FAILING TESTS

Use playwright-test-healer.

Process:

For each failure:

analyze cause
fix selectors or waits
rerun tests
IMPORTANT:
DO NOT hide real bugs
If PROD ≠ UAT → log defect
Save:

test-results/healing-results.md

STEP 8: CREATE FINAL REPORT

Save:

test-results/final-report.md

Include:
Summary
total tests
pass/fail per env
Differences
PROD vs UAT mismatches
Functional Results
Playwright results
Visual Results
Percy results
Defects
bug list with severity
Coverage
pages
breakpoints
components
Recommendation
release risk
blockers
STEP 9: COMMIT & PUBLISH

Repo:
https://github.com/your-repo/pampers-qa-workflow.git

Commit message:

feat(test): add prod vs uat parity validation

add user story
add test plan
add exploratory results
add playwright tests
add percy integration
add healing results
add final report
Actions:
init repo
stage all files
commit
push
FINAL EXECUTION

Run step-by-step:

read story
create test plan
exploratory testing
generate tests
add percy
execute tests
heal tests
create report
commit
RULE

Do NOT run everything at once.

Execute step-by-step and confirm before moving forward.
```
