"""Command-line entry point. Reads local JSON and writes results to stdout."""
import argparse
import json
from pathlib import Path
import sys

from .assessment import assess
from .communication import message
from .relief import supply_plan
from .reporting import situation_report


def unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError("Duplicate JSON key")
        result[key] = value
    return result


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    for name in ("assess", "supply", "report"):
        command = commands.add_parser(name)
        command.add_argument("file", type=Path)
        if name == "report":
            command.add_argument("--minimum", type=int, default=10)
    comm = commands.add_parser("message")
    comm.add_argument("topic", choices=("feedback", "verification"))
    comm.add_argument("--language", choices=("en", "ur"), default="en")
    args = parser.parse_args(argv)
    try:
        if args.command == "message":
            print(message(args.topic, args.language))
            return 0
        if args.file.stat().st_size > 5_000_000:
            raise ValueError("Input exceeds 5 MB")
        data = json.loads(args.file.read_text(encoding="utf-8"), object_pairs_hook=unique_object)
        if args.command == "report":
            print(situation_report(data, args.minimum), end="")
        else:
            result = assess(data) if args.command == "assess" else supply_plan(data)
            print(json.dumps(result, indent=2))
        return 0
    except (OSError, ValueError, RecursionError):
        print("Invalid input or unreadable file; check the documented schema.", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
