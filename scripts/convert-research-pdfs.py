#!/usr/bin/env python3
"""Produce sectional HTML, positional text and evidence from the two PDF-only deposits.

Requires PyMuPDF and fontTools. Run from the site root with
python scripts/convert-research-pdfs.py [faraday|observable-completion].
"""
import argparse
from collections import defaultdict
import hashlib
import html
import importlib.util
import json
from pathlib import Path
import re
import sys
from tempfile import TemporaryDirectory
import pymupdf as fitz

ROOT = Path(__file__).resolve().parents[1]
# The historical tree includes tracked converter bytecode. Importing these
# dependencies must not overwrite a reader's existing cache.
sys.dont_write_bytecode = True
SPEC = importlib.util.spec_from_file_location('reading', ROOT/'scripts/convert-reading-editions.py')
reader = importlib.util.module_from_spec(SPEC)
sys.modules[SPEC.name] = reader
SPEC.loader.exec_module(reader)
VECTOR_SPEC=importlib.util.spec_from_file_location('alignment',ROOT/'scripts/align-research-vectors.py')
alignment=importlib.util.module_from_spec(VECTOR_SPEC)
VECTOR_SPEC.loader.exec_module(alignment)
WINDOW_SPEC=importlib.util.spec_from_file_location('windows',ROOT/'scripts/source-windows.py')
windows=importlib.util.module_from_spec(WINDOW_SPEC)
WINDOW_SPEC.loader.exec_module(windows)
rh = reader.rh
CONTENT = ROOT/'content/research-editions'
SLUGS = ('faraday', 'observable-completion')
DEPOSITS = {d['id']: d for d in json.loads((CONTENT/'catalog.json').read_text('utf-8')) if d['id'] in SLUGS}
reader.RESULT = re.compile(r"^(Theorem|Lemma|Proposition|Corollary|Definition|Remark|Example|Claim|Conjecture)\s+((?:[A-Z]\.)?\d+(?:\.\d+)*[a-z]?)\b", re.I)

# Use PDF destinations for page assignments. Break the 119-page section 8
# at its eleven genuine subsections, keeping shorter sections intact.
def outline(document, edition):
    parts = []
    for chapter in reader.build_outline(document, edition):
        anchor = chapter['outlineAnchor']
        if chapter['level'] > 1 and not (edition == 'observable-completion' and anchor.startswith('subsection.8.')):
            continue
        number = anchor.partition('.')[2]
        slug = 'section-' + number.lower().replace('.', '-') if number else anchor
        if anchor == 'front-matter':
            slug = 'abstract'
        title, intro = LEADS[edition][number or slug]
        parts.append(dict(slug=slug, title=title, number=number, startY=chapter['startY'],
                          firstPage=chapter['firstPage'], lead=intro))
    return parts


# The upstream converter's hard-coded footer height for US Letter would
# silently remove ones, twos, etc. inside A4 equations on the first pages.
extract_spans = rh.extract_spans
class TextPage:
    number = -9999
    def __init__(self, page):
        self.get_texttrace = page.get_texttrace
        self.get_text = page.get_text

def body_spans(page, fonts):
    spans, _ = extract_spans(TextPage(page), fonts)
    retain_negations(page, spans)
    repair_endings(spans)
    Formula.page(page.get_drawings())
    body, ignored = [], []
    for span in spans:
        if span.font == 'LMRoman9-Regular' and abs(span.baseline - 43.81) < .02 and page.rect.height == 792:
            ignored.append({'text': span.text, 'reason': 'running title'})
        else:
            body.append(span)
    return body, ignored

rh.extract_spans = body_spans

def retain_negations(page, spans):
    # The XeLaTeX engine writes \not as zero-advance ink at the same
    # origin as the signed symbol. MuPDF's high-level prose API may omit
    # it, so restore the Unicode relation from the actual glyph trace.
    slashes = {(round(x,2), round(y,2)) for run in page.get_texttrace()
               for val, _, (x,y), _ in run['chars'] if chr(val) == '̸'}
    restored = set()
    if not slashes:
        return
    for span in spans:
        for i, (char, box) in enumerate(span.char_boxes):
            if char == '̸':
                span.char_boxes[i] = ('',box)
                continue
            loc = next((p for p in slashes if abs(p[0]-box.x0)<.04 and abs(p[1]-span.baseline)<.04), None)
            if not loc or char.isspace():
                continue
            replacement = {'=':'≠', '⊆':'⊈', '∈':'∉'}.get(char, char+'̸')
            if i and span.char_boxes[i-1][0] == '̸':
                span.char_boxes[i-1] = ('', span.char_boxes[i-1][1])
            span.char_boxes[i] = (replacement, box)
            restored.add(loc)
    if restored != slashes:
        raise ValueError(('Lost negation', page.number+1, slashes-restored))


