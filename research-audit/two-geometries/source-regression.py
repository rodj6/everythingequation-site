"""Replay one approved source comparison without updating historical evidence.

Run from the site root. No publication or reader regeneration. See source-regression.md.
"""
import argparse
from hashlib import file_digest
import json
from pathlib import Path
import sys
from types import ModuleType
from unittest.mock import patch


SCRIPTS = [
    'research-audit/pdf-numbers.py',
    'scripts/audit-arithmetic-pdfs.py',
    'scripts/audit-research-pdfs.py',
    'research-audit/vector-comparison.py',
    'research-audit/editorial-audit.py',
    'research-audit/iv-vi/pdf_ledger.py',
    'research-audit/iv-vi/compare.py',
    'research-audit/iv-vi/pdf_check.py',
    'research-audit/arithmetic-headings.py',
]
site = Path.cwd()
audit = site / 'research-audit'
archive = site.parent / 'New Papers' / 'Done - already on site'
output = site / 'tmp/tg-edition/source-replay'
write_text = Path.write_text


def digest(path):
    with path.open('rb') as file:
        return file_digest(file, 'sha256').hexdigest()


def check_deposits():
    """Use catalogue identities, never mass-import documents discovered in the directory."""
    catalog = json.loads((site / 'content/research-editions/catalog.json').read_bytes())
    # Match only the publication titles already reviewed for this release.
    archived = {digest(f): f for f in archive.glob('*.pdf')}
    current = archive.parent / 'Two Geometries of Arithmetic Sign Classes.pdf'
    count = pages = 0
    for paper in catalog:
        if paper['id'] == 'two-geometries':
            original = current
        elif paper['sha256'] in archived:
            original = archived[paper['sha256']]
        else:
            raise ValueError('Inspect original PDF location for ' + paper['id'])
        path = (site / 'public' / paper['pdf'].lstrip('/')).resolve()
        assert path.is_relative_to(site / 'public/publications/research-editions')
        assert digest(original) == paper['sha256'] == digest(path), paper['id']
        count += 1
        pages += paper['pages']
    print('Compared publication SHA-256 values', count, 'editions,', pages, 'catalogued pages')


def historical(path):
    text = path.read_text(encoding='utf-8')
    # The original IV–VI files now live one directory deeper. Keep the byte assertions.
    if path.name in ('pdf_ledger.py', 'compare.py'):
        assert text.count("/'New Papers'") == 1
        text = text.replace("/'New Papers'", "/'New Papers'/'Done - already on site'")
    if path.name == 'editorial-audit.py':
        # The AMS auditor expects single TeX files. The later ZIP deposits use iv-vi.
        assert "if p.get('tex')]" in text
        text = text.replace("if p.get('tex')]", "if (p.get('tex') or '').endswith('.tex')]")
        assert "Path('tmp/editorial-audit')" in text
        text = text.replace("Path('tmp/editorial-audit')", "Path('tmp/tg-edition/source-replay/editorial-audit')")
    return compile(text, str(path), 'exec')


def write_report(path, text, *args, **kwargs):
    source = path.resolve()
    assert source.is_relative_to(audit) and path.suffix == '.json', path
    target = output / source.relative_to(audit)
    target.parent.mkdir(exist_ok=True, parents=True)
    write_text(target, text, *args, **kwargs)
    baseline, observed = json.loads(path.read_bytes()), json.loads(text)
    if path.name == 'arithmetic-headings.json':
        assert observed['revision'] == json.loads((site/'public/research-data/manifest.json').read_bytes())['revision']
        baseline.pop('revision')
        observed.pop('revision')
    assert baseline == observed, f'Inspect replay against retained evidence in {path}'
    print('Matched retained evidence', target.relative_to(output), flush=True)


if __name__ == '__main__':
    if not __debug__:
        raise RuntimeError('Run with Python assertions enabled')
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('script', choices=['deposits'] + SCRIPTS)
    name = parser.parse_args().script
    if name == 'deposits':
        check_deposits()
        sys.exit(0)
    script = site / name
    output.mkdir(exist_ok=True, parents=True)
    # Only the selected historical comparison runs, without --write or --cache flags.
    with patch.object(Path, 'write_text', write_report), patch.object(sys, 'argv', [name]):
        if name.endswith('pdf_check.py'):
            source = audit / 'iv-vi/pdf_ledger.py'
            lib = ModuleType('pdf_ledger')
            lib.__file__ = str(source)
            sys.modules['pdf_ledger'] = lib
            exec(historical(source), vars(lib))
        exec(historical(script), dict(__file__=str(script), __name__='__main__'))
