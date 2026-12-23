"""Optional synthetic-only local model demo; no model bundled or downloaded."""
import argparse
import http.client
import json
import re
import sys

FACTS = [
    {"sector": "shelter", "needing": 50, "reached": 30, "gap": 20},
    {"sector": "water", "needing": 200, "reached": 100, "gap": 100},
]


def prompt(language):
    if language not in ("en", "ur"):
        raise ValueError("Unsupported language")
    return (
        "SYNTHETIC TRAINING EXAMPLE ONLY. Draft a short humanitarian situation "
        f"report in {'English' if language == 'en' else 'Urdu'}. "
        f"Use only these fictional aggregate figures: {json.dumps(FACTS)}. "
        "Do not invent facts, dates, locations, causes, population totals or infer suppressed "
        "sectors. Do not make eligibility, dispatch or allocation decisions. "
        "Distinguish figures from questions needing human review. Label as draft."
    )


def request_json(path, payload=None):
    """Direct loopback request. No proxy, redirects, external URL or credentials."""
    conn = http.client.HTTPConnection("127.0.0.1", 11434, timeout=120)
    try:
        conn.request("GET" if payload is None else "POST", path,
                     body=None if payload is None else json.dumps(payload),
                     headers={"Content-Type": "application/json"})
        response = conn.getresponse()
        if response.status != 200:
            raise ValueError("Local model server returned an error")
        raw = response.read(1_000_001)
        if len(raw) > 1_000_000:
            raise ValueError("Model response too large")
        return json.loads(raw)
    finally:
        conn.close()


def generate(model, language="en"):
    if not isinstance(model, str) or not re.fullmatch(r"[a-zA-Z0-9._:-]{1,100}", model):
        raise ValueError("Invalid local model name")
    if "cloud" in model.lower():
        raise ValueError("Cloud model names are not supported")
    available = request_json("/api/tags").get("models", [])
    if not any(isinstance(entry, dict) and entry.get("name") == model
               for entry in available):
        raise ValueError("Model must already be installed locally")
    result = request_json("/api/generate", {"model": model, "prompt": prompt(language),
                                           "stream": False})
    if not isinstance(result.get("response"), str) or result.get("done") is not True:
        raise ValueError("Incomplete model response")
    # Avoid terminal control characters in untrusted model text.
    return "".join(c for c in result["response"] if c in "\n\t" or c.isprintable())


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--model", required=True, help="Exact installed local model name")
    parser.add_argument("--language", choices=("en", "ur"), default="en")
    parser.add_argument("--confirm-local", action="store_true",
                        help="Confirm that cloud features are disabled in your local runner")
    args = parser.parse_args(argv)
    if not args.confirm_local:
        parser.error("Confirm local-only configuration before sending the synthetic prompt")
    try:
        print("UNVERIFIED MODEL DRAFT — SYNTHETIC EXAMPLE ONLY\n")
        print(generate(args.model, args.language))
        return 0
    except (OSError, ValueError, http.client.HTTPException, AttributeError, TypeError):
        print("Local demonstration unavailable; check the installed model and server.",
              file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
