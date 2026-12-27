/**
 * The mathematics of the Atlas exhibits, checked against answers worked out
 * here in a different way (plain enumeration written afresh, or closed forms).
 */
import test from "node:test";
import assert from "node:assert/strict";
import * as turn from "../../src/atlas/exhibits/turn.ts";
import * as cell from "../../src/atlas/exhibits/cell.ts";
import * as law from "../../src/atlas/exhibits/law.ts";
import * as source from "../../src/atlas/exhibits/source.ts";
import * as routes from "../../src/atlas/exhibits/routes.ts";

const near = (a, b, tolerance = 1e-9) => assert.ok(Math.abs(a - b) <= tolerance, `${a} is not ${b}`);
const T = (change) => ({ ...turn.INITIAL_TURN, ...change });

/** An independent count: walk the dial one click at a time. */
function walk(clicks) {
  let stop = 0, wheel = 0, flag = 0;
  for (let i = 0; i < clicks; i++) {
    stop = stop === 15 ? 0 : stop + 1;
    wheel = wheel === 7 ? 0 : wheel + 1;
    if (stop === 0) flag += 1;
  }
  return { stop, wheel, flag };
}

test("the four cards read forwards as the published table says", () => {
  const table = { 12: [12, 4, 0], 13: [13, 5, 0], 28: [12, 4, 1], 29: [13, 5, 1] };
  for (const run of turn.RUNS) {
    const seen = walk(run);
    assert.deepEqual([seen.stop, seen.wheel, seen.flag], table[run]);
    assert.deepEqual(turn.tickAt(run), { clicks: run, stop: seen.stop, flag: seen.flag, wheel: seen.wheel });
  }
});

test("every inverse answer agrees with a separate enumeration", () => {
  const all = [12, 13, 28, 29];
  let checked = 0;
  for (const stop of [12, 13]) for (const link of ["held", "fresh"]) for (const ask of ["length", "odd"]) {
    for (const [head, values] of [["off", [null]], ["wheel", [4, 5]], ["flag", [0, 1]]]) for (const value of values) {
      const expected = [];
      for (const a of all) {
        if (walk(a).stop !== stop) continue;
        if (head === "off") { expected.push(String(a)); continue; }
        for (const b of all) if ((link === "fresh" || a === b) && walk(b)[head] === value) expected.push(`${a},${b}`);
      }
      const got = turn.infer({ stop, head, value, link, ask });
      assert.deepEqual(got.histories.map(String).sort(), expected.sort());
      const firsts = [...new Set(expected.map((item) => Number(item.split(",")[0])))];
      assert.deepEqual([...got.firsts].sort(), firsts.sort());
      const answers = new Set(firsts.map((run) => (ask === "odd" ? run % 2 : run)));
      assert.equal(got.answers.length, answers.size);
      assert.equal(got.settled, answers.size === 1);
      assert.equal(got.compatible, expected.length > 0);
      checked++;
    }
  }
  assert.equal(checked, 40);
});

test("the named cases of the brief", () => {
  assert.deepEqual(turn.infer(T({})).firsts, [13, 29]);
  assert.deepEqual(turn.infer(T({ ask: "odd" })).answers, [true]);
  assert.deepEqual(turn.infer(T({ stop: 12 })).firsts, [12, 28]);
  assert.deepEqual(turn.infer(T({ stop: 12, ask: "odd" })).answers, [false]);
  assert.deepEqual(turn.infer(T({ head: "wheel", value: 5 })).firsts, [13, 29]);
  assert.deepEqual(turn.infer(T({ head: "flag", value: 1 })).firsts, [29]);
  assert.deepEqual(turn.infer(T({ head: "flag", value: 0 })).firsts, [13]);
  assert.deepEqual(turn.infer(T({ stop: 12, head: "flag", value: 1 })).firsts, [28]);
  assert.deepEqual(turn.infer(T({ stop: 12, head: "flag", value: 0 })).firsts, [12]);
  assert.equal(turn.infer(T({ head: "wheel", value: 4 })).compatible, false);
  const open = turn.infer(T({ head: "flag", value: 1, link: "fresh" }));
  assert.deepEqual(open.histories.map(String), ["13,28", "13,29", "29,28", "29,29"]);
  assert.deepEqual(open.firsts, [13, 29]);
  assert.deepEqual(turn.infer(T({ head: "flag", value: 1, link: "held" })).histories.map(String), ["29,29"]);
});