# Protect connected inline radicals, scripts and fractions that MuPDF
# sometimes places on separate lines or attaches to the preceding row.
base_cluster = rh.cluster_page
def cluster(spans, page_number, checked):
    rows = base_cluster(spans, page_number, checked)
    text = [r for r in rows if r.kind == 'prose']
    if not text:
        return rows
    for row in rows:
        if row.kind == 'checked':
            continue
        for span in list(row.spans):
            if span.prose or (row.kind == 'prose' and abs(row.y-span.baseline) < .8):
                continue
            top = span.text.strip().startswith('√') or span.font.startswith('CMEX')
            estimated = span.baseline + (.8*span.size if top else 0)
            if span.size < 6.5:
                # A prime or script inside an inline numerator can sit
                # closer to the preceding prose baseline than its own.
                for bar in Formula.rules:
                    if bar.width < 80 and bar.x0-.1 < (span.box.x0+span.box.x1)/2 < bar.x1+.1 and abs(bar.y0-span.baseline)<6:
                        estimated = bar.y0 + 2.5
                        top = True
                        break
            candidates = [r for r in text if abs(r.y-estimated) <= (5.4 if top else 7.2)]
            if not candidates:
                continue
            possible = [r for r in candidates if not any(
                t.prose and t.box.x0+.5 < (span.box.x0 + span.box.x1)/2 < t.box.x1-.5 and t.text.strip()
                for t in r.spans)]
            if not possible: continue
            nearest = min(possible, key=lambda r: abs(r.y-estimated))
            if row.kind == 'math' or top:
                if nearest is not row:
                    # A display numerator can reach the preceding text
                    # baseline. Never move its prime into empty space at
                    # the far end of the prose line.
                    if not any(max(t.box.x0-span.box.x1,span.box.x0-t.box.x1) < 9
                               for t in nearest.spans):
                        continue
                    row.spans.remove(span)
                    nearest.spans.append(span)
    for row in text:
        for s in list(row.spans):
            if s.prose or abs(row.y-s.baseline) < 1:
                continue
            if any(t is not s and max(t.box.x0-s.box.x1,s.box.x0-t.box.x1)<8 for t in row.spans):
                continue
            display = next((r for r in rows if r.kind=='math' and any(
                abs(t.baseline-s.baseline)<7 and max(t.box.x0-s.box.x1,s.box.x0-t.box.x1)<2
                for t in r.spans)), None)
            if display:
                row.spans.remove(s)
                display.spans.append(s)
    return [r for r in rows if r.spans]

rh.cluster_page = cluster

reader.FIGURES = {1: (14, 399, 598, "Five completion problems, their implications and strict separations")}
reader.figure_boxes = lambda ed, page: [('figure', 1, fitz.Rect(16, 398, 580, 649), None)] \
    if ed == 'observable-completion' and page == 14 else []


# Keep subsequent links stable when a single checked display reunites
# several former fragments. Each pair is the inclusive old block range.
REUNITED = {
    'faraday':{6:[(8,9)],22:[(12,13),(14,15)]},
    'observable-completion':{
        60:[(9,11)],66:[(8,12)],69:[(4,5)],79:[(3,5)],117:[(7,9)],
        129:[(4,8)],136:[(16,21)],140:[(7,18)],156:[(10,19)],164:[(14,16)]},
}

def restore_ids(text,edition,html_aliases=False):
    def restore(m):
        number=int(m[2])
        for first,last in REUNITED[edition].get(int(m[1]),[]):
            if number>first:
                number+=last-first
        return f'p-{m[1]}-b-{number:02d}'
    text=re.sub(r'p-(\d{4})-b-(\d+)',restore,text)
    if html_aliases:
        for pn,pairs in REUNITED[edition].items():
            for first,last in pairs:
                prefix=f'p-{pn:04d}-b-'
                selector=f'<figure class="rh-formula" id="{prefix}{first:02d}"'
                if selector in text:
                    aliases=''.join(f'<span class="rh-source-anchor" id="{prefix}{k:02d}"></span>'
                                    for k in range(first+1,last+1))
                    text=text.replace(selector,aliases+selector)
    return text



# Preserve the order of fractions, even when the geometric extraction
# visits the denominator first. Keep the source typesetting as authority.
class Formula:
    rules = ()
    @classmethod
    def page(cls, paths):
        cls.rules = sorted((s['rect'] for s in paths if s['rect'].height < .1
                            and 1 < s['rect'].width < 260), key=lambda r: r.width)

    @staticmethod
    def axis(parts):
        weights = defaultdict(float)
        for s in parts:
            weights[round(s.baseline,1)] += s.size**3 * len(s.text.strip())
        return max(weights, key=weights.get)

    @classmethod
    def closures(cls, spans):
        """Recover the source rules over the normalized effects and their cone."""
        if not cls.rules or not any('ℰ' in s.text or 'C' in s.text for s in spans):
            return spans
        import copy
        output = list(spans)
        for j,s in enumerate(spans):
            if s.font.startswith(('CMSY','CMMI')) and ('ℰ' in s.text or 'C' in s.text):
                glyphs = list(s.char_boxes)
                for i,(ch,box) in enumerate(glyphs):
                    if ch not in ('ℰ','C'):
                        continue
                    bar = next((b for b in cls.rules if abs(b.x0-box.x0)<.06
                                and .77 < (s.baseline-b.y0)/s.size < .89),None)
                    if bar is None:
                        continue
                    if ch=='ℰ' and abs(bar.width-.617*s.size)<.2:
                        glyphs[i]=(r'\overline{ℰ}',box)
                    elif ch=='C' and j+1<len(spans):
                        sub=spans[j+1]
                        if sub.text.strip() in ('eff','eﬀ') and abs(sub.box.x1-bar.x1)<2:
                            glyphs[i]=(r'\overline{C_{eff}}',box)
                            output[j+1]=None
                if glyphs!=s.char_boxes:
                    output[j]=copy.copy(s)
                    output[j].text=''.join(g for g,_ in glyphs)
        return [s for s in output if s is not None]

    @classmethod
    def fractions(cls, spans):
        spans=cls.closures(spans)
        if len(spans)<2 or not cls.rules:
            return spans
        box = rh.rectangle([s.box for s in spans])
        for bar in cls.rules:
            y = bar.y0
            if not (box.y0 < y < box.y1 and box.x0-1 <= bar.x0 and bar.x1 <= box.x1+1):
                continue
            subset = [s for s in spans if bar.x0-.3 < (s.box.x0+s.box.x1)/2 < bar.x1+.3
                      and y - 11 < s.baseline < y + 13.5 and s.text.strip()]
            upper = [s for s in subset if s.baseline < y-.5]
            lower = [s for s in subset if s.baseline > y+.5]
            if not upper or not lower: continue
            # A radical bar lies above every glyph of its radicand.
            if any(s.text.strip()=='√' and abs(s.baseline-y)<2.5 and abs(s.box.x1-bar.x0)<1.0
                   for s in spans):
                continue
            ax, bx = cls.axis(upper), cls.axis(lower)
            if not ((.5 < y-ax < 8) and (4 < bx-y < 11.5)):
                continue
            if any(s.box.x1 > bar.x1+1 or s.box.x0 < bar.x0-3 for s in upper+lower):
                continue
            term = '(' + positional(upper, ax) + ')/(' + positional(lower,bx) + ')'
            merged = rh.Span(term,'MathFraction',max(s.size for s in subset),y+2.5,
                             fitz.Rect(bar.x0,y-4,bar.x1,y+6),[],-1,-1)
            included = {id(s) for s in upper+lower}
            spans = [s for s in spans if id(s) not in included]+[merged]
        return spans

