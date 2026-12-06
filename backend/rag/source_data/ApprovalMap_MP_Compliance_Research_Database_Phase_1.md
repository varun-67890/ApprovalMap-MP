# ApprovalMap MP — Compliance Research Database

## Phase 1: Cross-Cutting Foundations + Food Processing Units Deep-Dive

*Compiled 6 December 2026. This is Phase 1 of a multi-phase research project for the ApprovalMap MP platform. It covers the ground common to all three target sectors (Food Processing, Manufacturing, Agro-Processing) plus a complete, verified vertical slice for Food Processing Units. Manufacturing and Agro-Processing deep-dives are the next phases — see the Roadmap at the end.*

---

## 0. How to Read This Document

Every factual claim below is tagged one of three ways:

- **Verified \[date\]** — checked against an official government source (Act, gazette notification, department circular, or official portal) during this research pass, with the source named.
- **Verified (secondary)** — confirmed by multiple reputable secondary sources (law firm bulletins, PIB-sourced news) but not traced to the primary gazette text itself.
- **Not verified** — stated by secondary sources but not confirmed against an official source; flagged for follow-up rather than treated as fact. Per your instructions, nothing here is invented to fill a gap.

2026 is an unusually disruptive year for this research: India's four Labour Codes took legal effect in late 2025 and their central rules were only notified in May 2026; FSSAI overhauled its entire licensing-threshold structure effective 1 April 2026; MSME classification limits were revised in April 2025; and Madhya Pradesh issued a new Industrial Promotion Policy in 2025. A large share of generic "business compliance in India" content still online is written against the *old* rules. This document is built against the current (December 2026) state wherever that could be confirmed.

---

## 1. Executive Summary

For an entrepreneur setting up a Food Processing, Manufacturing, or Agro-Processing unit in Madhya Pradesh today, three regulatory shifts matter more than almost anything else a generic guide would tell them:

1. **Labour law has been rebuilt.** The 29 old central labour Acts (Factories Act 1948, EPF Act, ESI Act, Payment of Wages Act, Industrial Disputes Act, etc.) are legally superseded by four Labour Codes, effective 21 November 2025, with Central Rules notified 8 May 2026. Madhya Pradesh has published draft state rules under all four Codes but had not finalised most of them as of the time of this research (Nov–Dec 2026). The thresholds that decide whether a small unit counts as a "factory," needs EPFO/ESIC registration, or owes standing orders have all moved upward.
2. **FSSAI licensing was overhauled on 1 April 2026.** Turnover bands for Registration/State Licence/Central Licence roughly quadrupled, and — more importantly — FSSAI licences and registrations now have **perpetual validity** (no renewal, ever, unless suspended/cancelled/surrendered). Any "FSSAI renewal" compliance-calendar entry written before 2026 is now wrong.
3. **Madhya Pradesh has a live 3-year regulatory holiday for new industrial units.** Under the state's "ease of doing business" reform, a unit can submit an "Intention to Invest" on the MP single-window portal (invest.mp.gov.in), receive an Acknowledgement Certificate, and lawfully commence operations while deferring specified state approvals and inspections for three years. This changes the practical sequencing of Part 11's lifecycle stages for many units and should be a first-class rule in the recommendation engine, not a footnote.

The sections below document the cross-cutting foundation (company/MSME setup, environmental categorisation, factory/safety thresholds, labour compliance, and the current MP scheme landscape) that applies — with variations — to all three business categories, followed by a complete Part 3/4/8-A style requirement set for **Food Processing Units**, built to the column structure you specified in Part 15.

---

## 2. Business Category Understanding (Part 1 — all three categories)

### 2.1 Food Processing Units

**Definition.** Units engaged in converting raw agricultural, dairy, meat, fish, or other food commodities into packaged, preserved, or ready-to-eat/ready-to-cook products — milling, grain processing, bakery and confectionery, dairy processing, fruit/vegetable processing, oil extraction and refining, meat and poultry processing, fish processing, beverages (non-alcoholic), packaged drinking water, spice processing, and ready-to-eat/snack manufacturing.

**Subcategories by scale** (these drive which FSSAI category and which environmental consent applies — see Sections 4 and 8):

