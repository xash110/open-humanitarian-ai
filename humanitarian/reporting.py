"""Create a draft report that never includes household identifiers or zones."""
from .assessment import assess
from .privacy import shareable


def situation_report(records, minimum=10):
    rows = shareable(assess(records), minimum)
    lines = ["# Draft humanitarian situation report", "",
             "Aggregate figures only; verify estimates and obtain approval before sharing.",
             "Small cells are suppressed. No cross-sector household total is calculated.", "",
             "| Sector | Households needing | Households reached | Remaining gap |",
             "| --- | ---: | ---: | ---: |"]
    for row in rows:
        lines.append("| {sector} | {needing} | {reached} | {gap} |".format(**row))
    if not rows:
        lines.append("| No reportable sectors | — | — | — |")
    lines.extend(["", "Next step: review gaps with affected communities and response partners.",
                  "This draft is not an allocation or eligibility decision."])
    return "\n".join(lines) + "\n"
