# 02 Problem Brief — Rexeat

**Owner:** Ibai (Research Coordinator) · **Team 3** · **Pitch questions:** Q1, Q3
**Status:** DRAFT. Pending: 5 menu observations (section 4), source check by Ibai, scope approval by all 4 members (section 7).

> **How to read the evidence.** Rexeat is a course project. No interviews have been carried out yet, and this brief does not claim any. Facts have a source, assumptions are labelled, and the persona is illustrative.

---

## 1. Target User and Context

**Primary user (and customer):** owners or managers of small, independent, sit-down restaurants in Spain with fewer than 10 employees, who update the menu themselves.

**Secondary user:** diners who need to read the menu, especially those who need allergen information or another language.

**Illustrative persona (invented, not an interviewee):** *Marta runs an eight-table restaurant with four employees. When a supplier raises a price or a dish runs out, she edits a file, reprints the menu and asks the waiters to explain the rest.*

## 2. Problem Statement

> Small restaurant owners need to keep dishes, prices and allergen information correct, but we believe that every change to a printed or PDF menu costs them time and money. As a result, changes may be delayed and diners may see outdated or incomplete information.

**Why it could matter:** delayed price changes can reduce margin, unavailable dishes frustrate diners, and incorrect allergen information is a safety risk.

## 3. What We Know: Facts with Sources

| # | Fact | What it supports | Limit |
|---|---|---|---|
| F1 | Spain had 83,714 restaurant and café establishments in 2024. Of these, 61,307 (73.2%) had 1–9 employees. [1] | The segment is large and mostly small businesses | Includes cafés; does not show how many have this problem |
| F2 | The average *menú del día* price reached €14.70 in 2026, up 3.5% on the year. [2] | Prices do change | An average; does not show how often one restaurant edits its menu |
| F3 | In a February 2026 survey of 268 hospitality professionals in Spain, 34% planned to raise prices and 36.2% planned to push digitalisation in response to cost pressure. [3] | Price changes and digital tools are on owners' agenda | Trade-fair attendees, not a random sample; includes hotels and catering |
| F4 | Restaurants may give allergen information orally only if it is also recorded in writing or electronically and is easily accessible to staff, inspectors and customers who ask. A visible sign must say where to find it. [4] | Every restaurant must keep this information available | The law does **not** require a digital or QR menu |
| F5 | **Evidence against us:** in a 2024 survey of 850 US adults, 81% preferred a physical menu and only 1% preferred QR codes. 26% complained about small text on the phone. [5] | A QR-only menu is risky; readability matters | US data, published by a restaurant software vendor |

**What F5 changes:** Rexeat should **complement** the printed menu, not replace it. The main benefit to test is easier updating for the owner, not "diners love QR codes".

## 4. Menu Observations (to complete)

**Method:** open the public online menu of 5 small restaurants in Spain on a phone and record only what is visible. Use the same checks for all five.

| # | Restaurant, town | Date | Format (PDF / photo / web) | Readable without zoom? | Prices shown? | Allergens shown? | Languages | Notes |
|---|---|---|---|---|---|---|---|---|
| O1 | _TODO_ | | | | | | | |
| O2 | _TODO_ | | | | | | | |
| O3 | _TODO_ | | | | | | | |
| O4 | _TODO_ | | | | | | | |
| O5 | _TODO_ | | | | | | | |

**Pattern found:** _TODO, one or two sentences._

**Limit:** five menus do not represent the market. They show how menus look, not what owners think or how long updates take. Allergen information missing online may still be available in the restaurant.

## 5. What We Assume: Not Yet Proven

| # | Assumption | Risk if wrong | How we would test it |
|---|---|---|---|
| **A1** | **Updating the menu is a frequent and annoying task for owners (riskiest)** | No real problem to solve | Ask for the last change: when, how, time and cost |
| A2 | Current tools (print shop, Word, PDF, Canva, existing QR tools) are not good enough | Owners have no reason to switch | Ask what they use and what they have already tried |
| A3 | Owners would pay for a simpler tool | No business model | Pricing test in Phase 3 |
| A4 | Diners accept a QR menu if a printed one is also available | Low use | MVP test with diners |

## 6. Validation Plan

**Who:** at least 5 owners or managers, contacted through Midas's and Khanuma's restaurant connections. 10 minutes each.

**Interview script** (we do not present our idea first):
1. How do you manage your menu today?
2. Tell me about the last time you changed it. What happened?
3. What was the most difficult or annoying part?
4. How much time and money did it take?
5. What have you tried to make it easier?

**Decision rule, agreed before asking:**
- **Continue** if at least 3 of 5 changed the menu in the last 3 months *and* describe a concrete cost or difficulty.
- **Rethink the problem** if fewer than 3 do.

## 7. Proposed Solution, Goal and Scope (for team approval)

**Solution to explore:** a digital menu that the owner can edit from a phone and diners open with a QR code, used alongside the printed menu.

**Project goal:** by January 15, 2027, have a clickable MVP and test whether it makes menu updates quick and easy.

**MVP success criteria (proposed targets):**
- At least 4 of 5 testers change a dish and its price in under 2 minutes, without help.
- At least 4 of 5 testers find the allergens of a given dish in under 30 seconds.

| In Scope | Out of Scope |
|---|---|
| Digital menu opened by QR code | Online payments and ordering |
| Editing dishes, prices and allergens | Food delivery |
| Small restaurants in Spain | Integration with cash/POS systems |
| MVP, business model, financial plan and pitch | Native mobile app (iOS/Android) |

**Approval:** [ ] Midas · [ ] Ibai · [ ] Bienvenido · [ ] Khanuma

---

## Sources

Accessed December 22, 2026.

1. Hostelería de España, *Anuario de la Hostelería de España 2025*, pp. 19 and 23, using INE–DIRCE data for 2024. Spain. <https://otea.es/wp-content/uploads/2025/12/ANUARIO-HOSTELERIA-2025.pdf>
2. Hostelería de España and Edenred survey, reported by Merca2, October 22, 2026. Spain. <https://www.merca2.es/2026/10/22/precio-menu-del-dia-sube-2479195/>
3. HIP, *Barómetro sobre la Competitividad de la Hostelería Española 2026*, March 12, 2026. Spain, n = 268. <https://www.expohip.com/app/uploads/sites/2/2026/03/260312_Un-tercio-de-los-hosteleros-espanoles-preve-abrir-nuevos-locales-este-2026-a-pesar-de-la-inflacion.pdf>
4. Real Decreto 126/2015, of February 27, Articles 4 and 6. BOE, Spain. <https://www.boe.es/buscar/pdf/2015/BOE-A-2015-2293-consolidado.pdf>
5. Toast, *How Guests Really Feel About QR Code Menus*, survey of September 16, 2024. United States, n = 850. <https://pos.toasttab.com/blog/on-the-line/qr-code-menu-insights>
