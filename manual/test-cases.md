# Test Cases – SEEK (Executed)

> These test cases document scenarios that were executed as a guest user.
> Testing scope was adjusted after discovering authentication gating on job search
> and apply flows.

---

## Phase 1 – Guest Access & Authentication Gating

## TC-01: Access homepage as guest
Steps:
1. Open seek.co.nz in incognito mode

Expected:
- Homepage loads successfully
- Navigation menu visible

---

## TC-02: Attempt job search without login
Steps:
1. Click “Job search” from navigation

Expected:
- User is prompted to sign in

---

## TC-03: Review sign-in gate messaging
Steps:
1. Observe message shown when job search is accessed

Expected:
- Message explains why login is required
- Message communicates benefit of signing in

---

## TC-04: Access People Search without login
Steps:
1. Click “People search” from navigation

**TC-054** Keyboard tab order works on search + filters  
**TC-055** Focus indicator visible (you can see where you are)  
**TC-056** Buttons and links are reachable via keyboard  
**TC-057** Resize window (mobile-ish) → layout doesn’t overlap  
**TC-058** Text remains readable at 110% zoom  
**TC-059** Error messages are actionable (tell user what to do)  
**TC-060** No-results page gives useful suggestions