def positional(spans, baseline):
    import copy
    parts = []
    for span in spans:
        token = span.text.strip()
        if token in ('√','̂','̃','̄','∑','∏','∫','∬','⋃','⋂','⋁','⋀') or span.font.startswith('CMEX'):
            span = copy.copy(span)
            span.baseline = baseline
        parts.append(span)
    return parse_position(parts,baseline)


# These are exact positional sequences from the two pinned PDFs. Their
# numerator, radical bar and radicand were compared with the printed page
# before linearisation. The nested and multiline cases have source boxes
# in checked-math.json instead of broad substitutions.
RADICALS = {
    '√^{1}_{2}∫^{ 2}_{0}^{π}':r'\frac{1}{\sqrt{2}}\int_{0}^{2\pi}',
    '√^{1}_{2}(^{ 1}_{1−}^{1}_{1})':r'\frac{1}{\sqrt{2}}\begin{pmatrix}1&1\\1&-1\end{pmatrix}',
    '√^{1}_{2}√‖C_{deg}‖^{2}_{F}+ ‖C_{⊥}‖^{2}_{F}':r'\frac{1}{\sqrt{2}}\sqrt{‖C_{deg}‖^{2}_{F}+ ‖C_{⊥}‖^{2}_{F}}',
    '√^{1}_{2}':r'\frac{1}{\sqrt{2}}',
    '√^{i}_{2}':r'\frac{i}{\sqrt{2}}',
    '√^{im}_{2}':r'\frac{im}{\sqrt{2}}',
    '√^{σ⊥}_{π}e^{−σ⊥2r⊥2/2}':r'\frac{\sigma_\perp}{\sqrt{\pi}}e^{-\sigma_\perp^2 r_\perp^2/2}',
    '=^{φk+1−}√^{(−}_{5}^{τ)k+1} −1 <^{φ}√^{k+1}_{5}':r'=\frac{\varphi^{k+1}-(-\tau)^{k+1}}{\sqrt{5}}-1 <\frac{\varphi^{k+1}}{\sqrt{5}}',
    '√^{φ3}_{5}':r'\frac{\varphi^3}{\sqrt{5}}',
    '⌊^{3}√^{πφ}_{5}^{3}√∆_{σ}/ε⌋':r'\left\lfloor\frac{3\pi\varphi^3}{\sqrt{5}}\sqrt{\Delta_\sigma/\varepsilon}\right\rfloor',
    '^{18}√^{πφ}_{5}^{3}':r'\frac{18\pi\varphi^3}{\sqrt{5}}',
    '^{ 18}√√^{3}_{5}^{πφ3}':r'\frac{18\sqrt{3}\pi\varphi^3}{\sqrt{5}}',
    '^{1±}√^{1+4}_{2}^{c}':r'\frac{1\pm\sqrt{1+4c^2}}{2}',
    '√^{1}_{d}∑_{j}^{d}_{=1}':r'\frac{1}{\sqrt{d}}\sum_{j=1}^d',
    '√^{1}_{5}':r'\frac{1}{\sqrt{5}}',
    '√1 −|⟨ψ|ϕ⟩|^{2}':r'\sqrt{1 −|⟨ψ|ϕ⟩|^{2}}',
    '^{I2±}√^{2}_{5}^{iσa}':r'\frac{I_2\pm 2i\sigma_a}{\sqrt{5}}',
    '√^{⟨u|ψ}_{−}^{⟩}_{1}':r'\frac{\langle u|\psi\rangle}{\sqrt{\langle\psi|F_j^{-1}|\psi\rangle}}',
    '^{1−√}√^{1}_{γ}^{−γ}|e_{0}e_{0}⟩+√γ∑^{d}_{m}^{−}_{=1}^{1}':r'\frac{1-\sqrt{1-\gamma}}{\sqrt{\gamma}}|e_{0}e_{0}⟩+\sqrt{\gamma}\sum_{m=1}^{d-1}',
}

def repair_radicals(text):
    if '√' in text:
        for key,value in RADICALS.items():
            text=text.replace(key,value)
    return text

