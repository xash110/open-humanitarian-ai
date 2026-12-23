# Privacy and safe use

## Data minimization

The toolkit is designed for local analysis of approved aggregate estimates. It does not require accounts, telemetry, online models or API credentials. Input files are read from disk; outputs are printed, not automatically stored or sent anywhere. Shell redirection, terminal logs and backups may still retain information.

Only documented fields, opaque zone codes and enumerated sector/item labels are accepted. This reduces accidental identifiers but cannot prevent sensitive information being encoded in allowed values.

## Disclosure risk

The internal assessment and supply commands are not private-release mechanisms. The draft report uses sector totals and omits any sector containing a nonzero cell below the selected threshold (at least 10). It does not include exact zone codes or an overall household total. Thresholding does not guarantee anonymity, especially when combined with other reports, local knowledge, overlapping datasets, small communities or successive releases. Even zero counts can be sensitive.

Before sharing, review the audience, purpose, geography, overlapping releases, risks to affected people and organizational authorization. If in doubt, withhold the report.

## Operational handling

- Never put identifiable beneficiary data, clinical information, exact locations, credentials or real case narratives in this repository, issues or pull requests.
- Use approved storage with restricted access and appropriate encryption for operational files; apply organizational retention and deletion policies.
- Obtain appropriate permission before processing or sharing any real data. Do not use the toolkit as a substitute for informed consent or applicable law.
- Validate estimates against local context. Do not use these tools for medical triage, individual eligibility, automated allocation or emergency dispatch.
- If sensitive information is exposed, stop further sharing and follow the responsible organization's incident response process.

No privacy compliance certification, formal security audit or field validation is claimed. See [Contributing](CONTRIBUTING.md) for reporting concerns.

## Browser dashboard

The static dashboard processes CSV and edits in browser memory, without sending records to a server. It uses no third-party scripts, persistent browser storage, telemetry or external AI. A restrictive content security policy disables application network connections. A static hosting provider can still receive ordinary page request metadata. Downloads, browser extensions, screenshots and operating-system history may retain information. Refreshing clears working records. The report acknowledgment is a reminder, not an authorization mechanism. Only use synthetic or approved aggregate data; never share internal CSV by default.

## Version 0.3 safeguards

Distribution records use predefined items and integer counts, not individual distributions or recipient identifiers. The planning checklist uses fixed review statements; it stores no free-text details. Report CSVs apply the same threshold as text/print drafts and include draft status and threshold metadata. Printing through the in-app control requires the same human acknowledgment; browser screenshots and dev tools are outside the toolkit's control.

The AI prompt feature uses only fixed synthetic figures, never operational input. The optional Python model demo connects directly to the local loopback service after explicit confirmation; no model is automatically downloaded or bundled. The runner's own network and storage behavior is outside our control; use only a local-only configuration. Model output is unverified and never automatically applied to a report or decision.
