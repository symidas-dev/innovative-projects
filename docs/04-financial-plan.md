# 04 Financial Plan & Funding Ask — Rexeat

**Owner:** Midas (Commercial Coordinator) · **Team 3** · **Pitch questions:** Q10, Q11  
**Excel Workbook (Formula-Driven):** [Rexeat_Financial_Plan.xlsx](./Rexeat_Financial_Plan.xlsx)  
**Aligned with:** [03-business-model.md](./03-business-model.md) · [05-legal-ip-ai-governance.md](./05-legal-ip-ai-governance.md)

---

## 1. Operational Assumptions & Unit Economics (Q10)

All 4 founders are Computer Engineering students working on **100% sweat equity (€0 founder salaries in Year 1)** while building and validating Rexeat. This keeps monthly fixed costs ultra-lean and gives us an 18-month runway on a small Angel investment.

| Parameter | Value *(Planning Assumption)* | Operational Logic |
| :--- | :--- | :--- |
| **Pro Tier Price (ARPU)** | **€19.00 / month** | Unlimited languages with single-source price sync + EU allergens (`03-business-model.md`) |
| **Variable Cost per Pro Customer** | **€1.50 / month** | Stripe payment fee (~€0.60) + translation API / lightweight support / QR sample |
| **Unit Contribution Margin** | **€17.50 / month (92.1%)** | `€19.00 − €1.50` available to cover fixed costs |
| **Monthly Fixed Costs (Year 1)** | **€400 / month** | Cloud hosting & tools (€80) + j.d.o.o. accounting/admin (€120) + local marketing & demos (€200) |
| **Founder Salaries (Year 1)** | **€0 / month** | 100% sweat equity until revenue & traction justify stipends |
| **One-Time Startup & Legal Costs** | **€2,000** | Croatian j.d.o.o. setup, EU trademark, and contract review (`05-legal-ip-ai-governance.md`: €1,350–2,200) |

### Break-Even Point
$$\text{Break-Even Quantity} = \frac{\text{Monthly Fixed Costs}}{\text{Unit Contribution}} = \frac{€400}{€17.50} = 22.86 \approx \mathbf{23\text{ paying Pro restaurants}}$$

- **Break-even MRR:** `23 × €19 = €437 / month`.

---

## 2. 12-Month Projections: Base Case (P50) vs. Conservative (P10)

Starting cash balance = **€20,000** (Angel investment). Free-tier restaurants (`€0`) act as our top-of-funnel and are excluded from revenue.

### Base Case (P50 — Realistic Target)
*Reaches break-even in **Month 6** (`25` Pro restaurants) and ends Year 1 at `65` Pro restaurants (`€1,235/mo` MRR · `€14,820` ARR run-rate).*

| Period | Ending Pro Customers | Quarterly Revenue | Variable + Fixed Costs | One-Time Legal | Net Cash Flow | Ending Cash |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Q1 (M1–M3)** | 8 | €266 | €1,221 | €2,000 | −€2,955 | **€17,045** |
| **Q2 (M4–M6)** | 25 | €1,083 | €1,286 | €0 | −€203 | **€16,842** |
| **Q3 (M7–M9)** | 45 | €2,109 | €1,367 | €0 | +€742 | **€17,584** |
| **Q4 (M10–M12)** | 65 | €3,249 | €1,457 | €0 | +€1,792 | **€19,376** |
| **Year 1 Total** | **65** | **€6,707** | **€5,331** | **€2,000** | **−€624** | **€19,376** |

### Conservative Low-Sales Scenario (P10 — Stress Test)
*Assumes 50% slower acquisition and higher early churn. Reaches break-even in **Month 10** (`24` Pro restaurants) and still ends Year 1 with **€16,209** in the bank — proving survival without emergency funding.*