parse_position = rh.inline_parse
rh.inline_parse = lambda spans, baseline: repair_radicals(positional(Formula.fractions(spans),baseline))
display_math = rh.display_text
rh.display_text = lambda spans: repair_radicals(display_math(Formula.fractions(spans)))


class PublicationVector(reader.PageVector):
    """Include fraction bars and radical strokes in the inline geometry too."""
    display_spans = {}
    alignment_reports = []
    def __init__(self, page, path):
        super().__init__(page, path)
        self.strokes = []
        paths = page.get_drawings()
        Formula.page(paths)
        if len(paths) == len(self.drawings):
            self.strokes = [(d['rect'], name) for d, name in zip(paths, self.drawings)]
        self.active = []

    def crop(self, identifier, box, spans=(), inline=False, label=None):
        self.active = []
        display = self.display_spans.get(identifier)
        if display:
            # Exclude ink from adjoining text lines at the top and bottom
            # of a display. Keep the native drawing paths for its rules.
            from bisect import bisect_left, bisect_right
            box = fitz.Rect(box) + (-.6, -1.35, .7, 1.2)
            refs = [ref for y, x, ref in self.glyphs[bisect_left(self.ys,box.y0-1):bisect_right(self.ys,box.y1+4)]
                    if box.x0-1<=x<=box.x1+1 and any(
                        s.box.x0-.36 <= x < s.box.x1+.03 and abs(y-s.baseline)<=.13 for s in display)]
            if not refs:
                raise ValueError(('Empty display',identifier))
            self.symbol(identifier,box,[*refs,*self.drawings])
            return self.markup(identifier,box.width,box.height,False,label)
        if inline:
            if self.strokes:
                box=fitz.Rect(box)+(-.1,-.75,.6,0)
                self.active = [name for stroke, name in self.strokes if
                               box.x0 - 1 <= (stroke.x0+stroke.x1)/2 <= box.x1+1 and
                               box.y0 - .5 <= (stroke.y0+stroke.y1)/2 <= box.y1 + .5]
            else:
                self.active = self.drawings
        result = super().crop(identifier, box, spans, inline, label)
        self.active = []
        return result

    def symbol(self, identifier, box, refs):
        super().symbol(identifier, box, [*refs, *self.active])

    def save(self, public):
        key=self.asset_path.split('/')[-1]
        report=alignment.align(self.svg, self.page, key)
        self.alignment_reports.append(dict(page=self.number,**json.loads(restore_ids(json.dumps(report),key))))
        for symbol in self.svg.findall(alignment.NS+'symbol'):
            symbol.set('id',restore_ids(symbol.get('id'),key))
        super().save(public)

reader.PageVector = PublicationVector

original_groups = reader.conversion_groups
def conversion_groups(*args):
    groups = original_groups(*args)
    number = args[1]
    PublicationVector.display_spans = {
        f'p-{number:04d}-b-{i:02d}': [s for row in data for s in row.spans]
        for i, (_,kind,_,data) in enumerate(groups,1) if kind in ('math','checked')}
    return groups
reader.conversion_groups = conversion_groups

# Resolve native destinations directly. Asking MuPDF to re-read the whole
# page per reference costs more than decoding all its mathematics.
def link_records(page, urls):
    result = []
    for link in page.get_links():
        dest = link.get('nameddest')
        if dest:
            href = urls[dest]
            label = 'Source reference ' + dest.replace('.', ' ', 1)
        else:
            href = link.get('uri', '')
            if not href.startswith(('https://', 'http://')):
                raise ValueError('Unsupported PDF link', link)
            label = href
        result.append((link['from'], href, label))
    return result


