"""Strict validation for the aggregate-only input contract."""
import re

SECTORS = ("water", "food", "shelter", "hygiene", "other")


def fields(record, expected):
    if not isinstance(record, dict) or set(record) != set(expected):
        raise ValueError("Record must contain exactly the documented fields")


def count(value):
    if type(value) is not int or not 0 <= value <= 1_000_000_000:
        raise ValueError("Counts must be integers between 0 and 1 billion")
    return value


def sector(value):
    if not isinstance(value, str) or value not in SECTORS:
        raise ValueError("Unknown sector")
    return value


def zone(value):
    if not isinstance(value, str) or not re.fullmatch(r"Z[0-9]{2,6}", value):
        raise ValueError("Zone must be an opaque code such as Z01")
    return value
