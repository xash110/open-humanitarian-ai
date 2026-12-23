# Contributing

Contributions from humanitarian practitioners, developers, translators and community representatives are welcome.

1. Discuss substantial changes through a GitHub issue first. Describe the problem and affected users without sharing real beneficiary data.
2. Fork the repository and create a branch.
3. Keep changes focused, document assumptions and include synthetic test fixtures.
4. Run `python -m unittest discover -s tests -v` from the repository root.
5. Open a pull request describing the change, tests, limitations, privacy implications and language review (if applicable).

Keep the runtime dependency-free where practical. Validate inputs, avoid hidden network calls and never commit credentials or operational datasets. Contributions must be compatible with the MIT license.

Be respectful, inclusive and constructive. Do not post case details, identifying information, personal attacks or discriminatory content. Raise safety concerns promptly without exposing affected individuals.

For a security or privacy vulnerability, use GitHub private vulnerability reporting if enabled. Otherwise open a minimal issue requesting a private contact channel, without publishing exploit details or sensitive records.

For dashboard changes, also run `node --test tests/dashboard.test.mjs` with Node.js 20+ and Python available. Test both languages, keyboard navigation and narrow screens. Keep the dashboard offline-first, avoid external resources and use synthetic CSV only.

## Community pilot feedback (v0.4)

Try a fictional scenario on the [pilot workspace](https://xash110.github.io/open-humanitarian-ai/pilot.html) first. Feedback can be downloaded or submitted through the repository's public issue template. Please identify the scenario and feature, expected vs actual behavior, and if relevant the browser/language. Never include personal, beneficiary, case or operational records. Review translations with native speakers; review assumptions with humanitarian practitioners and affected communities where appropriate. Feedback does not imply endorsement, field validation, or a commitment to implement requests.
