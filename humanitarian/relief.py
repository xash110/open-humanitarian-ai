"""Estimate supply gaps in predefined, non-interchangeable units."""
from .validation import count, fields

UNITS = {"water": "litres", "food": "packages", "shelter": "kits", "hygiene": "kits"}


def supply_plan(records):
    """Subtract usable stock from a human-provided target."""
    if not isinstance(records, list):
        raise ValueError("Supply plan must be a list")
    result = []
    seen = set()
    for row in records:
        fields(row, ("item", "target", "available"))
        item = row["item"]
        if not isinstance(item, str) or item not in UNITS or item in seen:
            raise ValueError("Unknown or duplicate item")
        seen.add(item)
        target, available = count(row["target"]), count(row["available"])
        result.append({"item": item, "unit": UNITS[item], "target": target,
                       "available": available, "shortfall": max(0, target - available),
                       "surplus": max(0, available - target)})
    return sorted(result, key=lambda row: row["item"])
