"""Conservative suppression for aggregate reports (not anonymization)."""


def shareable(rows, minimum=10):
    """Suppress sectors returned by assess() with any small nonzero cell."""
    if type(minimum) is not int or minimum < 10:
        raise ValueError("Minimum must be an integer of at least 10")
    return [
        dict(row) for row in rows
        if all(row[key] >= minimum or row[key] == 0
               for key in ("needing", "reached", "gap"))
        and row["needing"] >= minimum
    ]
