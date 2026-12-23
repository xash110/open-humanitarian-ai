# Open Humanitarian AI

An offline-first, open-source toolkit for humanitarian needs assessment, relief planning and accessible communication. The aim is to help small organizations and volunteers turn aggregate estimates into transparent planning information without uploading sensitive data.

**Status:** early prototype (v0.4.0). The browser dashboard uses deterministic calculations; the optional synthetic-only local model demo requires a separate installed model. It is not field-validated, a medical or emergency dispatch system, or a system for deciding who receives aid. Human review is essential.

## Public launch and pilot resources

- [Live launch and founder portfolio](https://xash110.github.io/open-humanitarian-ai/launch.html)
- [GitHub releases](https://github.com/xash110/open-humanitarian-ai/releases)
- [Fictional pilot evaluation protocol](launch/PILOT_PROTOCOL.md) — 13 repeatable tasks and consent/privacy guidance
- [Blank pilot results template](launch/PILOT_RESULTS_TEMPLATE.md) — no independent results supplied
- [Demonstration walkthrough and recording script](launch/DEMO_WALKTHROUGH.md)
- [Community engagement kit](launch/COMMUNITY_ENGAGEMENT.md)
- [Release notes](launch/RELEASE_NOTES.md)

Independent user testing, language review, accessibility review and field validation remain outstanding. Outreach materials are drafts, not evidence of invitations or partnerships.

## Features

| Tool | What it does |
| --- | --- |
| Assessment | Summarizes household needs, reach and gaps by sector. |
| Supply planning | Calculates shortfalls and surpluses against human-provided stock targets. |
| Draft situation reports | Produces Markdown with small-cell suppression. |
| Communication | Provides fixed English and Urdu message drafts (not automatic translation). |

## Quick start

Python 3.10 or later; no third-party libraries, API keys, subscriptions or network access required at runtime.

```bash
git clone https://github.com/xash110/open-humanitarian-ai.git
cd open-humanitarian-ai
python -m humanitarian assess examples/assessment.json
python -m humanitarian supply examples/supplies.json
python -m humanitarian report examples/assessment.json
python -m humanitarian message feedback --language ur
python -m unittest discover -s tests -v
```

Use `python3` instead of `python` if required on your system. Run from the repository root. Examples are entirely synthetic.

The assessment example reports 200 household-water needs, 100 reached and a gap of 100. The draft report excludes the small hygiene cell. The supply example reports a 600-litre water shortfall and a surplus of 10 shelter kits.

## Input contracts

Assessment JSON is a list of aggregate records:

```json
[{"zone":"Z01","sector":"water","households_needing":120,"households_reached":65}]
```

Zones must be opaque codes (Z followed by 2–6 digits), not real place names. Allowed sectors: water, food, shelter, hygiene, other. One row per zone and sector. Counts must be nonnegative integers up to one billion; reached must not exceed needing. Input groups must not overlap within a sector, and figures must refer to the same reporting period and definition. Never sum across sectors to estimate distinct households.

Supply JSON is a list of records with exactly item, target and available:

```json
[{"item":"water","target":1500,"available":900}]
```

Items and units: water (litres), food (packages), shelter (kits), hygiene (kits). One row per item. Targets and usable stock are supplied by human planners in the listed units; no ration standards or procurement recommendations are implied.

JSON input is limited to 5 MB. Unknown fields and duplicate keys are rejected. Outputs go to standard output; the tool does not create a database or transmit inputs.

## Responsible use

- Use only synthetic or approved aggregate data; never enter names, phone numbers, addresses or case histories.
- Treat assess and supply outputs as internal working material.
- The report command suppresses entire sectors with nonzero cells smaller than 10 (or a higher threshold supplied with `--minimum`). This is not anonymization; review for contextual disclosure, repeated-release risks and sensitivity before sharing.
- Do not use scores or outputs to deny aid, automate beneficiary selection, or replace community consultation.
- Communication drafts require local language and cultural review before use.

See [Privacy and safe use](PRIVACY.md) for limits and data handling, [Roadmap](ROADMAP.md) for planned work, and [Contributing](CONTRIBUTING.md) to participate.

## License

MIT; see [LICENSE](LICENSE). Maintained under the GitHub account [xash110](https://github.com/xash110).

## Browser dashboard (v0.4)

The dashboard in [docs/](docs/) is a static, dependency-free application. Run it locally:

```bash
python -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open http://127.0.0.1:8000/ in a modern browser. No API keys, external libraries, telemetry or backend are required. The dashboard supports English and Urdu (right-to-left), editable aggregate assessment and supply records, fixed-schema CSV imports and internal CSV exports, and a downloadable assessment situation report. The synthetic example is loaded initially; replacing inputs requires confirmation. Language drafts have not been independently reviewed.

CSV headers must match exactly:

- Assessment: `zone,sector,households_needing,households_reached`
- Supplies: `item,target,available`

Files are processed in browser memory, not uploaded. Refreshing discards edits; downloaded files remain on the device. CSV imports are limited to 5 MB and 10,000 rows. Exports accept only validated enumerated labels and integer counts, reducing spreadsheet formula injection opportunities. The CSV export is internal-use only, not a safe public release. The report excludes suppressed sectors and requires a disclosure-risk acknowledgment before download. These controls do not anonymize information; do not use real beneficiary or sensitive data in public demonstrations.

Run the dashboard logic tests with Node.js 20+ and Python installed:

```bash
node --test tests/*.test.mjs
```

The static docs folder can be hosted with GitHub Pages (main branch, /docs folder); hosting is separate from local processing. GitHub may log ordinary page request metadata; no case data should be entered in public demo contexts.

## Version 0.3: response planning and reporting

[Open the live dashboard](https://xash110.github.io/open-humanitarian-ai/).

- The distribution ledger reconciles opening stock plus receipts minus distributed quantities; it rejects over-distribution and duplicate items. Use one period and the predefined item units. It does not allocate aid or replace physical reconciliation.
- Distribution CSV headers: `item,opening,received,distributed`.
- The checklist tracks human review steps in memory; it is not a readiness score or emergency protocol.
- Assessment reports include coverage percentages, draft review questions and data provenance. The small-cell-suppressed report can be downloaded as text, Excel-compatible CSV, or printed/saved as PDF through the browser. Review disclosure risk before exporting; suppression is not anonymity.
- The bilingual draft-message panel includes fixed feedback and verification messages for local review.
- The synthetic AI prompt generator uses only the built-in example; user-entered records are never included.

## Optional local model demo

The public dashboard does not execute a model or make API requests. A separate command-line experiment can ask an already installed local Ollama model to draft a report from fixed fictional aggregate data only. This requires an existing local installation with cloud features disabled and an installed model; no model or paid API is bundled. See [Ollama documentation](https://docs.ollama.com/faq) for local configuration. The command checks installed model names before generation and will not request downloads. Replace the example model name below with your exact installed local model name:

```bash
python -m humanitarian.ai_demo --model YOUR_MODEL_NAME --language en --confirm-local
```

The command sends the synthetic prompt only to loopback at 127.0.0.1:11434, not to the hosted dashboard. The local server itself is outside the toolkit's control: confirm it is local-only before proceeding. It cannot accept beneficiary data. Model text may be inaccurate, biased or unsafe; verify all claims. It is not integrated into the operational report, nor is it approved for real-life decisions. The adapter is tested with mocked responses; real model quality has not been assessed.

## Founder

Zahid Ali Shah is a humanitarian practitioner with experience in humanitarian coordination and disaster response. He founded Open Humanitarian AI to make transparent, accessible planning tools available to smaller organizations and volunteers. This is an independent project; no employer, organization or partnership endorsement is claimed.

## Version 0.4: public homepage and fictional pilot

- [Homepage](https://xash110.github.io/open-humanitarian-ai/) — project purpose, founder profile and workspace navigation.
- [Pilot workspace](https://xash110.github.io/open-humanitarian-ai/pilot.html) — three entirely invented disaster/displacement scenarios, project activity and budget tracking, aggregate volunteer gaps, and monitoring indicators. Edit integers only. Budget labels are USD, PKR or EUR and do not perform currency conversion; fictional spend is not project expenditure.
- [Assessment workspace](https://xash110.github.io/open-humanitarian-ai/workspace.html) — existing needs, supply, distribution, draft reporting and synthetic-only AI prompt tools. Scenario links load matching built-in datasets; pages do not synchronize records.
- [Bilingual user manual](https://xash110.github.io/open-humanitarian-ai/manual.html) — English and Urdu guidance; translations await independent review.
- [Community contribution guidelines](CONTRIBUTING.md) and public pilot issue template — user-driven feedback, not automated sending.

Project tasks are bounded by planned counts; a negative remaining budget means spend exceeds the entered plan. Volunteer roles should be disjoint to avoid counting the same person twice. Indicators use user-supplied target/actual counts: target zero yields no percentage and >100% is possible without implying impact. All demo cases are illustrative, not factual incidents, field outcomes or adoption metrics. No operational data should be entered into the fictional pilot workspace. A feedback draft contains only selected scenario, area and rating; users may download it, or explicitly open a prefilled public GitHub issue to review and submit themselves. No storage or automatic submissions.

The homepage and all tools run on free static hosting. The website's interface is not a hosted model or an emergency-response system. Verification with practitioners and affected communities remains necessary.
