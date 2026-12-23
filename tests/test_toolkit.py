import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

from humanitarian.assessment import assess
from humanitarian.communication import message
from humanitarian.privacy import shareable
from humanitarian.relief import supply_plan
from humanitarian.reporting import situation_report


def record(zone="Z01", sector="water", need=20, reached=10):
    return dict(zone=zone, sector=sector, households_needing=need,
                households_reached=reached)


class AssessmentTests(unittest.TestCase):
    def test_aggregation(self):
        self.assertEqual(assess([record(), record("Z02", need=30, reached=15)]),
                         [{"sector": "water", "needing": 50, "reached": 25, "gap": 25}])

    def test_empty(self):
        self.assertEqual(assess([]), [])

    def test_invalid_counts(self):
        for value in (-1, True, 1.5, "20", 1_000_000_001):
            with self.subTest(value=value), self.assertRaises(ValueError):
                assess([record(need=value, reached=0)])

    def test_excess_reached(self):
        with self.assertRaises(ValueError):
            assess([record(need=10, reached=11)])

    def test_duplicate(self):
        with self.assertRaises(ValueError):
            assess([record(), record()])

    def test_extra_field(self):
        with self.assertRaises(ValueError):
            assess([{**record(), "name": "synthetic"}])

    def test_invalid_zone_and_sector(self):
        for row in (record(zone="street"), record(sector="unknown")):
            with self.assertRaises(ValueError):
                assess([row])


class SupplyTests(unittest.TestCase):
    def test_shortfall_and_surplus(self):
        rows = supply_plan([dict(item="water", target=12, available=5),
                            dict(item="food", target=4, available=10)])
        self.assertEqual((rows[0]["surplus"], rows[1]["shortfall"]), (6, 7))
        self.assertEqual(rows[1]["unit"], "litres")

    def test_duplicate_and_invalid(self):
        row = dict(item="water", target=10, available=10)
        for invalid in ([row, row], [{**row, "item": "medication"}],
                        [{**row, "available": -1}]):
            with self.assertRaises(ValueError):
                supply_plan(invalid)


class PrivacyTests(unittest.TestCase):
    def test_small_gap_suppressed(self):
        self.assertEqual(shareable(assess([record(need=30, reached=29)])), [])

    def test_small_reached_suppressed(self):
        self.assertEqual(shareable(assess([record(need=30, reached=1)])), [])

    def test_small_total_suppressed(self):
        self.assertEqual(shareable(assess([record(need=9, reached=0)])), [])

    def test_zero_gap_valid(self):
        self.assertEqual(len(shareable(assess([record(need=20, reached=20)]))), 1)

    def test_minimum(self):
        for value in (9, True, 20.5):
            with self.assertRaises(ValueError):
                shareable([], value)

    def test_report(self):
        text = situation_report([record(), record("Z02", sector="food", need=3, reached=0)])
        self.assertIn("| water | 20 | 10 | 10 |", text)
        self.assertNotIn("food", text)
        self.assertNotIn("Z01", text)
        self.assertNotIn("Z02", text)


class CommunicationTests(unittest.TestCase):
    def test_messages(self):
        self.assertIn("feedback", message("feedback"))
        self.assertIn("رائے", message("feedback", "ur"))

    def test_bad_language(self):
        with self.assertRaises(ValueError):
            message("feedback", "xx")


class CLITests(unittest.TestCase):
    def test_assess_example(self):
        result = subprocess.run([sys.executable, "-m", "humanitarian", "assess",
                                 "examples/assessment.json"], capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        rows = json.loads(result.stdout)
        self.assertEqual(rows[-1]["gap"], 100)

    def test_invalid_does_not_echo_input(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "bad.json"
            path.write_text('[{"name":"SYNTHETIC_SECRET"}]', encoding="utf-8")
            result = subprocess.run([sys.executable, "-m", "humanitarian", "report", str(path)],
                                    capture_output=True, text=True)
        self.assertEqual(result.returncode, 2)
        self.assertNotIn("SYNTHETIC_SECRET", result.stderr + result.stdout)


if __name__ == "__main__":
    unittest.main()