- Petty/unregistered food businesses (very small turnover, often home-based or single-point sale)
- Micro food processing enterprises (the PMFME scheme's target group)
- Small/medium organised food processing units
- Large-scale/export-oriented food processing units

**Outside the category:** pure agricultural cultivation with no processing; restaurants/catering/hospitality (a different FSSAI sub-category with largely overlapping but not identical requirements); wholesale trading of unprocessed produce.

### 2.2 Manufacturing Units

**Definition.** Units engaged in the mechanical, physical, or chemical transformation of materials or components into new products — general engineering, metal fabrication, machinery, electronics, plastics, chemicals, textiles, auto components, building materials, etc. This is the broadest of the three categories and the one where the specific manufacturing *process* (not just the product) drives most approval requirements — particularly environmental category (Section 4) and factory-safety obligations (Section 5).

**Subcategories:** light/assembly manufacturing (low pollution potential) vs. process manufacturing involving chemical reactions, heat treatment, electroplating, or hazardous materials (higher pollution category, more NOCs).

### 2.3 Agro-Processing Units

**Definition.** A specific subset of food/agricultural processing distinguished by close linkage to primary agricultural produce and the agricultural marketing ecosystem: rice mills, dal mills, flour mills, oilseed processing, cotton ginning, cold storage and warehousing of agricultural produce, spice and condiment processing tied to local mandis. In practice, agro-processing and food-processing requirements overlap heavily (most agro-processing units also need FSSAI), but agro-processing units additionally interact with the **Agriculture Produce Market Committee (Mandi) framework** and agriculture-department schemes that pure food-processing units (e.g., a bakery) do not.

**Difference between the three categories, practically:** Food Processing and Agro-Processing both sit under FSSAI's jurisdiction; Manufacturing generally does not (unless the manufactured product is itself a food-contact or food item). Agro-Processing is distinguished from general Food Processing mainly by its mandi/APMC touchpoints and by agriculture-department (rather than only MoFPI) scheme eligibility. A unit can legitimately fall into more than one category's rule-set (e.g., a rice mill is both "agro-processing" and subject to FSSAI as a food business).

### 2.4 MSME Classification (cross-cutting — Verified)

This is a central, stable classification and applies identically to all three business categories and across all Indian states (no state-level variation). **Verified** against the Ministry of MSME's gazette notification S.O. 1364(E) dated 21 March 2025 (effective 1 April 2025) and the official Udyam portal (udyamregistration.gov.in):

| Category | Investment limit (≤) | Annual turnover limit (≤) |
| --- | --- | --- |
| Micro | ₹2.5 crore | ₹10 crore |
| Small | ₹25 crore | ₹100 crore |
| Medium | ₹125 crore | ₹500 crore |

*Prior limits (1 July 2020 – 31 March 2025), for reference only — do not use for any current classification: Micro ₹1cr/₹5cr, Small ₹10cr/₹50cr, Medium ₹50cr/₹250cr.*

Classification uses a **composite criterion** — an enterprise must satisfy *both* the investment and turnover ceiling for a category; if either figure crosses into the next band, the enterprise is reclassified into that higher band. Exports are excluded when computing turnover for classification purposes. Existing Udyam-registered enterprises are reclassified automatically under the revised limits; no fresh application is required for this specific change.

### 2.5 NIC Codes (illustrative — stable classification, verify exact code at application time)

India's National Industrial Classification (NIC-2008, issued by MoSPI) is the reference used by the Udyam portal and most department forms. It is a stable statistical taxonomy that does not change with annual policy cycles, so no separate "is this still current" check is needed — but the *exact* 5-digit code for a specific activity should always be confirmed on the live Udyam NIC-code lookup at application time, since businesses are commonly mis-classified by applicants.

Relevant NIC-2008 groupings (illustrative, not exhaustive):

- **Food processing (NIC Division 10 and 11):** 101 (meat/fish processing), 103 (fruit/vegetable processing), 104 (vegetable/animal oils and fats), 105 (dairy products), 106 (grain mill products, starches), 107 (bakery and other food products), 108 (animal feeds), 110 (beverages).
- **Manufacturing (NIC Sections C, Divisions 13–33):** 13 (textiles), 20 (chemicals), 22 (rubber/plastics), 24–25 (basic metals/fabricated metal products), 26–28 (electronics/electrical/machinery), 29 (motor vehicles/auto components).
- **Agro-processing:** largely nested inside Division 10/11 above (106 grain milling, 104 oil extraction) plus Division 01 activities that shade into post-harvest handling, and NIC 46209/46205-series wholesale codes where a unit also trades agricultural produce.

### 2.6 Special conditions that change applicable requirements (cross-cutting)

- **Location:** rural vs. urban (different local-body authority — Gram Panchayat vs. Nagar Palika/Nagar Nigam — and different building by-laws); inside a notified industrial area/MPIDC estate (pre-cleared land use, often fewer NOCs) vs. outside one (land conversion/diversion needed).
- **Power usage:** "with the aid of power" vs. "without power" changes the factory-registration threshold (Section 5).
- **Employee count:** multiple different thresholds apply at 10, 20, 40, and 50 employees under the new labour codes (Section 6) — a unit must be evaluated against each separately, they are not interchangeable.
- **Pollution category (Red/Orange/Green/White/Blue):** determines whether Consent to Establish/Operate is needed at all, and the inspection/reporting burden if so (Section 4).
- **Hazardous/combustible material or boiler/pressure-vessel use:** triggers Petroleum & Explosives Safety Organisation and/or Boiler Act requirements regardless of size.
- **Export/import or interstate activity:** can push FSSAI eligibility to Central Licence even when turnover alone would suggest a State Licence (Section 8).

---

## 3. Business Establishment From Zero (Part 2 — cross-cutting)

### 3.1 Business constitution

| Form | Registration route | Typical use |
| --- | --- | --- |
| Proprietorship | No separate registration Act; evidenced via GST/Udyam/bank account | Smallest petty units |
| Partnership | Registrar of Firms (state), Indian Partnership Act 1932 (registration optional but advisable) | Small family-run units |
| LLP | Ministry of Corporate Affairs, LLP Act 2008, via MCA21 | Units wanting limited liability without full company compliance |
| Private Limited Company | MCA, Companies Act 2013, via MCA21/SPICe+ | Units planning to raise equity or scale |

All four are available to any of the three business categories — the choice is driven by liability and fundraising needs, not by sector.

### 3.2 PAN and TAN

- **PAN** — mandatory for every constitution type; needed before GST and Udyam registration.
- **TAN** — mandatory only once the unit deducts TDS (salaries above threshold, contractor payments, rent). Not needed at day-one incorporation for a unit with no taxable-salary employees yet.

### 3.3 Udyam/MSME Registration — Verified

Confirmed against udyamregistration.gov.in (official portal, checked December 2026):

- Registration is **free, fully online, paperless, and based on self-declaration** — no documents are uploaded.
- Required inputs: Aadhaar of the proprietor/partner/authorised signatory; PAN of the enterprise; GSTIN where the enterprise is required to hold one under the CGST Act 2017 (mandatory for Udyam registration from 1 April 2021 per MSME Ministry notification S.O. 1055(E)). A business legally exempt from GST can register without a GSTIN.
- Output: a permanent Udyam Registration Number and a digital QR-coded certificate. **No renewal required** — it does not expire.
- One enterprise may not file more than one Udyam Registration.

This is one of the simplest steps in the whole lifecycle and should be sequenced early: most state and central scheme eligibility (Section 7) requires a valid Udyam number as a precondition.

### 3.4 GST Registration

Mandatory once aggregate turnover crosses the applicable threshold (₹40 lakh for goods in most states, ₹20 lakh for services), or immediately for any unit doing inter-state supply regardless of turnover. Online via www.gst.gov.in. *Not re-verified against a 2026 notification in this pass* — these thresholds have been stable for several years but should be reconfirmed against the CBIC site before being hard-coded.

### 3.5 Business Bank Account

Not a government approval itself, but a practical precondition for GST/Udyam verification and for drawing any subsidy (Section 7).

### 3.6 Land, Building, and Utilities — Overview (deep per-category rules pending)

This is the most location-specific area and is flagged for a dedicated follow-up pass rather than treated generically:

- **Land-use/diversion:** agricultural land used for an industrial unit outside a notified industrial area generally needs land-use conversion from the Revenue Department; land inside an MPIDC-developed industrial area is typically pre-converted. *Needs verification*: current MP diversion fee schedule and timeline.
- **Building plan approval:** from the Municipal Corporation/Nagar Palika/Nagar Panchayat (urban) or Gram Panchayat (rural). MP's e-Nagar Palika portal is the stated digital channel. *Needs verification* of the current online workflow and fees.
- **Electricity load approval:** from the relevant MP Discom; load sanction is distinct from the basic connection above a contracted-load threshold. *Needs verification*.
- **Groundwater/water connection:** extraction above a threshold needs Central Ground Water Authority or state permission. *Needs verification*.
- **The MP 3-year regulatory holiday (Verified):** under Madhya Pradesh's ease-of-doing-business reform, confirmed via an official MPIDC note on invest.mp.gov.in, a new industrial unit can submit an "Intention to Invest" on the single-window portal and receive an **Acknowledgement Certificate**, letting it **commence operations immediately while specified state approvals and inspections are exempted for three years**. This is an unusually high-value rule for the recommendation engine: for many new MP units the practical first step is this certificate, not the full approval stack. *Needs verification*: the exact current list of approvals the exemption covers (unlikely to include central approvals like FSSAI or EPFO/ESIC, or safety-critical NOCs like Fire).

---

## 4. Environmental & Pollution Compliance (Part 5 — cross-cutting)

### 4.1 The core mechanism: Consent to Establish / Consent to Operate

Under the Water (Prevention and Control of Pollution) Act 1974 and the Air (Prevention and Control of Pollution) Act 1981, any unit whose activity falls under a regulated category must obtain **Consent to Establish (CTE)** from the Madhya Pradesh Pollution Control Board (MPPCB) before construction begins, and **Consent to Operate (CTO)** before commercial operation starts. Whether CTE/CTO is needed at all — and how onerous the process is — depends entirely on which pollution category the specific activity falls into.

### 4.2 CPCB Categorisation: Red / Orange / Green / White (and now Blue) — Verified, with an important 2025 update

The Central Pollution Control Board (CPCB) classifies industrial sectors using a **Pollution Index (PI)**, a composite score built from water pollution, air pollution, and hazardous-waste-generation potential. This classification is the single most important variable for deciding environmental-approval requirements, and it is **binding on all State Pollution Control Boards including MPPCB**, which must adopt CPCB's harmonised list rather than apply their own criteria.

**Verified** PI bands (from CPCB's 2016 final categorisation document, still the operative scoring methodology):

| Category | Pollution Index score | Practical consequence |
| --- | --- | --- |
| Red | 60 and above | CTE + CTO mandatory; most stringent monitoring |
| Orange | 41–59 | CTE + CTO mandatory; moderate monitoring |
| Green | 21–40 | CTE + CTO mandatory but lighter-touch; often eligible for combined/fast-track consent |
| White | Up to 20 | **No CTE/CTO required** — these are sectors CPCB considers "practically non-polluting" (introduced in the 2016 revision) |

The exact count of sectors in each bucket has been revised more than once (85 Red/73 Orange/86 Green in an early list; later CPCB work cites different splits such as 63/91/65/38 and, in some tribunal filings, 85/219/173 under a different counting exercise) — **the sector-by-sector list, not the category definitions, is what changes over time**, so the platform should pull the current list from CPCB/MPPCB directly rather than hard-code a specific sector's category.

**Important and recent:** CPCB issued fresh harmonisation directions on 12 February 2025 and 23 June 2025 that reference a **fifth, "Blue" category** alongside Red/Orange/Green/White/Blue, which MPPCB has in turn circulated for adoption. *Needs verification*: the practical meaning of the new Blue category and whether MPPCB has formally notified its own updated list reflecting it — this is recent enough (mid-to-late 2025) that secondary sources had not fully converged on its implications as of this research pass.

**Practical implication for all three business categories:**

- A typical **bakery, small dal/flour mill, or light assembly unit** often scores Green or even White — meaning many small Food Processing and Agro-Processing units may need no CTE/CTO at all, which is a materially different (and better) answer than most generic compliance guides assume.
- **Oil extraction/refining, dairy processing above a certain capacity, and most process-manufacturing (chemicals, electroplating, dyeing, tanning)** typically fall Orange or Red.
- The platform's rule engine should ask for the specific activity (and ideally the specific product/process, e.g. "rice milling" vs. "edible oil refining" are scored differently) rather than only the broad category ("Agro-Processing"), since category alone under-determines the pollution index.

### 4.3 MPPCB Process (overview — needs deeper verification)

MPPCB administers consent management through its own online Consent Management system. At a high level: Red/Orange/Green category units apply for CTE before construction, then CTO before commissioning; renewal cycles and self-monitoring/reporting obligations scale with category (Red = most frequent). *Not verified in this pass*: current MPPCB CTE/CTO fee schedule, processing timelines, and the renewal periodicity for each category — these are exactly the kind of figures the user's own instructions require be marked "Not verified" rather than guessed, and are a priority for the next research pass.

### 4.4 Related environmental approvals (overview, cross-cutting)

- **Environmental Clearance (EC)** under the EIA Notification 2006 — needed only for specified project categories/capacities (e.g., larger food-processing or chemical units above listed thresholds); most small and medium units in the three target categories fall below EC thresholds, but this must be checked activity-by-activity.
- **Hazardous waste authorisation** — needed where the process generates hazardous waste under the Hazardous and Other Wastes (Management and Transboundary Movement) Rules, 2016.
- **Plastic waste / E-waste / Solid waste management compliance** — Extended Producer Responsibility (EPR) registration on the CPCB portal is increasingly relevant for any food-processing unit using plastic packaging, regardless of its own pollution category.
- **Groundwater extraction permission** overlaps with Section 3.6 above and is co-administered with CGWA/state groundwater authorities.

---

## 5. Factory, Building, and Industrial Safety (Part 6 — cross-cutting) — MAJOR THRESHOLD CHANGE

### 5.1 What used to apply: the Factories Act, 1948

Historically, any premises with 10+ workers using power, or 20+ without power, where a manufacturing process was carried on, was a "factory" requiring registration/licensing from the state Factory Inspectorate (in MP, the Directorate of Industrial Health and Safety), with obligations on worker welfare facilities, working hours, safety, and periodic inspection.

### 5.2 What applies now: the Occupational Safety, Health and Working Conditions (OSH) Code, 2020 — Verified

**Verified** against the Ministry of Labour & Employment's own FAQ and PIB releases: the OSH Code, in force since 21 November 2025, replaced the Factories Act, 1948 and twelve other central Acts, and **raised the factory threshold**:

|  | Historical (Factories Act) | Current (OSH Code, since 21 Nov 2025) |
| --- | --- | --- |
| With the aid of power | 10 or more workers | **20 or more workers** |
| Without the aid of power | 20 or more workers | **40 or more workers** |

A unit that was a registrable "factory" on 20 November 2025 may not be one on 21 November 2025 purely because of this threshold change — this is a direct, dated example of exactly the kind of outdated-information trap the user's brief warned against, and any pre-2026 source describing Factory Licence applicability by the old 10/20 numbers is now wrong.

Note: the lower, general "establishment" threshold under the OSH Code is 10 or more workers (for registration purposes and for general workplace-conditions obligations) even where the higher 20/40 "factory" threshold is not met — so a small unit with, say, 12 workers using power is a registrable *establishment* under the OSH Code even though it is not a *factory* requiring a full factory licence.

### 5.3 Madhya Pradesh-specific rules — status (Verified, in flux)

Madhya Pradesh has published **draft** rules under the OSH Code, the Industrial Relations Code, and the Code on Wages during 2026 (via the Labour Commissioner's office, Indore, and the state Labour Department), and has separately introduced its own **Madhya Pradesh Code on Empowering Work Spaces (Shram Shakti Sanhita), 2026**, which is intended to replace several state-level labour Acts (the MP Shops and Establishments Act 1958, the MP Industrial Relations Act 1960, the MP Industrial Employment (Standing Orders) Act 1961, and others) with a unified one-time registration framework. As of this research pass (Nov–Dec 2026), these MP-specific rules remain substantially at the **draft/consultation stage** for most of the four Codes — meaning that, in practice, existing state rules continue to be followed where they don't conflict with the Codes themselves, per the Codes' own repeal-and-savings clause. *Needs active monitoring* — this is one of the fastest-moving parts of the entire research project and the platform's content should carry an explicit "last confirmed" date on every labour-compliance answer it gives, given how quickly it is changing.

### 5.4 Fire NOC, electrical safety, boilers — overview (verification pending)

- **Fire NOC** — from MP Fire and Emergency Services, generally required for any factory/commercial building above specified height/occupancy thresholds, independent of worker count.
- **Electrical safety certification** — from the state Electrical Inspectorate for installations above a specified load.
- **Boiler registration** — under the Boilers Act 1923 (itself not one of the four repealed/consolidated Codes, as it is a separate specialised Act), for any unit operating a boiler above a threshold capacity — common in dairy, rice, and larger food-processing units for steam generation.
- All three need a dedicated verification pass against current MP-specific thresholds and fee schedules; none is invented here.

---

## 6. Labour & Employment Compliance (Part 7 — cross-cutting) — THE BIGGEST REGULATORY SHIFT IN THIS RESEARCH

### 6.1 Status of the four Labour Codes — Central level (Verified)

India's four Labour Codes — the **Code on Wages 2019**, the **Industrial Relations Code 2020**, the **Occupational Safety, Health and Working Conditions (OSH) Code 2020**, and the **Code on Social Security 2020** — consolidate 29 pre-existing central labour Acts (Factories Act, Payment of Wages Act, Minimum Wages Act, EPF Act, ESI Act, Payment of Gratuity Act, Industrial Disputes Act, Trade Unions Act, Maternity Benefit Act, Contract Labour Act, and others).

**Timeline, verified against Ministry of Labour & Employment and PIB sources:**

| Date | Event |
| --- | --- |
| 21 November 2025 | All four Codes brought into legal force by gazette notification ("the Effective Date") |
| 8 May 2026 | Central Government notifies the **Central Rules** under all four Codes, substantially operationalising them |
| 17 September 2026 | Revised EPF wage ceiling (₹15,000 → **₹25,000**/month) takes effect |
| 21 November 2026 | Revised ESI wage-ceiling notification under the Code on Social Security takes effect |

As of this research pass (Nov–Dec 2026), independent trackers (Indian Staffing Federation, business press) report that only a minority of states had notified final rules under *all four* Codes, while a larger group — including Madhya Pradesh — had published **draft** rules. The Codes themselves have legal effect nationally regardless of state-rule status (labour being a concurrent-list subject), but the state-specific procedural detail (forms, inspection mechanics, registers) is what remains unsettled.

### 6.2 Key threshold changes that directly affect small/medium units (Verified)

| Threshold | Old (pre-Nov 2025) | New (current) | Source Code |
| --- | --- | --- | --- |
| "Factory" definition, with power | 10+ workers | **20+ workers** | OSH Code |
| "Factory" definition, without power | 20+ workers | **40+ workers** | OSH Code |
| Contract-labour licensing threshold | 20+ contract workers | **50+ contract workers** | OSH Code |
| Standing Orders applicability | 100+ workers | **300+ workers** | Industrial Relations Code |
| EPFO coverage | Specified Schedule-I industries only, 20+ employees | **Universal — all establishments, regardless of industry, with 20+ employees** | Code on Social Security |
| EPF wage ceiling | ₹15,000/month | **₹25,000/month** (effective 17 Sep 2026) | Code on Social Security |
| ESIC coverage | Specified categories, generally 10+ employees | 10+ employees generally; **mandatory from the first employee** for establishments carrying out a hazardous process | Code on Social Security |
| ESI wage ceiling | ₹21,000/month (₹25,000 for persons with disabilities) | Unchanged at ₹21,000 general / ₹25,000 disability, reaffirmed by a 21 Nov 2026 notification | Code on Social Security |
| Paid-leave eligibility | 240 days worked in the year | **180 days** | OSH Code |

**Practical consequence for the three business categories:** a very large share of small Food Processing, Agro-Processing, and light-Manufacturing units in MP — rice mills, small dal mills, bakeries, light assembly — will now fall *below* the OSH Code's factory threshold even where they would have been a registrable factory under the old Factories Act. This does **not** mean they have zero labour obligations (the 10-worker general "establishment" registration and welfare/working-hours obligations still apply), but it does mean the heavier Factory Licence/Factory Inspectorate compliance track is no longer triggered at the old headcounts. The recommendation engine should treat "10 or more" and "20/40 or more" as two separate, independently-evaluated thresholds, not a single "is this a factory" switch.

### 6.3 Madhya Pradesh-specific status (Verified)

MP has:

- Published **draft** Code on Wages Rules, Industrial Relations Code Rules, and Social Security Code Rules in 2026 (via the Labour Commissioner, Indore), with public objections/suggestions rounds recorded as late as June 2026.
- Introduced the **Madhya Pradesh Labour Laws (Amendment) and Miscellaneous Provisions Act, 2025** (gazetted 27 November 2025).
- Introduced the **Madhya Pradesh Code on Empowering Work Spaces (Shram Shakti Sanhita), 2026**, proposing to repeal and consolidate the MP Shops and Establishments Act 1958, MP Industrial Relations Act 1960, MP Industrial Employment (Standing Orders) Act 1961, MP Shram Kalyan Nidhi Adhiniyam 1982, and MP Asangathit Karmkar Adhiniyam 2003 into a single one-time registration framework.
- Revised scheduled-employment minimum wages effective 1 April 2026 and again from 1 October 2026 (current minimum wage for unskilled Zone-I workers was cited at roughly ₹10,166/month in one secondary source as of early 2026 — **not independently verified against the primary MP gazette notification in this pass; treat as indicative only**).

Bottom line for the platform: MP labour compliance content needs an explicit "as of" date on every answer and ideally a live link to the MP Labour Department's own document-management system (labour.mponline.gov.in), because this is actively being rewritten month to month through 2026.

### 6.4 Statutory benefits (unaffected by the Codes' threshold changes, still apply once an establishment is covered)

Gratuity, bonus, maternity benefit, and POSH (Prevention of Sexual Harassment) compliance continue to apply based on their own distinct trigger conditions (e.g., POSH's 10-employee threshold for a mandatory Internal Committee) and were **not** the focus of the threshold changes documented above; a dedicated verification pass is still needed to confirm whether any of their own numeric triggers moved under the new Codes.

---

## 7. Government Schemes & Incentives Snapshot (Part 9 — cross-cutting)

### 7.1 Madhya Pradesh Industrial Promotion Policy 2025 — Verified

Confirmed directly against the official policy document on invest.mp.gov.in. The MP Cabinet approved the **Madhya Pradesh Industrial Promotion Policy (IPP) 2025** alongside **10 sector-specific policies**, including an **Agriculture, Dairy, and Food Processing Policy** (directly relevant to two of the three target categories) and a separate **MP Export Promotion Policy 2025** and **MP Logistics Policy 2025**. The IPP is structured around a Basic Industrial Promotion Assistance (BIPA) with multipliers for employment, exports, high-value-add activity, and location (backward-area loading), delivered through a single-window incentive-application portal.

**Food/Dairy-processing-specific incentives cited in the official MPIDC sector note** (invest.mp.gov.in, Agriculture/Food/Dairy Processing sector brief): an Industrial Development Subsidy of **up to 40% on plant and machinery**, up to **₹5 lakh** for patent/IPR registration, a Food Park incentive of **15% of project cost (capped at ₹5 crore)** plus stamp-duty reimbursement, and — for food processing units specifically — eligibility for the **PMFME credit-linked capital subsidy at 35% of project cost up to ₹10 lakh per unit** (this PMFME figure is a central scheme benefit layered on top of the state incentive, not a state scheme itself — see 7.3). Separate, larger incentive slabs apply for "Scale Industrial Units" investing more than ₹50 crore in plant & machinery.

*Needs verification*: the exact current BIPA percentage bands (one older cached incentive list shows a 40%-to-10% sliding scale by investment size, with a stated "1.5× additional incentive for food processing units" — this appears to predate the 2025 IPP and should be re-confirmed against the live 2025 policy text rather than carried forward).

### 7.2 Madhya Pradesh MSME Development Policy 2025 — Verified (existence and structure)

A separate MSME-specific policy (Department of MSME, Government of Madhya Pradesh) sits alongside the IPP, with its own sections on Industrial Development Subsidy/Investment Promotion Assistance and quality-certification support, and a dedicated sub-section for Food Processing Units. *Needs verification*: the exact current subsidy percentages and caps under this specific policy document (distinct from the IPP's own figures above) — the two policies' overlapping food-processing incentives should be reconciled before being presented to a user as a single number.

### 7.3 PMFME — PM Formalisation of Micro Food Processing Enterprises — Verified, status flagged as uncertain going forward

**Verified, central scheme, still the primary vehicle for micro food-processing subsidy nationally as of this research:**

- Credit-linked capital subsidy: **35% of eligible project cost, capped at ₹10 lakh per individual micro-enterprise**; **35% capped at ₹3 crore** for eligible common infrastructure/Common Facility Centre projects.
- The scheme reported crossing 2,00,000 sanctioned micro-enterprise loans nationally around August 2026, against its original outlay-and-period approval (2020–21 to 2024–25, ₹10,000 crore, since extended).

**Flagged — Not verified beyond this date:** the scheme's own temporary extension ran only to **30 September 2026**. As of this research (early December 2026), the Ministry of Food Processing Industries had publicly proposed a further five-year extension (2026–31, aligned with the 16th Finance Commission cycle) with revised norms — including a possibly higher subsidy ceiling and added priority for women entrepreneurs and hill/North-East areas — but no confirmed cabinet approval of that extension (or of "PMFME 2.0") was found in this search pass. **This means PMFME's live operational status today is genuinely unresolved and must be re-checked against pmfme.mofpi.gov.in before the platform tells any user that PMFME is currently open for new applications.** This is exactly the situation your brief anticipated — don't present a scheme as active without current confirmation.

### 7.4 Single-Window Systems — Verified

- **National Single Window System (NSWS)**, nsws.gov.in — a central digital platform integrating approvals across central ministries and participating state single-window systems (Madhya Pradesh is a linked state). Udyam/MSME registration can be initiated from within NSWS; registering on NSWS does not require a separate registration on the MP state portal to access MP's own linked approvals.
- **MP Invest Portal (invest.mp.gov.in)**, operated by MPIDC/MPTRIFAC as the state's Single Window Secretariat since 2004 — the practical front door for MP-specific industrial approvals, the Intention-to-Invest/Acknowledgement-Certificate mechanism described in Section 3.6, and incentive-application workflow under IPP 2025.

### 7.5 Other schemes named in your original brief — status not yet researched in this pass

PMKSY (Pradhan Mantri Kisan Sampada Yojana) component schemes, the Agriculture Infrastructure Fund, PMEGP, CGTMSE, and MUDRA are all live, genuine central schemes, but their current (late-2026) guidelines, outlay status, and MP-specific uptake were **not** independently re-verified in this research pass and are carried over to the next phase rather than asserted here.

---

## 8. FOOD PROCESSING UNITS — Complete Vertical Slice (Parts 3 / 4 / 8-A)

This is the first fully-worked business category, built to your Part 15 column structure. Manufacturing and Agro-Processing will follow the same structure in later phases (see Roadmap, Section 11).

### 8.1 FSSAI Licensing Framework — Verified directly against FSSAI's own order (primary source)

FSSAI's licensing structure was **overhauled on 1 April 2026** by the Food Safety and Standards (Licensing and Registration of Food Businesses) Amendment Regulations, 2026 (gazetted 10 March 2026) and an FSSAI Order dated 13 March 2026. Confirmed directly from FSSAI's own FAQ circular (fssai.gov.in, dated 27 March 2026):

| Category | Turnover (new applications from 1 April 2026) | Approx. production/handling capacity guide (pre-2026 benchmark, re-verify) |
| --- | --- | --- |
| Registration | Up to ₹1.5 crore | Up to \~100 kg/litres per day |
| State Licence | Above ₹1.5 crore and up to ₹50 crore | \~100 kg/litres to 2 tonnes per day |
| Central Licence | Above ₹50 crore | Above \~2 tonnes per day |

**Four reforms bundled into the same 2026 amendment, all verified from the FSSAI FAQ:**

1. **Perpetual validity.** FSSAI licences and registrations issued on or after 1 April 2026 **no longer expire** and do not need renewal, unless suspended, cancelled, or surrendered. FBOs may pre-pay fees for multiple years at once if they choose. **This retires any "FSSAI renewal" line item from a compliance calendar for licences issued under the new regime** — a major, dated change from the old annual/multi-year renewal model.
2. **Automatic migration, no fee, no re-approval.** An FBO whose category changes purely because of the new turnover bands (e.g., an existing State Licence holder who now qualifies for Registration) is migrated automatically by the FoSCoS system on self-declaration, with **no modification fee** and **no change to the existing licence/registration number**.
3. **Deemed registration for street vendors.** Vendors already registered under the Street Vendors (Protection of Livelihood and Regulation of Street Vending) Act, 2014 are deemed FSSAI-registered — removing a prior dual-registration burden (most relevant to very small/petty operators, less so to organised processing units).
4. **Risk-based inspection.** A computer-assisted system that reduces inspection frequency for FBOs with a good compliance history, while targeting repeat non-compliance — applies regardless of licence category.
5. **Certain activities require Central Licence regardless of turnover** (confirmed by multiple secondary sources, not yet traced to the specific current FoSCoS eligibility-matrix clause in this pass) — importers, specified exporters, and multi-state operations are the commonly cited examples. *Needs verification*: the precise, current activity list.
6. **High-risk commodities keep full hygiene/safety obligations regardless of category.** FSSAI's own FAQ explicitly states that dairy, meat, packaged drinking water, infant food, and fishery products must continue full hygiene, safety, and testing compliance even where the turnover-threshold change moves them into the lighter Registration category — i.e., **lower licence tier does not mean lower safety obligation** for these specific commodities, a distinction the recommendation engine should preserve rather than collapse into "Registration = low burden."

### 8.2 Requirement Database — Food Processing Units (Part 4/15 format)

| Field | FSSAI Registration | FSSAI State Licence | FSSAI Central Licence |
| --- | --- | --- | --- |
| Requirement ID | FP-FSSAI-REG | FP-FSSAI-STATE | FP-FSSAI-CENTRAL |
| Business Category | Food Processing (also applies to the food-processing-adjacent slice of Agro-Processing) | Food Processing | Food Processing |
| Status | Mandatory once turnover/activity threshold is met | Mandatory once turnover/activity threshold is met | Mandatory once turnover/activity threshold is met |
| Applicability Condition | Annual turnover ≤ ₹1.5 crore (and not an activity that mandates a licence regardless of turnover) | Turnover > ₹1.5 crore and ≤ ₹50 crore | Turnover > ₹50 crore, OR import/export activity, OR specified multi-state/high-risk activity regardless of turnover |
| Legal Basis | Food Safety and Standards Act, 2006; Licensing and Registration of Food Businesses Regulations, 2011 as amended 2026 | Same | Same |
| Authority | State Food Safety Commissioner (Madhya Pradesh) via FoSCoS | State Food Safety Commissioner (Madhya Pradesh) via FoSCoS | FSSAI Central Licensing Authority via FoSCoS |
| Official Portal | foscos.fssai.gov.in | foscos.fssai.gov.in | foscos.fssai.gov.in |
| Fee (illustrative, re-verify current slab) | Historically \~₹100/year equivalent; perpetual-validity fee can now be pre-paid for multiple years | Historically \~₹2,000–5,000/year equivalent band | Historically \~₹7,500/year equivalent band |
| Validity | **Perpetual** (post-1 April 2026 issuance) | **Perpetual** (post-1 April 2026 issuance) | **Perpetual** (post-1 April 2026 issuance) |
| Renewal | **None required** | **None required** | **None required** |
| Dependencies | PAN; business constitution proof; premises address | Same + detailed plant layout/product list for most applicants | Same + import-export code where applicable |
| Penalty for non-compliance | Operating without registration/licence is an offence under FSSA 2006 (fines; for unsafe food, criminal liability) — *exact current fine schedule not re-verified in this pass* | Same | Same |
| Verification Date | FAQ circular dated 27 March 2026; order dated 13 March 2026 (both fssai.gov.in) | Same | Same |
| Sources | fssai.gov.in official order/FAQ (primary); cross-checked against Cashfree, TaxGuru, Bajaj Finserv secondary summaries | Same | Same |

### 8.3 Category-specific notes — petty vs. small vs. large Food Processing Units

- **Petty food manufacturers** (very small, often single-person/home operations): Registration category; benefit from the deemed-registration street-vendor provision where applicable; still subject to Schedule 4 hygiene/sanitary requirements of the 2011 Regulations.
- **Small/medium organised units** (most of the units ApprovalMap MP's likely users represent): typically State Licence; this is also the band where MP's IPP 2025 food-processing incentives (Section 7.1) and PMFME (Section 7.3, status-flagged) are most relevant, and where the MP 3-year single-window exemption (Section 3.6) most changes the practical sequencing of approvals.
- **Large-scale/export-oriented units**: Central Licence; additionally need to evaluate APEDA registration (for specified scheduled products intended for export — *not yet researched in this pass*), Environmental Clearance thresholds (Section 4.4), and fuller factory/labour compliance given higher likely headcount (Section 5–6).

### 8.4 What Food Processing Units still need beyond FSSAI (cross-referencing earlier sections, not re-stated in full)

Udyam registration (Section 3.3) → GST (Section 3.4) → land/building/electricity (Section 3.6, including the MP 3-year exemption route) → environmental consent per CPCB category (Section 4 — many small food units score Green/White) → factory registration only if the OSH Code's 20/40-worker threshold is met (Section 5) → labour registrations per the new thresholds (Section 6) → MP IPP 2025 / MSME Policy 2025 / PMFME incentive applications once operational (Section 7).

---

## 9. Unverified / Needs-Verification Register

Per your instruction not to invent figures, every item below is an open item for the next research pass rather than a guess:

- MPPCB CTE/CTO fee schedule, processing timelines, and renewal periodicity by pollution category.
- The practical meaning and MPPCB adoption status of CPCB's new "Blue" category (2025 harmonisation directions).
- Current MP land-diversion (zamin parivartan) fee schedule and timeline; current e-Nagar Palika building-permission workflow and fees.
- Current MP Discom electrical-load-approval threshold and timeline.
- The exact, current list of state approvals covered by MP's 3-year regulatory-holiday exemption.
- GST registration thresholds re-confirmed against a current CBIC notification (carried forward from general knowledge, not re-verified this pass).
- FSSAI fee schedule under the new perpetual-validity regime (illustrative figures above are the old annual-equivalent bands and need re-confirmation of the actual current fee table).
- The precise current FoSCoS list of activities requiring Central Licence regardless of turnover.
- Current penalty/fine schedule under FSSA 2006 for operating without registration/licence.
- PMFME's operational status after its 30 September 2026 deadline — confirm via pmfme.mofpi.gov.in before quoting it as "currently open."
- MP MSMED Policy 2025's own food-processing subsidy figures, reconciled against the overlapping IPP 2025 figures.
- APEDA registration requirements for export-oriented food/agro-processing units (not yet researched).
- Boiler Act registration thresholds and MP-specific administering authority details.
- POSH, gratuity, bonus, and maternity-benefit trigger thresholds, re-confirmed against the new Labour Codes (flagged in Section 6.4 as not yet checked for threshold movement).

## 10. Official Source Directory (consulted this pass)

- udyamregistration.gov.in — MSME classification and Udyam registration process
- fssai.gov.in — FSSAI licensing order and FAQ circular (13 & 27 March 2026)
- foscos.fssai.gov.in — FSSAI eligibility matrix
- mpcb.gov.in / CPCB final categorisation documents — pollution-index categorisation
- labour.gov.in, pib.gov.in — Labour Codes status and OSH Code FAQ
- labour.mponline.gov.in — MP Labour Department draft/final rules tracker
- invest.mp.gov.in — MP Industrial Promotion Policy 2025, sector briefs, single-window/3-year-exemption best-practice note
- nsws.gov.in — National Single Window System
- pmfme.mofpi.gov.in / pib.gov.in — PMFME scheme status

## 11. Roadmap — What Comes Next

This phase deliberately did **not** attempt Parts 10–14 (compliance calendars, full lifecycle workflow, document checklists, decision-engine rule syntax, source-validation appendix) or the Manufacturing and Agro-Processing verticals, to avoid producing a shallow pass across everything rather than a solid one across the foundation. Suggested next phases, in order:

1. **Manufacturing Units** — complete vertical slice in the same Part 4 format (Factory Licence, pollution-category mapping by manufacturing sub-sector, BIS/Legal Metrology, PESO where explosives/hazardous chemicals are involved).
2. **Agro-Processing Units** — complete vertical slice (mandi/APMC touchpoints, rice/dal/oil-mill-specific rules, cold-chain/warehousing-specific incentives).
3. **Part 11 lifecycle workflow** — the 14-stage end-to-end process, sequenced against the MP 3-year-exemption mechanism documented in Section 3.6, ideally as a visual timeline once the stage list is finalised.
4. **Part 10 compliance calendar** — now that FSSAI's renewal requirement has been removed, this needs rebuilding from the current labour/GST/pollution-board return cadences rather than assumed from older templates.
5. **Part 13 decision rules** — once two or three verticals exist, converting the verified conditions above into the IF/THEN rule syntax your brief specified for the recommendation engine.

---
