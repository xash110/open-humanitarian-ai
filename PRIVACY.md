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
