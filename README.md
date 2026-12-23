# Open Humanitarian AI

An offline-first, open-source toolkit for humanitarian needs assessment, relief planning and accessible communication. The aim is to help small organizations and volunteers turn aggregate estimates into transparent planning information without uploading sensitive data.

**Status:** early prototype (v0.2.0). The current release is deterministic Python, not a trained AI model. It is not field-validated, a medical or emergency dispatch system, or a system for deciding who receives aid. Human review is essential.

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

## Browser dashboard (v0.2)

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
node --test tests/dashboard.test.mjs
```

The static docs folder can be hosted with GitHub Pages (main branch, /docs folder); hosting is separate from local processing. GitHub may log ordinary page request metadata; no case data should be entered in public demo contexts.
