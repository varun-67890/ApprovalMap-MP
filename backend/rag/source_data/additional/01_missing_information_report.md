# Missing-Information Report — ApprovalMap MP
As of 2026-12-06. Built from a fresh research pass (web) plus the two project memory notes.

## 0. Read this first
- **The earlier FAQ database (Food / Manufacturing / Agro-Processing) was not available in this conversation or in stored project notes.** I could not deduplicate against it or copy its record IDs. All records here use new IDs (`ADD-…`). Each record has `related_existing.topic_keys` and an empty `record_ids` list so you can join later. If you share the old JSON, I can map and de-duplicate.
- Several facts used by older FAQ sets are now outdated. Re-verify any old record that mentions the items in section 1.

## 1. Changes found that may invalidate older FAQs
| Topic | What the sources say | Source | Risk |
|---|---|---|---|
| FSSAI limits | From 1 Apr 2026: registration up to ₹1.5 cr; State licence ₹1.5–50 cr; Central above ₹50 cr (was ₹12 lakh / ₹20 cr) | S01, S02, S03 | Old FAQs wrong |
| Legal challenge | A state government challenged the revised FSSAI rules in court (Nov 2026 report) | S05 | Status unknown |
| Labour Codes | 4 Codes in force 21 Nov 2025; central rules 8 May 2026; factory limit 20 (power) / 40 (no power); contract labour 50 | S11–S14 | Old thresholds wrong |
| MP labour laws | MP Labour Laws (Amendment) Act 2025 gazetted 27 Nov 2025; draft MP rules by Jan 2026; final status not confirmed | S13, S23 | Conflict (see 4) |
| MP S&E | Second Amendment Act 15 Dec 2025: online registration mandatory, central inspection; 9 Apr 2026 circular on cancelling false-document registrations | S15, S16, S19 | Process changed |
| MP single window | MP EoDB Act/Rules 2026 (Rules notified 14 Oct 2026, per secondary report): SIFC, DIFC, MPIDC nodal agency, self-declaration for low risk | S10 | Primary text not read |
| 2023 simplification Act | Time-bound exemption from listed approvals in notified industrial areas | S07, S08, S22 | Existing-unit eligibility unclear |
| White category | Exempt from consent under Water/Air Acts | S17, S18 | MP process unverified |
| 24x7 shops | News report of MP Workplace Empowerment Code 2026 | S20 | Unverified |

## 2. Topics NOT researched in this run (need a follow-up pass)
GST thresholds and rules · Udyam classification limits · Fire NOC rules in MP · Legal Metrology · Boiler approval · Mandi/APMC licences · Packaging-waste (EPR) duties · Groundwater permission · Electricity connection steps · MP incentive amounts under the 2025 industrial policy · PF/ESI thresholds · Special cases (SEZ/EOU, cooperatives, FPOs, SHGs, startups) · Real fee schedules for each state service.

## 3. Coverage of your 14 research items
| # | Item | Where | Depth |
|---|---|---|---|
| 1 | Profile questions | `03` (50 questions, 12 determinations) | Complete as questions; rules for some determinations not covered |
| 2 | Clarification questions | `03` clarification_playbook (20) | Complete |
| 3 | Follow-ups/variations | `04` (30 intents) | Good; extend with real user logs |
| 4 | Hindi/Hinglish | `05` (36 items + glossary) | Needs native review |
| 5 | District authorities | `06` (55 districts, 8 role slots, 11 statewide) | **Structure only: no contact details** |
| 6 | Rural vs urban | `02` ADD-RUR-001…007 | Mostly NEEDS_VERIFICATION |
| 7 | Exceptions | `07` (22) | Good where sourced |
| 8 | Unregistered | ADD-UNR-001…007 | Penalties unverified |
| 9 | Relocate/expand/ownership/closure | ADD-CHG-001…008 | Procedures unverified |
| 10 | Rejection/delay/appeal | ADD-REJ-001…007 | Time limits unverified |
| 11 | Multiple activities | ADD-MUL-001…007 | Mostly NEEDS_VERIFICATION |
| 12 | Conflicting/outdated | ADD-CNF-001…009 | Good |
| 13 | Misconceptions | ADD-MIS-001…012 | Good |
| 14 | Needs professional | ADD-PRO-001…012 | Complete |

## 4. Conflicts left open
1. Factory threshold: 20/40 (OSH Code, MP Amendment Act per law firm) vs a 27 Mar 2026 MP notification under the Factories Act in the labour portal list. Marked NEEDS_VERIFICATION (ADD-CNF-002).
2. Single-window owner: MPIDC (2026 rules, per secondary report) vs MPTRIFAC (older INVEST documents).
3. FSSAI limits: official revision vs a state-court challenge with unknown outcome.
4. S&E fee slabs appear only on a third-party site; not stored as fact.

## 5. Limits of this data
- District directory has **no phones, addresses or emails**; `verified:false` everywhere. Division mapping and the 55-district count must be rechecked.
- 7 of 24 key sources are secondary (law-firm or news summaries). Gazette texts for MP EoDB Rules 2026 and the MP Labour Laws Amendment Act were not read.
- Portals marked `opened_in_this_run:false` (FoSCoS, Udyam, GST, MPPCB domain, etc.) are known links, not re-verified.
- Hindi text is machine-drafted.

## 6. Suggested next steps
1. Send me the earlier FAQ JSON so I can map and dedupe.
2. Load verified district contacts from official portals.
3. Read MP EoDB Rules 2026 and the MP Labour Laws Amendment Act gazettes, then upgrade related records.
4. Run a second pass on the section 2 list.