# Checked discretionary line breaks. Keep technical compounds (including
# fixed-cutoff and non-resonant) and all maths untouched.
JOINS = set("""
abla-tion ac-tive accept-ing accompa-nying achiev-ing adap-tive al-l al-phabet
am-plitude ampli-tude an-alytic an-alytically an-gle analyti-cally ap-plying ar-bitrary
asymp-totic at-tain auto-matically av-erage ba-sis back-ward be-tween bi-nary
bifur-cation bifur-cations bud-get cam-bridge cancella-tion candi-dates canon-ical
car-riers cer-tificates cer-tified certi-fication certi-fied certi-fies certifi-cations
certifica-tions chal-lenges char-acterization characteriza-tion chil-dren chiri-bella
chronologi-cal claren-don clas-sical clas-sify classi-cal closed-ness co-herent
coars-est coeffi-cient coher-ent col-lapse com-bination com-mutator com-pactness
com-paring com-pletely com-plexity com-posed commu-tation compar-ison comple-tion
complet-ing computa-tion con-firming con-sequently con-sisting con-stants con-straint
con-struct con-temporary con-traction con-tractive con-trasted con-trol con-trolling
con-trols con-vention con-vergence con-versely condi-tion confu-sion congru-ence
conser-vation construc-tive conti-nuity contrac-tion contravari-ant conven-tion
corol-lary corollar-ies correspond-ing coun-terexamples count-able counterex-amples
cri-terion criti-cal de-coupling de-rive de-tected de-tecting de-tection de-tects
decom-posing decompos-ing decou-pling defini-tion degen-eracy dephas-ing depolariza-tion
deriva-tives deter-mine deter-mining deter-ministic di-chotomy di-rect di-rectly
dif-ferential dis-tributions discontin-uous distin-guished do-mains dra-matically
draw-ing dynam-ical dynam-ics effec-tive eigen-sections eigen-value eigen-values
eigen-vector ellip-tic en-tanglement en-velope equiv-alence equiv-alent equiv-alently
equivari-ance er-rata estab-lishes estab-lishing esti-mates ev-ery ev-erywhere
eval-uation every-thingequation everythingequa-tion ex-act ex-actly ex-changing
ex-isting ex-panding ex-plicit ex-pressions ex-tend ex-tending ex-tends ex-tracted
ex-tremizer expo-nent fam-ilies fam-ily fi-nally fi-nite fix-ing fluc-tuation fol-lows
forc-ing func-tional ge-ometry gen-erators gener-ator generat-ing giv-ing gravita-tional
hamilto-nian her-mitian hermi-tian het-erogeneous heteroge-neous holomor-phic homo-topy
homogene-ity iden-tically iden-tity identi-cal identi-cally in-finitely in-stead
in-strument in-struments in-tegrand in-termediate in-variance in-variant in-voking
includ-ing incorpo-rating indistinguish-able infor-mation instabil-ity instru-ment
instru-ments inte-gral inte-grals inte-gration inter-leaved interact-ing interme-diate
intertwin-ing invari-ance invari-ant inven-tiones irre-ducible ker-nel ker-nels le-gal
lem-mas lim-its lin-ear lo-cal loga-rithmic lumpa-bility lumpabil-ity lya-punov
ma-jority manda-tory map-ping mar-gin match-ing mathe-matica mathe-matical mathe-matics
mathemati-cal mathematis-chen measure-ments mech-anism mech-anisms mecha-nism
mem-oryless mini-mality minimal-ity miscali-bration mo-menta momen-tum mono-tonicity
more-over mul-tiple mul-tiplier multi-plicity multi-plies nega-tive non-linear
nondi-agonal nonlin-ear nonneg-ative nonnega-tive nonperturba-tive nor-malization
nor-malized normal-ized numer-ical ob-structions observ-ability observ-ables
observa-tion obstruc-tions oc-curs off-set op-erator op-timal opera-tions opera-tor
opera-tors opti-mum orig-inating oscilla-tors pair-ing par-tial partic-ular pas-sive
per-sists pertur-bative perturba-tions phys-ical po-larized poly-nomial polyno-mial
pool-ing posi-tivity pre-fixes predeter-mined pro-cesses pro-duces pro-jection prod-uct
prop-agated propa-gation propo-sition proposi-tion proto-cols prov-ing pseu-dospectral
pu-rification publi-cations purifi-cation quan-titative quan-tum quanti-fier
quantiza-tion quo-tients ra-manujan ra-tional random-ization re-alizability re-covering
re-cursion re-duce re-mark re-quiring re-solve re-solved re-stricted read-out read-outs
realiza-tion recur-sion reg-ulated rel-ative rep-resentative reten-tion ro-bustness
robust-ness s-tate satu-ration sched-uled sec-tion sepa-rable sepa-rating sepa-ration
separa-tion set-ting sharpen-ing si-multaneously sim-ple sim-plest simul-taneously
simultane-ously sin-gle skele-ton spec-tral sta-bility sta-tionary stabiliz-ing
state-ments stochas-tic strength-ens struc-tural sub-sets sub-space submer-sion
subsec-tions substi-tutes substi-tuting substitut-ing sum-marized sur-prise sur-vive
symmet-ric syn-thesis sys-tems techni-cal tele-scoping telescop-ing termi-nation
the-orem the-orems theo-rem theo-rems thresh-olds toler-ance tomograph-ically
topo-logical tra-jectory trajec-tories trajec-tory trans-forms trans-parently
trans-verse transi-tively tre-fethen un-der un-detected un-polarized un-sharp
unavoid-able uncondi-tional uncondition-ally uni-form uni-versal universal-ity
unpro-jected up-date up-grade verba-tim verifi-cation when-ever win-dow
""".split())

def repair_endings(spans):
    for a, b in zip(spans, spans[1:]):
        if (not a.text.endswith('-') or not a.prose or not b.prose or
                b.baseline - a.baseline < 7 or a.font.startswith('LMMono')):
            continue
        p = re.search(r'[a-zA-Z]+-$',rh.prose(a.text))
        q = re.match(r'[a-zA-Z]+',rh.prose(b.text.lstrip()))
        if p and q and (p[0]+q[0]).lower() in JOINS:
            a.join_next = True


def rejoin(parts):
    # A temporary sentinel survives HTML tags and the generic PDF line
    # joiner. Remove it and the line separator only at recorded joins.
    text = re.sub(r'\uE000((?:</(?:strong|em|a)>)*)(?: +)?', r'\1', generic_join(parts))
    if '-' in text:
        def repair(m):
            return m[0].replace('-','') if m[0].lower() in JOINS and m[0].lower()!='non-linear' else m[0]
        text = re.sub(r'<[^>]*>|[A-Za-z]+-[A-Za-z]+', repair, text)
    return text

generic_join = rh.compact_join
rh.compact_join = rejoin

def labelled_span(span, links):
    x, y, right, bottom = span.box
    for box, _ in links:
        if box.x0 < right and box.y0 < bottom and box.x1 > x and box.y1 > y:
            return linked_span(span, links)
    value = span.text[:-1] + '\uE000' if getattr(span, 'join_next', False) else span.text
    text = rh.esc(rh.prose(value))
    style = rh.style_for(span)
    return f'<{style}>{text}</{style}>' if style else text


reader.all_link_records = link_records
linked_span = rh.linked_span
rh.linked_span = labelled_span




