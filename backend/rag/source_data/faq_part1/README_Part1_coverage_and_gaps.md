# ApprovalMap MP - Q&A Knowledge Base, Part 1 (FAQ-FP-001 to FAQ-PS-006)

Verification date for every record: **2026-12-06**. Part 1 is a verified starter set, not the full 'hundreds of questions'; Part 2 onward is planned below.

## Totals
- Total questions generated: **46**
- Food Processing FAQs: 9
- Manufacturing FAQs: 7
- Agro-Processing FAQs: 6
- Common Business FAQs: 11
- Government Schemes FAQs: 7
- Problem-Solving FAQs: 6
- Confidence: high 2, medium 32, low 12

## How to read the records
- Schema: exactly the 22 fields from the master prompt, one JSON object per FAQ (arrays in the six dataset files; the same records as JSONL in `00_all_faqs_part1.jsonl`).
- `confidence_level`: **high** = key facts read from an official primary document this round; **medium** = official document plus secondary sources, or secondary sources that agree; **low** = secondary only, conflicting, or the topic was not verified (the answer then tells the user to verify rather than asserting).
- `source_urls`: entries prefixed `SECONDARY:` are non-official (law-firm, news, advisory sites). Down-rank or label them in retrieval; never present them as official. `UNVERIFIED-PENDING:` marks a source still to be found.
- Fees/timelines say 'Not verified' when no official figure was found. Timelines taken from Invest MP clearance lists are the portal's **indicative** targets from a July 2024 document and may be out of date.
- Portal root URLs (FoSCoS, e-Nagar Palika, XGN) are taken from official documents that name them; deep links were not tested. Direct fetch of mppcb.mp.gov.in failed (robots), so MPPCB facts come from search snippets of that site and Invest MP documents.
- Do not confuse **MPPCB** (Madhya Pradesh Pollution Control Board) with **MPCB** (Maharashtra). Several search hits for 'MPCB' were Maharashtra pages and were not used.

## Topics covered in Part 1
- **Food Processing**: Licence category; Documents; Operating without a licence; Validity and renewal; Namkeen unit in Bhopal on rented premises with 5 employees; Packaging information; Multiple products and premises; Hygiene, testing and food safety supervisor; Small spice processing unit with small investment
- **Manufacturing**: Factory licence and worker thresholds; Order of approvals; Consent to Establish / Consent to Operate; Industrial power connection; BIS certification; Plastic manufacturing unit in an industrial area; Existing factory doubling production capacity
- **Agro-Processing**: Flour, rice and dal mills; Rice mill in a rural area; Agricultural land; Cold storage and warehouse; Dairy processing unit with cold storage; Mandi permissions and fees
- **Common Business**: How to start a business in Madhya Pradesh; Is Udyam registration compulsory?; MSME classification limits; GST registration thresholds; Which department handles which approval; What the portals are; Do I need a CA or consultant?; Government fees and hidden costs; Rented premises, home and shop; Fire NOC and the new MP fire rules; Finding all applicable licences; applying together
- **Government Schemes**: MP MSME Development Policy 2025; Industrial Promotion Policy 2025 and food processing multiple; PM Formalisation of Micro Food Processing Enterprises; Prime Minister's Employment Generation Programme; Agriculture Infrastructure Fund; Loan vs subsidy vs incentive; MUDRA credit guarantee; PM Kisan Sampada Yojana
- **Problem-Solving**: Already started without registration; Official demands unofficial payment; Portal not working / payment deducted but application not submitted; Application rejected or pending; FSSAI category changes and the Maharashtra court challenge; Labour code and fire rule changes

## Findings that change older advice (important for the assistant)
- FSSAI turnover bands changed on 1 April 2026: Registration up to Rs 1.5 crore; State Licence above Rs 1.5 crore to Rs 50 crore; Central above Rs 50 crore (earlier Rs 12 lakh / Rs 20 crore). Registrations/licences issued from 1 April 2026 are reported to be perpetual. Maharashtra has challenged the order in the Bombay High Court (reported 3 Nov 2026); no stay was found.
- Labour Codes came into force on 21 Nov 2025; the OSH Code replaces the Factories Act with factory thresholds of 20 workers (power) / 40 (no power). MP's own rules: sources conflict - flagged low/medium confidence.
- MP Fire and Emergency Services General Rules, 2026 reportedly came into force on 12 Oct 2026; older fire NOC fee/time statements may be outdated.
- MSME limits since 1 April 2025: Micro Rs 2.5 crore / Rs 10 crore; Small Rs 25 crore / Rs 100 crore; Medium Rs 125 crore / Rs 500 crore.
- PMFME: extended term ended 30 Sep 2026; continuation not confirmed in the sources found. PMEGP is active (PIB, Oct 2026). CGFMU (MUDRA guarantee) continued to 31 Mar 2031 (PIB, 11 Nov 2026). AIF financing window was to 2025-26; FY 2026-27 status unconfirmed.
- MP policies: Industrial Promotion Policy 2025 (notified 24 Feb 2025) and MP MSME Development Policy / Promotion Scheme 2025 (Gazette 27 Jun 2025). Which policy applies to which unit is unresolved in the sources; the records tell the assistant not to decide without investment and classification.