| Period | Ending Pro Customers | Quarterly Revenue | Variable + Fixed Costs | One-Time Legal | Net Cash Flow | Ending Cash |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Q1 (M1–M3)** | 4 | €133 | €1,211 | €2,000 | −€3,078 | **€16,922** |
| **Q2 (M4–M6)** | 12 | €513 | €1,241 | €0 | −€728 | **€16,194** |
| **Q3 (M7–M9)** | 21 | €1,026 | €1,281 | €0 | −€255 | **€15,939** |
| **Q4 (M10–M12)** | 30 | €1,596 | €1,326 | €0 | +€270 | **€16,209** |
| **Year 1 Total** | **30** | **€3,268** | **€5,059** | **€2,000** | **−€3,791** | **€16,209** |

---

## 3. Cash Flow Roadmap, Burn Rate, Runway & Financial Risks

- **Peak Monthly Net Burn (Q1):** ~**€985/month** (including the €2,000 one-time legal/trademark setup).
- **Runway:** **18+ months** even in the conservative P10 scenario (minimum cash safety buffer trigger: **€5,000**).
- **First-Year Cash Roadmap:**
  - **Months 1–3:** Launch MVP, complete j.d.o.o. + EU trademark, prove restaurants commit to €19/mo pilots.
  - **Months 4–6:** Improve retention, confirm positive unit contribution, hit break-even (~23 Pro restaurants).
  - **Months 7–9:** Scale repeatable direct/referral sales in Spain while protecting the €5,000 cash buffer.
  - **Months 10–12:** Evaluate reinvesting operating cash flow or applying for non-dilutive ZICER/EU grants for expansion.

### Financial Risks & Early Warning Signals

| Risk | Early Warning Signal | Response | Owner |
| :--- | :--- | :--- | :--- |
| **Sales Risk** (slower uptake) | <10 Pro restaurants by Month 4 | Pause paid ads; focus 100% on warm intros + refine Free-to-Pro trigger | Midas |
| **Cash Flow Risk** (late payments) | >15% failed monthly card renewals | Enforce upfront monthly Stripe billing; automated dunning reminders | Midas |
| **Cost Risk** (legal/API overrun) | Legal or hosting >20% above plan | Cap discretionary spend; freeze non-essential tools until MRR >€600 | Khanuma |
| **Funding Risk** (Angel delay) | No committed Angel by launch | Bootstrap MVP + pursue non-dilutive ZICER/HAMAG-BICRO startup grants | Midas |

---

## 4. Funding Ask & Investor Terms (Q11)

- **Target Audience:** **Business Angel** (early-stage private investor).
- **The Ask:** **€20,000 equity investment for 10% ownership** (`€200,000` post-money valuation).
- **Why this amount?** Covers one-time legal/IP setup, 18 months of lean operations and Spanish customer acquisition, and a €5,000 safety buffer — while founders contribute 100% sweat equity. *(Non-dilutive ZICER/EU grants may be pursued as upside, not counted in base cash.)*

### Use of Funds (100% Mapped to Milestones)

| Category | Amount | Share | Milestone Unlocked |
| :--- | :---: | :---: | :--- |
| **Marketing & Sales (Spain)** | €7,000 | **35%** | QR demo kits, local restaurant outreach & reaching 65+ Pro restaurants |
| **Product & UX/UI** | €5,000 | **25%** | Production hosting, translation APIs & UX polish post-MVP validation |
| **Legal, IP & Accounting** | €3,000 | **15%** | Croatian j.d.o.o., EU trademark, GDPR/ToS review & Year 1 accounting |
| **Liquidity Reserve** | €5,000 | **25%** | 18-month safety buffer (protects runway in conservative P10 scenario) |
| **Total** | **€20,000** | **100%** | **Break-even (~23 Pro) & repeatable Spanish SaaS engine** |

### Expected Investor Return Path
- **Minimum holding period:** 36 months.
- **No guaranteed interest or repayment:** Standard equity risk; investor returns come via a **next funding round**, **strategic acquisition**, or **company/founder buyback at fair market value** if legally and financially possible.
