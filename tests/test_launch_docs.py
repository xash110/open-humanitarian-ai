"""Check static launch materials and repository-relative links."""
import re
import unittest
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]


class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []

    def handle_starttag(self, tag, attrs):
        self.links.extend(v for k, v in attrs if k in ("href", "src") and v)


class LaunchDocumentationTests(unittest.TestCase):
    def test_portal_links(self):
        for name in ("index.html", "launch.html"):
            path = ROOT / "docs" / name
            parser = LinkParser()
            parser.feed(path.read_text(encoding="utf-8"))
            for link in parser.links:
                u = urlsplit(link)
                if not u.scheme and u.path:
                    self.assertTrue((path.parent / u.path).is_file(), link)
                elif u.netloc == "github.com" and "/blob/main/" in u.path:
                    self.assertTrue((ROOT / u.path.split("/blob/main/", 1)[1]).is_file(), link)
            if name == "index.html":
                self.assertIn("launch.html", parser.links)

    def test_all_protocol_tasks_and_no_results_claim(self):
        protocol = (ROOT / "launch/PILOT_PROTOCOL.md").read_text(encoding="utf-8")
        self.assertEqual(re.findall(r"^\| (T\d\d) \|", protocol, re.M),
                         [f"T{i:02d}" for i in range(1, 14)])
        template = (ROOT / "launch/PILOT_RESULTS_TEMPLATE.md").read_text(encoding="utf-8")
        self.assertIn("no independent pilot results supplied", template)
        self.assertIn("[not measured]", template)

    def test_launch_relative_markdown_links(self):
        files = list((ROOT / "launch").glob("*.md"))
        self.assertEqual(len(files), 5)
        for path in files:
            for link in re.findall(r"\]\(([^)]+)\)", path.read_text(encoding="utf-8")):
                u = urlsplit(link)
                if not u.scheme and u.path:
                    self.assertTrue((path.parent / u.path).is_file(), link)