## Missing or unverified information (carry into Part 2 research)
- MP-specific factory/OSH rules, forms, fees and portal under the OSH Code (MP Labour Department); whether MP changed the 20/40 threshold.
- MPPCB: current categorisation list entries for namkeen/snack frying, spice grinding, rice/dal/flour mills, dairy, plastics; consent fee schedule; validity periods; White-category intimation procedure and form.
- EPFO, ESIC, Professional Tax (MP), Shop and Establishment (MP) thresholds and procedure after the Code on Social Security came into force.
- Trade licence and ULB NOC for State food licence - city-wise practice (Bhopal, Indore, Jabalpur, Gwalior, etc.) and fees.
- Fire NOC fees and the full text of the MP Fire and Emergency Services General Rules, 2026.
- Legal Metrology: packer/manufacturer registration procedure and exemptions in MP; weighing-instrument verification.
- BIS compulsory-certification product list and current Quality Control Orders.
- FSSAI: current document checklists per Kind of Business, annual return rules after 2026 reforms, status of pre-April-2026 licences, food safety supervisor and testing requirements, FoSCoS helpdesk contacts.
- Mandi Board licensing/fee rules for processors; warehouse registration; cold-storage specific approvals.
- Groundwater/borewell permission, LPG/PESO storage permissions, boiler licence, hazardous waste authorisation, CGWA NOC.
- Import Export Code, export approvals, APEDA registration.
- State schemes for women/SC/ST/rural entrepreneurs and self-employment schemes in MP (names and status to be verified); CGTMSE, MUDRA ceilings; PMKSY open calls; PMFME successor.
- Official District Industries Centre directory and contact details.
- Official gazette/PIB links for the OSH Code and MP Gazette text for the MSME Promotion Scheme (the Gazette PDF link came from a secondary article).

## Sources used (official or primary first)
- FSSAI FoSCoS - Kind of Business eligibility schedule updated 01.04.2026 (read in full): https://foscos.fssai.gov.in/assets/docs/Revised_2ndApril2026KindofBusinessEligibility.pdf
- FSSAI press release on reforms (13 Mar 2026) and April 2026 monthly update (search snippets): see source_urls in records.
- Udyam Registration Portal (classification table, 'Important' page); PIB Budget 2025 MSME note.
- Invest MP: Food and Dairy clearances list (read in full, July 2024), EoDB brochure, Industrial Promotion Policy 2025 PDF, NSWS copy of MP Investment Promotion Scheme 2025.
- MPPCB website (search snippets): XGN system, white-category notification dated 10-12-2021.
- PIB: PMEGP release (Oct 2026), AIF release and guidelines, CGFMU continuation (11 Nov 2026); PMKSY cabinet report (newsonair).
- Consumer Affairs (Legal Metrology overview), Legal Metrology (Packaged Commodities) Rules copy, Jharkhand Legal Metrology FAQ (another State's official FAQ).
- GST Council 32nd meeting PIB note.
- Secondary (flagged in records): Business Standard (Maharashtra v FSSAI), Tally, Bajaj Finserv, Mondaq, Legal500, factoHR, Omnivoo, indianHRM, ITDC, Bizastra, BookMyCA, Finraja, Krishicenter, Subsidysetu, Hitavada, Mint, GKToday, Free Press Journal.

## Suggested additional questions for Part 2
- Do I need a boiler licence / PESO licence for LPG or flammable storage?
- Do I need permission for a borewell or groundwater use for my unit?
- How do EPFO and ESIC apply to my unit (worker and wage thresholds) now?
- How do I get Professional Tax and Shop and Establishment registration in MP?
- How do I register for an Import Export Code and export packaged food?
- How do I change address / add machinery / add a product on each licence?
- How do I close a factory legally; cancel GST; surrender FSSAI; handle pending compliance?
- Can I transfer or sell my licence or business?
- Scheme eligibility for women / SC / ST entrepreneurs in MP.
- Bakery, pickle, papad, edible oil, frozen food, fruit juice: category-wise FSSAI and pollution questions.
- Oil mills, fruit and vegetable processing, warehouse registration in agro-processing.
- Misspelt/Hinglish variants and multi-turn follow-ups for each Part 1 topic.

## Plan for next parts
Part 2: registrations (EPFO/ESIC/PT/Shops/trade licence/Legal Metrology/IEC), licences (boiler, LPG, borewell, hazardous waste), documents checklists. Part 3: product-specific food and agro FAQs. Part 4: expansion/closure and problem-solving. IDs continue from the last used number in each dataset (next: FAQ-FP-010, FAQ-MF-008, FAQ-AP-007, FAQ-CB-012, FAQ-GS-008, FAQ-PS-007).
