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
for name, count in manifest["counts"].items():
    kind = {"papers":"work", "corpus":"section", "structures":"structure", "connections":"relationship", "discoveries":"relationship", "translations":"relationship"}.get(name, "record")
    n = 0
    with (base/(name + ".jsonl")).open(encoding="utf8") as data:
        for n, line in enumerate(data, 1):
            row = json.loads(line)
            target = "relationship" if name == "source-readout" and "sources" in row else kind
            for err in validators[target].iter_errors(row):
                errors.append([name, n, row.get("id"), str(err.json_path), err.message[:180]])
    if n != count:
        errors.append([name, n, "count", count])
    success[name] = n
result = dict(revision=manifest["revision"], schema=schema["title"], rows=success, errors=errors)
Path("research-audit/exchange-check.json").write_text(json.dumps(result, indent=2) + "\n", encoding="utf8")
print(sum(success.values()), "rows including subsets and cross-listings", len(errors), "errors", errors[:4])
raise SystemExit(int(bool(errors)))