# Column gutters and first text baselines in PDF points. The layouts
# include wrapped headings, grouped rows and repeated-claim appendices.
CUTS = {'faraday': {1:[116,317,402,447],2:[211,234,286,370,443,474],3:[250,344,408,468],4:[183,234,283,340,402,457],5:[220,358,485]},
'observable-completion': {1:[142,224,294,357,436],2:[262,299,334,370],3:[193,228,262,351,385],4:[124,160,240,356,425],5:[109,213,282,356,456],6:[140,213,291,328,415,466],7:[175,244,338,425],8:[111,170,229,299,368,435],9:[185,217,274,308,345,409,445],10:[186,231,275,318,364,415,471],11:[149,258,299,322,380,440,470],12:[185,213,252,315,377,417,457],13:[168,238,303,355,425],14:[170,233,303,379,443],15:[170,233,303,379,443],16:[170,233,303,379,443],17:[168,226,303,375,440],18:[173,235,364],**{n:[145,275,362] for n in range(19,28)}}}

ROWS = {'faraday': {
    1:[147,157,167,178,190,201,213,225],
    2:[397,408,418,428,438],
    3:[145,156,167,179,190,201,212,225,236],
    4:[575,585,595,606],
    5:[237,286,353,409,442,505,552,608,655],
}, 'observable-completion': {
    1:[299,350,401,440,490], 2:[106,120,146,173,199], 3:[365,390,414,438],
    4:[344,358,372,386], 5:[353,368,382,396,410], 6:[479,492,506],
    7:[130,163,201], 8:[208,220,233,246], 9:[233,245,258,271,284,297],
    10:[358,371,384,397],
    11:[360,371,382,403,420,431,442,459,470,487,498,509],
    12:[422,435,448,461,474], 13:[111,144,177,208,238,271,301,341],
    14:[119,159,198,229,259,294,334], 15:[119,159,198,238,283,313],
    16:[119,159,198,238,283,323], 17:[120,153,186,216,245,285,330,360,389],
    18:[96,114,132,159,187,214,232,260,288,325,362,393,440,498,560,630,698],
    19:[261,316,366,405,455,486,536,574,612,662],
    20:[248,286,312,356,406,449,499,549],
    21:[252,298,356,418,464,524], 22:[161,283,378,446,515],
    23:[228,339,483], 24:[273,395], 25:[228,441], 26:[181,421], 27:[205,437]
}}


def table_cells(spans, box, after_header, links):
    from bisect import bisect_right
    edition, n = table_cells.current
    cuts = CUTS[edition][n]
    bases = ROWS[edition][n]
    splits = [after_header] + [a-5.3 for a in bases[1:]]
    grid = [[[] for _ in range(len(cuts)+1)] for _ in range(len(splits)+1)]
    for s in spans:
        row = bisect_right(splits, s.baseline)
        column = bisect_right(cuts, (s.box.x0+s.box.x1)/2)
        grid[row][column].append(s)

    def render(cell):
        # Recover each baseline, then reattach superscripts and subscripts.
        # Tall cells contain multiple ordinary lines with no extra row rule.
        if not cell:
            return ''
        groups = {}
        for s in sorted(cell, key=lambda a: -a.size):
            centre = min(groups, key=lambda y: abs(y-s.baseline),default=s.baseline)
            if abs(centre-s.baseline) > 4.8:
                centre = s.baseline
            groups.setdefault(centre, []).append(s)
        lines = []
        for base in sorted(groups):
            words = sorted(groups[base],key=lambda a: a.box.x0)
            runs = []
            for s in words:
                if not runs or s.prose != runs[-1][0].prose:
                    runs.append([])
                runs[-1].append(s)
            line = ''
            last = None
            for run in runs:
                if last and rh.approximate_gap(last,run[0]):
                    line += ' '
                if run[0].prose:
                    for j,s in enumerate(run):
                        if j and rh.approximate_gap(run[j-1],s):
                            line += ' '
                        line += rh.linked_span(s,[(bounds,href) for bounds,href,_ in links])
                else:
                    line += rh.esc(rh.inline_parse(run,base))
                last = run[-1]
            lines.append(line)
        return rh.compact_join(lines)
    rendered = [[render(cell) for cell in row] for row in grid]
    return rendered[0], rendered[1:]


def regions(edition,page,numbered):
    if edition=='observable-completion' and page.number==97:
        # Table 11 uses horizontal rules to separate groups. It is one
        # table with twelve data rows, not two captioned tables.
        return [('table',11,fitz.Rect(76,321.8,519,515.7),349.4)]
    return original_regions(edition,page,numbered)


def render_region(region, spans, vector, anchor, links, page):
    if region[0]=='table':
        edition = vector.asset_path.split('/')[-1]
        table_cells.current = (edition,region[1])
    return original_render(region,spans,vector,anchor,links,page)


def rows_with_headings(spans, page_number, overlay, boundaries, opening_pages):
    groups = original_rows(spans,page_number,overlay,boundaries,opening_pages)
    finished = []
    for kind, group in groups:
        line = group[0].text.strip()
        if kind=='heading' and finished and finished[-1][0]=='heading' and (
                line not in {'Abstract','Contents','References'} and
                not re.match(r'^(?:\d|[A-Z]\.\d)', line) and
                group[0].y - finished[-1][1][-1].y < (29 if page_number==1 else 21)):
            finished[-1][1].extend(group)
        elif kind=='prose' and finished and finished[-1][0]=='prose' and (
                finished[-1][1][-1].text.endswith('-') and
                line[:1].islower() and group[0].y - finished[-1][1][-1].y < 21):
            finished[-1][1].extend(group)
        else:
            finished.append((kind,group))
    return finished

