# 02 Problem Brief — Rexeat

**Owner:** Ibai (Research Coordinator) · **Team 3** · **Pitch questions:** Q1, Q3
**Status:** Content complete, FOR REVIEW. Pending: check of sources and observations by Ibai, scope approval by all 4 members (section 7).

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

## 4. Menu Observations

**Method:** on December 24, 2026, we opened the public online menus of five independent restaurants in Spain in a browser set to phone size (375 × 812) and recorded what was visible. The observations were collected with AI assistance and must be checked by Ibai before sign-off.

**Selection:** a convenience sample found through web search, limited to restaurants with a working online menu. Restaurant size was not verified.

| # | Restaurant, town | Format | Readable on a phone? | Prices? | Allergens per dish? | Menu languages seen |
|---|---|---|---|---|---|---|
| O1 | [El Secreto](https://elsecretojaca.github.io/ELSECRETO/index.html), Jaca | Web page | Yes, but the salad table is cut off at the right edge | Yes | No | Spanish, English, French |
| O2 | [Sidrería El Roxu](https://sidreriaelroxu.com/carta/), Villaviciosa | Web page (a PDF is also offered, not checked) | Yes | Yes | No | Spanish, English |
| O3 | [Iriarte Jatetxea](https://www.iriartejatetxea.com/carta-restaurante/), Berrobi | Web page | Yes | Yes | No | Spanish, Basque |
| O4 | [La Miguería](https://migueria.es/), Zaragoza | 6-page PDF | Small text, zoom likely needed | Yes | No, a note says to ask staff | Spanish |
| O5 | [La Bodega de Chema](https://www.labodegadechema.es/menus-y-carta/la-carta), Zaragoza | Web page | Yes | Yes | No, a note asks diners to report allergies when booking | Spanish |

**Main finding: two of the three multilingual menus showed different prices for what appear to be the same dishes.**

| Restaurant | Dish | Spanish version | Other version |
|---|---|---|---|
| O2 El Roxu | Octopus with potatoes | €25.50 | €24.00 (English) |
| O2 El Roxu | Fried calamari | €24.00 | €21.90 (English) |
| O2 El Roxu | Cod omelette | €22.00 | €18.50 (English) |
| O3 Iriarte | Grilled monkfish | €28.00 | €25.00 (Basque) |
| O3 Iriarte | Roast suckling pig | €25.00 | €23.00 (Basque) |
| O3 Iriarte | Hake in green sauce | €26.00 | €24.00 (Basque) |

In O1, the prices matched in all three languages.

**Patterns found:**
- **Keeping versions aligned looks like a real difficulty.** Having a digital menu did not prevent the mismatch, so the need may be *one place to update everything*, not simply "a digital menu".
- **None of the five showed allergens dish by dish.** Two included a general note.
- **Most were already readable on a phone.** Readability alone is a weak reason to switch to Rexeat.

**Limits:** five menus do not represent the market. We do not know why the prices differ, which version is correct, or how long updates take. Missing allergen information online does not mean a restaurant breaks the law, because it may be available on site (see F4). Owner interviews are still needed.

## 5. What We Assume: Not Yet Proven

| # | Assumption | Risk if wrong | How we would test it |
|---|---|---|---|
| **A1** | **Updating the menu is a frequent and annoying task for owners (riskiest)** | No real problem to solve | Ask for the last change: when, how, time and cost |
| A2 | Keeping several versions aligned (paper, web, languages) is a problem owners notice and care about | The mismatch in section 4 is not worth paying to fix | Ask how many versions they keep and how they update them |
| A3 | Current tools (print shop, Word, PDF, Canva, existing QR tools) are not good enough | Owners have no reason to switch | Ask what they use and what they have already tried |
| A4 | Owners would pay for a simpler tool | No business model | Pricing test in Phase 3 |
| A5 | Diners accept a QR menu if a printed one is also available | Low use | MVP test with diners |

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

**Solution to explore:** a digital menu that the owner edits once from a phone, so that every language version shows the same prices. Diners open it with a QR code, and it is used alongside the printed menu.

**Project goal:** by January 15, 2027, have a clickable MVP and test whether it makes menu updates quick and easy.

**MVP success criteria (proposed targets):**
- At least 4 of 5 testers change a dish and its price in under 2 minutes, without help.
- At least 4 of 5 testers find the allergens of a given dish in under 30 seconds.

| In Scope | Out of Scope |
|---|---|
| Digital menu opened by QR code | Online payments and ordering |
| Editing dishes, prices and allergens once for all language versions | Food delivery |
| Small restaurants in Spain | Integration with cash/POS systems |
| MVP, business model, financial plan and pitch | Native mobile app (iOS/Android) |

**Approval:** [x] Midas · [ ] Ibai · [ ] Bienvenido · [ ] Khanuma

---

## Sources

Accessed December 22, 2026. The menus in section 4 were accessed December 24, 2026.

1. Hostelería de España, *Anuario de la Hostelería de España 2025*, pp. 19 and 23, using INE–DIRCE data for 2024. Spain. <https://otea.es/wp-content/uploads/2025/12/ANUARIO-HOSTELERIA-2025.pdf>
2. Hostelería de España and Edenred survey, reported by Merca2, October 22, 2026. Spain. <https://www.merca2.es/2026/10/22/precio-menu-del-dia-sube-2479195/>
3. HIP, *Barómetro sobre la Competitividad de la Hostelería Española 2026*, March 12, 2026. Spain, n = 268. <https://www.expohip.com/app/uploads/sites/2/2026/03/260312_Un-tercio-de-los-hosteleros-espanoles-preve-abrir-nuevos-locales-este-2026-a-pesar-de-la-inflacion.pdf>
4. Real Decreto 126/2015, of February 27, Articles 4 and 6. BOE, Spain. <https://www.boe.es/buscar/pdf/2015/BOE-A-2015-2293-consolidado.pdf>
5. Toast, *How Guests Really Feel About QR Code Menus*, survey of September 16, 2024. United States, n = 850. <https://pos.toasttab.com/blog/on-the-line/qr-code-menu-insights>