test("totals hide the protocol; repeating the stop can reveal it", () => {
  for (const cellShare of turn.pairShares("held")) assert.deepEqual([cellShare.count, cellShare.total], [1, 4]);
  for (const cellShare of turn.pairShares("fresh")) assert.deepEqual([cellShare.count, cellShare.total], [4, 16]);
  assert.deepEqual(turn.repeatDisagreement("held"), { count: 0, total: 4 });
  assert.deepEqual(turn.repeatDisagreement("fresh"), { count: 8, total: 16 });
});

test("links carry readings only, and bad links fall back to a safe example", () => {
  const read = (query) => turn.readTurn(new URLSearchParams(query));
  for (const state of [T({}), T({ stop: 12, head: "wheel", value: 4, ask: "odd" }), T({ head: "flag", value: 1, link: "fresh" }), T({ head: "wheel", value: 4 })]) {
    const query = new URLSearchParams(Object.entries(turn.writeTurn(state)).filter(([, value]) => value !== null));
    assert.deepEqual(read(query), { state, valid: true });
    assert.ok(![...query.keys()].some((key) => !turn.TURN_KEYS.includes(key)));
  }
  for (const query of ["stop=14", "head=flag", "head=flag&value=5", "head=wheel&value=1", "head=lamp", "link=maybe", "ask=why", "head=flag&value=1.0"]) {
    assert.deepEqual(read(query), { state: turn.INITIAL_TURN, valid: false }, query);
  }
});

test("the field cell: lengths, turns and what a kept length can tell", () => {
  near(cell.lengthAt(1, 1), 0.36787944117); near(cell.lengthAt(2, 1), 0.13533528323); near(cell.lengthAt(0, 3), 1);
  near(cell.phaseAt(1, 1, "standard"), -1); near(cell.phaseAt(1, 1, "half"), -0.5); near(cell.phaseAt(2, 1, "standard"), -2);
  for (const mode of [0, 1, 2]) for (const rule of ["standard", "half"]) {
    const start = cell.readCell({ mode, t: 0, rule });
    near(start.length, 1); near(start.x, 1); near(start.y, 0);
    // Step the two generators with many small exact-order steps and compare.
    const n = 20000, dt = 1 / n, h = Math.min(mode, 2) * (rule === "half" ? 0.5 : 1);
    let length = 1, x = 1, y = 0;
    for (let i = 0; i < n; i++) {
      const mid = length - 0.5 * dt * mode * length; length -= dt * mode * mid;
      const mx = x + 0.5 * dt * h * y, my = y - 0.5 * dt * h * x; x += dt * h * my; y -= dt * h * mx;
    }
    const end = cell.readCell({ mode, t: 1, rule });
    near(end.length, length, 1e-6); near(end.x, x, 1e-6); near(end.y, y, 1e-6);
  }
  const base = cell.INITIAL_CELL;
  assert.deepEqual(cell.rulesThatFit({ ...base, keep: "length" }), ["standard", "half"]);
  assert.deepEqual(cell.rulesThatFit({ ...base, keep: "both" }), ["standard"]);
  assert.deepEqual(cell.rulesThatFit({ ...base, keep: "both", mode: 0 }), ["standard", "half"]);
  assert.deepEqual(cell.rulesThatFit({ ...base, keep: "both", t: 0 }), ["standard", "half"]);
  assert.deepEqual(cell.strip("aligned").map((row) => row.fits), [true, true]);
  assert.deepEqual(cell.strip("crossed").map((row) => row.fits), [false, false]);
});

