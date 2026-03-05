# QA Engineering Portfolio — Bhanu Gupta

Hands-on QA portfolio built during my Bachelor of IT at Otago Polytechnic, New Zealand. Demonstrates manual testing, API testing, and test automation skills across real-world applications.

---

## What's Inside

### 1. Manual Web Testing — SEEK (NZ)
Exploratory and structured testing of [SEEK New Zealand](https://www.seek.co.nz) as a guest user, focused on usability, authentication gating behaviour, and accessibility.

**Includes:** Test Plan, 14 Executed Test Cases, 6 Bug Reports (with severity, impact, and evidence), Risk Matrix, RTM, Accessibility Checks, Test Summary Report

**Folder:** [`manual/`](./manual)

---

### 2. API Testing — DummyJSON (Postman + Newman)
Automated API testing using Postman collections and Newman CLI, covering authentication, user and product endpoints, protected routes, and negative scenarios.

**Includes:** Test Plan, 9 Test Cases (positive + negative), Newman HTML Report, Evidence Screenshots

**Folder:** [`api/`](./api)

---

### 3. Automation — Cypress E2E Framework

#### Phase 1: Learning (example.cypress.io)
My first Cypress tests — 2 basic smoke tests covering page navigation and content validation on the official Cypress demo site. These taught me Cypress fundamentals: `cy.visit()`, `cy.get()`, URL assertions, and headless CLI execution.

**Preserved in:** [`automation/cypress-framework/cypress/e2e/old-demo/`](./automation/cypress-framework/cypress/e2e/old-demo)

#### Phase 2: Full Framework (Sauce Demo)
Complete E2E automation framework built against [Sauce Demo](https://www.saucedemo.com), a real e-commerce app with login, products, cart, and checkout.

**24 test cases** across 5 spec files:

| Spec | Tests | Coverage |
|------|-------|----------|
| `login.cy.js` | 5 | Valid login, locked user, invalid creds, empty fields |
| `inventory.cy.js` | 3 | Product count, names/prices, logout |
| `cart.cy.js` | 6 | Add/remove items, cart verification, continue shopping |
| `checkout.cy.js` | 6 | Happy path, missing fields, cancel, post-purchase |
| `sorting.cy.js` | 4 | Name A-Z/Z-A, price low-high/high-low |

**Framework features:**

- Known Limitations

---

## 2) API Testing — DummyJSON (Postman + Newman)
Focus: automated API checks + reporting using Postman collections and Newman.

Folder: api/

Key deliverables:
- API Test Plan
- Executed API Test Cases (positive + negative)
- Findings (including test setup issues vs product behaviour)
- Newman HTML report output
- Evidence screenshots

---

## Tools Used
- Manual testing (web)
- Postman (collections + environments)
- Newman CLI + HTML report (htmlextra)
- Git + GitHub
