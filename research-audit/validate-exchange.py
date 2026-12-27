"""Offline full export validation. Requires Python 3 and jsonschema 4."""
from pathlib import Path
import json
from jsonschema import Draft202012Validator

base = Path("public/research-data")
schema = json.loads(Path("public/research-schema.json").read_text(encoding="utf8"))
Draft202012Validator.check_schema(schema)
validators = {name: Draft202012Validator({"$defs": schema["$defs"], "$ref": "#/$defs/" + name}) for name in schema["$defs"]}
manifest = json.loads((base/"manifest.json").read_text(encoding="utf8"))
success = {}
errors = []
record_urls = {}
relocations = []
for name, count in manifest["counts"].items():
    kind = {"papers":"work", "corpus":"section", "structures":"structure", "connections":"relationship", "discoveries":"relationship", "translations":"relationship", "migrations":"migration"}.get(name, "record")
    n = 0
    with (base/(name + ".jsonl")).open(encoding="utf8") as data:
        for n, line in enumerate(data, 1):
            row = json.loads(line)
            target = "relationship" if name == "source-readout" and "sources" in row else kind
            if target == "record":
                record_urls[row.get("id")] = row.get("url")
            if target == "migration":
                relocations.append((n, row))
            for err in validators[target].iter_errors(row):
                errors.append([name, n, row.get("id"), str(err.json_path), err.message[:180]])
    if n != count:
        errors.append([name, n, "count", count])
    success[name] = n
# Dynamic constraints between files are outside the line schema. An older
# PDF locator may be carried forward only at exactly the same printed page.
retired = set()
for n, row in relocations:
    old, live = row.get("previous"), row.get("current")
    url, orig = row.get("url"), row.get("originalUrl")
    valid = (old and live and old == row.get("id") and old not in record_urls
             and old not in retired and old.split(":")[0] == live.split(":")[0]
             and record_urls.get(live) == url and url and orig
             and (url == orig or (url.startswith("/") and orig.startswith("/"))))
    if not valid:
        errors.append(["migrations", n, old, "Check record IDs and publication locators"])
    retired.add(old)
result = dict(revision=manifest["revision"], schema=schema["title"], rows=success, errors=errors)
Path("research-audit/exchange-check.json").write_text(json.dumps(result, indent=2) + "\n", encoding="utf8")
print(sum(success.values()), "rows including subsets and cross-listings", len(errors), "errors", errors[:4])
raise SystemExit(int(bool(errors)))
