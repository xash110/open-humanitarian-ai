"""Summarize aggregate service gaps without ranking people."""
from .validation import count, fields, sector, zone


def assess(records):
    """Return sector-level totals; input groups must not overlap."""
    if not isinstance(records, list):
        raise ValueError("Assessment must be a list")
    totals = {}
    seen = set()
    for row in records:
        fields(row, ("zone", "sector", "households_needing", "households_reached"))
        key = (zone(row["zone"]), sector(row["sector"]))
        if key in seen:
            raise ValueError("Duplicate zone/sector")
        seen.add(key)
        need = count(row["households_needing"])
        reached = count(row["households_reached"])
        if reached > need:
            raise ValueError("Reached cannot exceed need")
        target = totals.setdefault(key[1], {"needing": 0, "reached": 0})
        target["needing"] += need
        target["reached"] += reached
    return [
        {"sector": name, **totals[name],
         "gap": totals[name]["needing"] - totals[name]["reached"]}
        for name in sorted(totals)
    ]