original_rows = reader.extract_rows
reader.extract_rows = rows_with_headings
original_regions = reader.page_regions
reader.page_regions = regions
original_render = reader.render_regions
reader.render_regions = render_region
reader.table_cells = table_cells

def convert(edition):
    meta = DEPOSITS[edition]
    source = ROOT/'public'/meta['pdf'].lstrip('/')
    if hashlib.sha256(source.read_bytes()).hexdigest() != meta['sha256']:
        raise ValueError('PDF changed. Recheck the deposit and chapter boundaries.')
    content = CONTENT/edition
    assets = f'publications/research-editions/{edition}'
    docs = ROOT/'research-audit'/edition
    content.mkdir(parents=True, exist_ok=True)
    public = ROOT/'public'/assets
    public.mkdir(parents=True, exist_ok=True)
    config = dict(route='/research/'+edition, asset='research-editions/'+edition,
                  openingPages=2 if edition == 'faraday' else 4, sha256=meta['sha256'])
    with fitz.open(source) as pdf:
        chapters = outline(pdf, edition)
        if len(pdf) != meta['pages']:
            raise ValueError('Page count changed')
        with TemporaryDirectory() as work:
            # The existing PDF reader writes a duplicate PDF and Markdown.
            # Stage these privately. Only the approved original PDF is public.
            stage = Path(work)
            PublicationVector.alignment_reports=[]
            reader.convert(edition, pdf, source, chapters, config, content, docs, stage)
            alignment.save_report(edition,PublicationVector.alignment_reports)
            raw = (stage/'complete.md').read_text('utf-8')
            (public/'notation').mkdir(exist_ok=True)
            for path in (stage/'notation').glob('*.svg'):
                (public/'notation'/path.name).write_bytes(path.read_bytes())
    coverage_path=docs/'coverage.json'
    coverage_path.write_text(restore_ids(coverage_path.read_text('utf-8'),edition),'utf-8')
    audit = json.loads(coverage_path.read_text('utf-8'))
    for page in audit['pages']:
        omit = page['administrativeOmissions']
        if sum(x['reason'] == 'printed pagination' for x in omit) != 1:
            raise ValueError((edition,page['page'],omit))
    pages = defaultdict(list)
    for page in audit['pages']:
        for sl in page['chapters']:
            pages[sl].append(page['page'])
    # Split only on the editorial chapter names. Source headings can repeat.
    for i,chapter in enumerate(chapters):
        slug = chapter['slug']
        block = '## ' + chapter['title'] + '\n\n'
        if i == 0:
            raw = raw.split(block,1)[1]
        if i+1 == len(chapters):
            md = raw
        else:
            md,raw = raw.split('\n\n## '+chapters[i+1]['title']+'\n\n',1)
        if not md.strip() or not pages[slug]:
            raise ValueError('Empty chapter: '+slug)
        chapter['firstPage'], chapter['lastPage'] = min(pages[slug]), max(pages[slug])
        del chapter['startY']
        lead = chapter.pop('lead')
        path = content/(slug+'.html')
        body = restore_ids(path.read_text('utf-8'),edition,html_aliases=True)
        body = re.sub(r'<button [^>]*data-rh-copy=[^>]*>Copy notation</button>', '', body)
        body = body.replace('Selectable PDF notation • transcription unchecked', 'Selectable notation (positional transcription)')
        body = body.replace('Selectable table transcription', 'Selectable table text (extracted by position)')
        if lead:
            body = '<p class="rh-intro">'+html.escape(lead)+'</p>\n'+body
        body = windows.source_windows(body, edition, slug)
        path.write_text(body,encoding='utf-8')
        (content/(slug+'.md')).write_text(md.strip()+'\n',encoding='utf-8')
    (content/'chapters.json').write_text(json.dumps(chapters,indent=2,ensure_ascii=False)+'\n', encoding='utf-8')
    if edition in ('faraday','observable-completion'):
        import runpy
        runpy.run_path(str(ROOT/'scripts/position_readings.py'))['apply_readings'](edition)
        audit=json.loads(coverage_path.read_text('utf8'))
    print(edition,len(chapters),audit['counts'],audit['unidentifiedGlyphs'],flush=True)