test("the law closure is closed, contains the start, and is the smallest such collection", () => {
  const ids = law.MOVES.map((move) => move.id);
  for (let mask = 0; mask < 8; mask++) {
    const moves = ids.filter((_, index) => mask & (1 << index));
    for (const given of [[0], [1], [3, 8], [5]]) {
      const least = law.rounds(given, moves).at(-1);
      const closed = (set) => [...set].every((stop) => law.MOVES.every((move) => !moves.includes(move.id) || set.has(move.apply(stop))));
      assert.ok(closed(new Set(least)));
      // Smallest: every one of the 65536 collections that is closed and holds the start holds these stops too.
      let smallest = 0xffff;
      for (let bits = 0; bits < 65536; bits++) {
        if (!given.every((stop) => bits & (1 << stop))) continue;
        let ok = true;
        for (const move of law.MOVES) {
          if (!moves.includes(move.id)) continue;
          for (let stop = 0; ok && stop < 16; stop++) if (bits & (1 << stop) && !(bits & (1 << move.apply(stop)))) ok = false;
        }
        if (ok) smallest &= bits;
      }
      assert.deepEqual(least, Array.from({ length: 16 }, (_, stop) => stop).filter((stop) => smallest & (1 << stop)));
    }
  }
  const stow = law.readLaw({ given: [0], moves: ["on4"], round: 9, extra: 1 });
  assert.deepEqual(stow.least, [0, 4, 8, 12]);
  assert.deepEqual(stow.withExtra, [0, 1, 4, 5, 8, 9, 12, 13]);
  assert.equal(stow.closed, true);
});

test("the Everything Equation example", () => {
  const [steady, wordy, short] = law.EQUATION_EXAMPLES.map((item) => law.workEquation(item.written));
  assert.equal(steady.fixed, true);
  assert.deepEqual(wordy.collapsed, [0, 4, 8, 12]); assert.equal(wordy.fixed, true);
  assert.deepEqual(short.collapsed, [0, 4, 13]); assert.deepEqual(short.kept, [0, 4]); assert.deepEqual(short.completed, [0, 4, 8, 12]); assert.equal(short.fixed, false);
  assert.equal(law.workEquation(short.completed).fixed, true);
});

test("distinctions double the cases and join neighbours", () => {
  assert.deepEqual([0, 1, 2, 3].map((n) => source.cases(n).length), [1, 2, 4, 8]);
  assert.deepEqual([0, 1, 2, 3].map((n) => source.relations(n).length), [0, 1, 4, 12]);
  for (const { from, to } of source.relations(3)) assert.equal(source.separation(from, to), 1);
});

test("exactly one route is open for every case", () => {
  const seen = {};
  for (const spectral of [true, false]) for (const response of [true, false]) for (const named of [true, false]) {
    const route = routes.routeOf({ spectral, response, named });
    seen[route] = (seen[route] ?? 0) + 1;
    if (route === "full") assert.ok(spectral);
    if (route === "null") assert.ok(!spectral && !response && !named);
  }
  assert.deepEqual(seen, { full: 4, effective: 2, residue: 1, null: 1 });
});

test("other exhibit links round-trip", () => {
  const pairs = [
    [cell.readCellState, cell.writeCellState, { mode: 2, t: 2.25, rule: "half", keep: "length", tags: "crossed" }, "lambda=9"],
    [law.readLawState, law.writeLawState, { given: [0, 3], moves: ["on6", "over"], round: 2, extra: 5 }, "moves=fly"],
    [routes.readRoutesState, routes.writeRoutesState, { spectral: false, response: false, named: true, look: "residue" }, "case=2"],
    [source.readSourceState, source.writeSourceState, { level: "whole", distinctions: 2, at: 0, part: null }, "cuts=9"],
  ];
  for (const [read, write, state, bad] of pairs) {
    const query = new URLSearchParams(Object.entries(write(state)).filter(([, value]) => value !== null));
    assert.deepEqual(read(query), { state, valid: true });
    assert.equal(read(new URLSearchParams(bad)).valid, false);
  }
});
