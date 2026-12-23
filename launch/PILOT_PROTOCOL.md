# Fictional pilot evaluation protocol — v0.4.0

Purpose: test usability, calculation correctness, disclosure risk and documentation. This is a formative usability exercise, not a humanitarian impact study, field deployment or validation of AI output.

## Recruitment and consent

Invite adult humanitarian practitioners, volunteers, developers, accessibility reviewers and bilingual reviewers on an opt-in basis. A suggested initial round is 3–5 independent testers (a recruitment goal, not a user count). Recruitment and public posting are not prerequisites to using the toolkit. Explain the exercise, voluntary nature, withdrawal before sharing, absence of compensation, and public nature of GitHub Issues. No real incidents, identifiers, organizations' confidential information, contact lists or beneficiary records. Do not record people or screens without separate permission. Testers may decline any item.

## Facilitator checklist

1. Share the [pilot](https://xash110.github.io/open-humanitarian-ai/pilot.html), [manual](https://xash110.github.io/open-humanitarian-ai/manual.html) and this protocol. Ask testers to use a fresh browser session and built-in data only.
2. Allow 20–30 minutes; ask participants to attempt the tasks independently before offering help.
3. Mark one outcome per attempted task: pass (expected result without assistance), assisted (expected result with help), fail (incorrect result or blocked), or not attempted. Record only anonymous task outcomes; no individual profiles, names or timestamps. Verify failures using synthetic examples.
4. Invite a 1–5 ease-of-use rating and optional non-sensitive observations. Public feedback must use fictional examples. There is no automatic collection.
5. Summarize aggregate outcomes, denominators and missing results. Publish only after disclosure review; with a small group, prefer qualitative findings without individual-level results. Do not treat task success or ratings as adoption or humanitarian impact.

## Repeatable tasks

| ID | Task | Expected result / pass criterion |
|---|---|---|
| T01 | Open homepage; find pilot and manual | Both links work; fictional-data notice is visible |
| T02 | Load Flood; open corresponding assessment example | Scenario is clearly fictional; linked dashboard displays the flood dataset |
| T03 | With freshly reset Flood, change Assessment Completed from 2 to 3 | Completed/target changes from 6/15 to 7/15; remaining budget stays USD 2350 |
| T04 | Set Assessment Completed to 5 when target is 4 | Invalid input rejected or indicated; do not calculate invalid totals |
| T05 | Fresh Flood; change Logistics Available from 8 to 10 | Logistics gap becomes 2 (required 12); surplus remains 0 |
| T06 | Fresh Flood; set Households reached Actual to 110 and Target to 220 | Achievement becomes 50%; set target to zero and percentage is not calculated |
| T07 | Export project CSV; open locally | Activity rows and budget columns match on-screen figures; no identities |
| T08 | In assessment workspace (fresh default sample), generate draft situation report | Small hygiene counts omitted; acknowledgment required before report download |
| T09 | Switch pilot language to Urdu, then back to English | Labels and layout switch; edited values remain unchanged |
| T10 | Choose Translation and ease rating 4 in feedback | English draft reflects choices; no automatic submission; public warning visible |
| T11 | Use keyboard only through main controls and test a narrow screen | Focus visible, controls reachable, tables scroll without hiding required fields |
| T12 | Switch from Flood to Earthquake and Displacement | Confirmation explains reset; accepted switch changes to matching scenario and links |
| T13 | Explain limits after reading manual | Tester identifies fictional data only for pilot, no emergency dispatch/eligibility decisions, no live AI model or automatic feedback |
 
## Interpretation and release gates

All calculation/privacy-critical tasks (T03–T08, T10, T13) should pass in reproducible maintainer checks before describing the build as ready for another fictional pilot. Fix critical privacy or calculation defects before inviting more testers. Accessibility and language concerns are tracked even if no numeric error occurs. No real-data testing until independent humanitarian, privacy and accessibility review and a suitable governance process. Results must identify build and conditions. Track planned invitations separately from actual opt-in sessions. No user, beneficiary or impact figures may be inferred from downloads, visits, issues or synthetic examples.

Use [aggregate results template](PILOT_RESULTS_TEMPLATE.md). Use [public feedback](https://github.com/xash110/open-humanitarian-ai/issues/new?template=pilot_feedback.md) only after reviewing details and deciding voluntarily to post. For a sensitive bug, do not publish data; reproduce with synthetic inputs or withhold the finding until a safe channel is available.