LEADS = {
    'faraday': {
        'abstract': ('The correspondence at a glance', 'The comparison uses the rotation of a polarization detector as its observable. Three operations have to be kept in order, from the derivative at fixed cutoff to the final narrow-packet limit.'),
        '1': ('Which prediction survives quantization?', 'Begin with the two propagating polarizations of the reduced vacuum system. The question is whether two independent quantizations agree on their measured first-order rotation.'),
        '2': ('How the two polarizations interact', 'Curvature of the hyperbolic fibre couples the two polarizations. The reduction identifies the resonant term and checks that its coefficient survives a change of field variables.'),
        '3': ('The physical detector in Scheme C', 'A Stokes operator defined on a clock slice must act consistently on BRST classes. The correction to the slice detector removes the descent defect that a bare insertion would leave.'),
        '4': ('Matching the clocks', 'Equal coordinate intervals need not correspond to the same change in areal radius. Matching the velocities fixes the comparison and leaves the five zero-mode orderings visible in the calculation.'),
        '5': ('From plane waves to packets', 'Normalizable preparations let us keep both the detector and the normalization in the calculation. The packet-selective detector uses the spatial projection associated with the Klein–Gordon pairing.'),
        '6': ('A cutoff-independent first variation', 'Differentiate before removing the cutoff. The derivative stabilises from oscillator level two onwards. On the matched clock locus its narrow-packet limit recovers the reduced Einstein coefficient.'),
        '7': ('Where the scalar phase survives', 'A trace distinguishes certain strict ordered products even when their projective actions agree. This identifies exactly which comparison the Faraday rotation can settle.'),
        '8': ('Localisation and numerical checks', 'A packet that begins inside a local coordinate chart can spread outside it. The localisation estimates delimit that chart, while independent integrations test the specified 28-mode truncation.'),
        '9': ('What remains beyond first order', 'The phase-independent observable agrees at first order. Extending that statement to finite coupling requires separate control of the remainder as the cutoff grows.'),
        'A': ('Physical states and the packet domain', 'The regulated calculation depends on a positive physical pairing and closure through the relevant curvature order. The final domain argument extends the smooth-core calculation to the compactly supported packet family.'),
        'B': ('Reproducing the checks', 'Nine verification suites follow the comparison from the shared physical data through the trace obstruction. The individual checks have different mathematical scopes.'),
        'references': ('References', ''),
    },
    'observable-completion': {
        'abstract': ('Five questions about observable dynamics', 'The records of a fixed experiment restrict which hidden states can account for what we see. One question is whether future statistics close on the retained description. A second is whether every apparently consistent record really comes from a physical state.'),
        '1': ('When the first reading is identical', 'A detector can report the right probabilities and still leave behind a different state. Repeating the experiment makes that distinction visible as a change in the noise level a positivity test can tolerate.'),
        '2': ('Which distinctions can the record see?', 'Collect the linear functionals generated by every permitted record. Their common null space identifies precisely the distinctions invisible to that family of tests. The quotient settles linear closure before any extra constraints on physical states are imposed.'),
        '3': ('Closing the projected dynamics', 'A strongly continuous semigroup can descend to an observable quotient even when a proposed reduction of its generator fails. Following the domains through each step exposes the difference.'),
        '4': ('Controlling leakage beyond commuting carriers', 'A degenerate eigenvalue leaves an entire subspace unresolved. The leakage estimates track which conclusions survive repeated eigenvalues, non-normal dynamics and infinite-dimensional limits.'),
        '5': ('Four states separate the stochastic tests', 'Compare a partition of points, a linear quotient of distributions and the positive states consistent with every record. Four source states suffice to display the full separation.'),
        '6': ('When every test accepts an impossible state', 'An apparently valid state passes every available test. Whether those tests suffice is a question about the cone generated by their effects. Products expose the role of separability.'),
        '7': ('Building a detector for nonpositive candidates', 'The rank-one closure condition turns an abstract cone question into a design problem. The explicit instruments show how far a restricted control group can reach, and how a finite time horizon limits the test.'),
        '8': ('How much noise can a fixed instrument tolerate?', 'Readout blur and accumulated control noise act at different points in a record. Keep the update rule, event weight and witness class explicit when comparing their thresholds.'),
        '8.1': ('Blur across arbitrary records', 'Changing an outcome label and changing the post-measurement state have different effects on a long record. The first comparison holds control quality fixed and varies the readout.'),
        '8.2': ('A threshold for a specified witness', 'Start with one candidate state. The half-SWAP witness turns the loss of a detectable negative pairing into an explicit threshold problem.'),
        '8.3': ('Uniform control over all candidates', 'The least favourable direction now matters. A uniform certificate must reach every witness with the prescribed negative eigenvalue gap.'),
        '8.4': ('The advantage of coherent back-action', 'Compare two updates with the same effects and the same noisy controls. A coherent update retains a route to certification that classical confusion loses as the record grows.'),
        '8.5': ('The crossover under partial dephasing', 'Even a small fixed amount of dephasing can change the asymptotic law. Letting dephasing fall with the target gap reveals the crossover between regimes.'),
        '8.6': ('The cost of a rare word', 'A negative pairing may occur only in a very improbable sequence. Imposing the same lower bound on word weight makes the instrument comparison meaningful.'),
        '8.7': ('Pooling outcomes under a common budget', 'Pooling lets several words contribute to a single certificate. A universal ceiling limits the aggregate weight available in the least favourable direction.'),
        '8.8': ('The sharp passive qubit bound', 'For a qubit, the acceptance region admits a half-space recursion. A lower comparison function tracks how much useful weight remains after each noisy step.'),
        '8.9': ('The qutrit bound on projective space', 'Passing from two levels to three brings in the geometry of complex projective space. Directional estimates enter the proof through Killing fields and matrix-valued comparison functions.'),
        '8.10': ('Linear noise in every fixed finite dimension', 'The higher-dimensional construction uses a finite gate alphabet and cancellation of a transverse contribution. For each fixed dimension, the passive instrument reaches the optimal weight exponent while tolerating noise linear in the target gap.'),
        '8.11': ('Beyond depolarizing errors', 'Control errors can depend on the gate and on the time step. The robust theorem assumes memoryless errors and allows the event selection to use the calibrated channel family.'),
        '9': ('Earlier results and corrections', 'The distinctions between closure, realisability and positivity matter when reading earlier claims. This comparison identifies the affected statements and the corrections each requires.'),
        '10': ('Open problems and the limits of the comparison', 'The sharp passive bounds still leave choices about how an event is selected and what the device knows. The remaining questions specify where a stronger statement would need additional mathematics.'),
        'A': ('Computational certificates', 'Fourteen verification suites cover the constructions, counterexamples and numerical certificates. The tables identify the claims tested by each calculation.'),
        'references': ('References', ''),
    }
}

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('edition', choices=SLUGS, nargs='?')
    args = parser.parse_args()
    for slug in ([args.edition] if args.edition else SLUGS):
        convert(slug)
