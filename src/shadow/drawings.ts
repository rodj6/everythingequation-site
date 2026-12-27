/**
 * MORE SHADOWS: one for each work that has a front door of its own.
 *
 * Every drawing here is again a single line drawn without lifting the pen, so
 * each is one more direction from which the same thread can be seen. Each is
 * taken from what the work is about; most are computed (orbits, tilings,
 * surfaces, sums), none of them stands for a result. Where a line has to go
 * back over itself it does so exactly, and the shadow of two threads on top
 * of one another is the shadow of one.
 *
 * A drawing returns points across the plate (x, y in the unit disc) and the
 * height above it (z, about 0.03 to 0.35). threads.ts spaces them evenly.
 */
export type V = [number, number, number];
const { sin, cos, abs, sqrt, exp, PI, min, max, hypot, atan2, floor, sign } = Math;
const TAU = PI * 2;

/* ---------- Tools ---------- */
const run = (n: number, f: (t: number, i: number) => V): V[] => Array.from({ length: n + 1 }, (_, i) => f(i / n, i));
const line = (n: number, f: (t: number) => V) => run(n, f);
/** Lines drawn one after another, there and back, like ploughing a field. */
const plough = (lines: V[][]): V[] => lines.flatMap((l, i) => (i % 2 ? [...l].reverse() : l));
/** Turn a solid and look at it. */
function look(points: V[], yaw: number, pitch: number, persp = 0, roll = 0): V[] {
  const cy = cos(yaw), sy = sin(yaw), cp = cos(pitch), sp = sin(pitch), cr = cos(roll), sr = sin(roll);
  return points.map(([x, y, z]) => {
    const X = cy * x + sy * z, Z0 = -sy * x + cy * z, Y = cp * y - sp * Z0, Z = sp * y + cp * Z0, k = 1 / (1 - persp * Z);
    return [(cr * X - sr * Y) * k, (sr * X + cr * Y) * k, Z];
  });
}
/** Centre a drawing, bring it to the edge of the plate, and set how high it floats. */
function fit(points: V[], radius = 0.86, low = 0.05, high = 0.28, at: [number, number] = [0, 0]): V[] {
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9;
  for (const [x, y, z] of points) { x0 = min(x0, x); x1 = max(x1, x); y0 = min(y0, y); y1 = max(y1, y); z0 = min(z0, z); z1 = max(z1, z); }
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; let r = 1e-9;
  for (const [x, y] of points) r = max(r, hypot(x - cx, y - cy));
  const k = radius / r, h = (high - low) / (z1 - z0 || 1);
  return points.map(([x, y, z]) => [(x - cx) * k + at[0], (y - cy) * k + at[1], low + (z - z0) * h]);
}
/** One walk that covers every edge of a connected figure. `along` draws an edge that is not straight. */
function walk(at: V[], edges: Array<[number, number]>, along?: (a: V, b: V) => V[]): V[] {
  const near: Array<Array<[number, number]>> = at.map(() => []);
  edges.forEach(([a, b], e) => { near[a].push([b, e]); near[b].push([a, e]); });
  const used = new Uint8Array(edges.length), seen = new Uint8Array(at.length), out: V[] = [], next = new Uint32Array(at.length);
  const go = (a: number, b: number) => { if (along) out.push(...along(at[a], at[b])); else out.push(at[b]); };
  const start = edges[0][0], stack = [start]; seen[start] = 1; out.push(at[start]);
  while (stack.length) {
    const v = stack[stack.length - 1];
    if (next[v] >= near[v].length) { stack.pop(); if (stack.length) go(v, stack[stack.length - 1]); continue; }
    const [w, e] = near[v][next[v]++]; if (used[e]) continue; used[e] = 1; go(v, w);
    if (seen[w]) go(w, v); else { seen[w] = 1; stack.push(w); }
  }
  return out;
}
/** Circles that touch one another, drawn in one line that passes through every point of contact. */
interface Bead { x: number; y: number; r: number; kids: Bead[] }
function beads(b: Bead, enter = 0, z = 0.05): V[] {
  const stops = b.kids.map((k) => ({ k, a: ((atan2(k.y - b.y, k.x - b.x) + (k.r > b.r ? PI : 0) - enter) % TAU + TAU) % TAU })).sort((p, q) => p.a - q.a), out: V[] = [];
  const n = max(14, floor(b.r * 190)); let s = 0;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * TAU;
    while (s < stops.length && stops[s].a <= a) { const { k, a: at } = stops[s++], t = enter + at; out.push([b.x + b.r * cos(t), b.y + b.r * sin(t), z]); const inside = hypot(k.x - b.x, k.y - b.y) < b.r; out.push(...beads(k, inside ? t : t + PI, min(0.3, z + 0.045))); }
    out.push([b.x + b.r * cos(enter + a), b.y + b.r * sin(enter + a), z]);
  }
  return out;
}
/** A rope around a curve in space: the thread winds along it. */
function tube(c: (t: number) => V, radius: (t: number) => number, turns: number, steps = 6000): V[] {
  return run(steps, (t) => {
    const e = 1e-3, a = c(t), b = c(t + e), o = c(t - e), d = [b[0] - o[0], b[1] - o[1], b[2] - o[2]], l = hypot(d[0], d[1], d[2]) || 1; const T = d.map((x) => x / l);
    const up = abs(T[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]; let N = [T[1] * up[2] - T[2] * up[1], T[2] * up[0] - T[0] * up[2], T[0] * up[1] - T[1] * up[0]]; const m = hypot(N[0], N[1], N[2]); N = N.map((x) => x / m);
    const B = [T[1] * N[2] - T[2] * N[1], T[2] * N[0] - T[0] * N[2], T[0] * N[1] - T[1] * N[0]], u = t * turns * TAU, r = radius(t);
    return [0, 1, 2].map((k) => a[k] + r * (cos(u) * N[k] + sin(u) * B[k])) as V;
  });
}
const chance = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
/** A point that turns about a vertical axis: vases, bells, wells. */
const spun = (profile: (t: number) => [number, number], turns: number, steps = 6000) => run(steps, (t) => { const [r, y] = profile(t), a = t * turns * TAU; return [r * cos(a), y, r * sin(a)]; });
const inDisc = (x: number, y: number, r = 0.86) => x * x + y * y <= r * r;

/* ---------- The hyperbolic plane, for tilings that thin out toward a rim ---------- */
type C = [number, number];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const div = (a: C, b: C): C => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
/** Carry `a` to the centre (or bring the centre back to it). */
const move = (z: C, a: C): C => div([z[0] - a[0], z[1] - a[1]], [1 - (a[0] * z[0] + a[1] * z[1]), -(a[0] * z[1] - a[1] * z[0])]);
const geodesic = (a: V, b: V, n = 7): V[] => { const A: C = [a[0], a[1]], m = move([b[0], b[1]], A); return Array.from({ length: n }, (_, i) => { const l = hypot(m[0], m[1]), t = Math.tanh(Math.atanh(min(l, 0.99999)) * ((i + 1) / n)) / (l || 1), p = move([m[0] * t, m[1] * t], [-A[0], -A[1]]); return [p[0], p[1], a[2] + (b[2] - a[2]) * ((i + 1) / n)]; }); };
function tiling(p: number, q: number, far: number): V[] {
  const r = sqrt((cos(PI / p + PI / q)) / cos(PI / p - PI / q)), cell: C[] = Array.from({ length: p }, (_, i) => [r * cos((i / p) * TAU + PI / 2), r * sin((i / p) * TAU + PI / 2)]);
  const at: V[] = [], index = new Map<string, number>(), edges: Array<[number, number]> = [], had = new Set<string>(), done = new Set<string>();
  const put = (z: C) => { const k = `${Math.round(z[0] * 400)},${Math.round(z[1] * 400)}`; let i = index.get(k); if (i === undefined) { i = at.length; index.set(k, i); at.push([z[0], z[1], 0.05 + 0.2 * (1 - hypot(z[0], z[1]))]); } return i; };
  const queue: C[][] = [cell];
  while (queue.length) {
    const c = queue.shift()!, m: C = [c.reduce((s, z) => s + z[0], 0) / p, c.reduce((s, z) => s + z[1], 0) / p], k = `${Math.round(m[0] * 200)},${Math.round(m[1] * 200)}`;
    if (done.has(k)) continue; done.add(k);
    c.forEach((z, i) => { const a = put(z), b = put(c[(i + 1) % p]), e = a < b ? `${a}-${b}` : `${b}-${a}`; if (a !== b && !had.has(e)) { had.add(e); edges.push([a, b]); } });
    if (hypot(m[0], m[1]) > far) continue;
    c.forEach((A, i) => { const B = move(c[(i + 1) % p], A), l = hypot(B[0], B[1]), u: C = [B[0] / l, B[1] / l]; queue.push(c.map((z) => { const w = div(move(z, A), u); return move(mul([w[0], -w[1]], u), [-A[0], -A[1]]); }).reverse()); });
  }
  return walk(at, edges, (a, b) => geodesic(a, b, 4));
}

/** A closed line grown until it filled a brain's outline (every part of it kept its distance from every other): two letters a coordinate. */
const FOLDS =
  "4Fad4ba84obg4rcH4oct4sdU4td64zeg41fG44fs44gS4vg24hhc4Hh43gh325ht2Uhx1xh_1RiX0-i91Njh1xj02Xjn2_jd3gjw3gkZ3Rk-3Hlh25mE2tmo2gnL2Ino10oI1dol1GpC0spc0Vp_zxqFzPpqy-pFzJoizioEz7no0TnL0smw1CmQ1Hlo0vlK0Nk1zykczbj-zHjczEi2zWiTzth00GhX0gg609gg1egM2EgD2pf13BfV3Eet3CeH3Edg2-c32gcb13ce1Tcy03dM0ldv0aeV0Ke4zwfVzVfxy7gOyigtyJhLxvhoxPh9woiEwBiGvbiKu1iRuPibtuiutXjOtJjztHkYtQk-telitvmEuDmmuDnNtvnvtRoHsyodsSoxrupArJpGqjpJp9pMpbpdo_p3okqSoIqsnsrGnPrfmwr1mPsHlssUlHsfkisukOtPkWt3k0uSlauSl-uDmgt0nDtmnltWoDtAofsmo7sMpXrzpzraqSrDq1q2raqwsAqrskqhtGqQtmp8uFpmumpSvFo8vaodvon4v3nXwPm5wlmWwclwv6ldvSlTu6kzu6kJvZjywCjswnjwxMj7xokVx-k0yUlSyqlzyqmZyUm6x8nXxnn1xToWxHo6xMpexip_x6qdyTq4yurXyyr7yVsYyDs3xotRxPtowwt9wRuRv1uovWu6u4vPuXvet4vwtUvwsuvusMv8r7wbsBxDr8xkrjyHq3yPqdx-qTxVqQwxqJwNqOvrqkvMq-uzraucr6uLseuDtCt_tmt5uHtpumtWvGtCvlswwFsdwisDwrrgwWq6v0qmvPqyuwrLuUrht0r1tTsGsvsSsLsYrlsdrCsqqjs-qGtWprtwpRuLo3unoZu8n1vHnRvTmvvhmMvvlpv7lFwFkfwIj-v2jivcjKu_i2ugimt9ijtYinsyiusNi-rrjerWkBrIklq8lJqvlrqgmLqMmpp0nGpanhpAn7okoSoFobnfoXm5oPmToNlrojlMpMk9pvlMqAlxqBmXqFm_qencrInertnMsCmsr6mFrrlhrdk_rQkarPj1rdjRrwiwsAiMr2horUhNquhHqShiqEiHp3ippijIo_jXoajfn4jtnYkAm8kXmikzmYlVmel7mnmfmqnEmgnnmJoFluoelQo0kwpGkOpVjrphjJptimp5iFqHhnqahNq2hCrYhDr8hAshg6tFgytpgzuMhDuthWvMhnvrh7wJiTwkiuw8jHxUjfxxj7yHkfyElCx3ljxtmGxjmpxYnIxKnow4oPwsorw6o5xio5yLojyhn-ytndy7m5zAmXzMl1zWlUzkkwztkQz3jt0BjI0Qitz5igzRiQyzh2yYhayAg9xpgmxPgUwugDwOfyvufdvOfCu3eeuwd3urdTuXdMt0dgtPeDtFettLfOtCffscfZrze9rfeUrddwrgdLrhcmrpcOsEb-smbztJbottbcuNbKuvbCvXbbvvcDv0cmv2dJv_duwMeNweelw5e2xafDx9fRyffry3gLzKgpzchDz4hR0gg_09gU1Mfv04fS0gew0WeM0cdq0odG0mch0mb90nbZ0pa20vaS0vZv0vZM0oYp0fYH0XXk0OXD0AWgz2V9ztVZzoU4zfUTzVT8y6T8yTT-xvT5xLT_wnUcwPVGwLVhweVpxGVtxsWGyEWpySXNycXxykYVysY6ywZdyzaAy5aky9bIzAbtzCcQzHc5zIdey4dkyWdOxyctxgcIxcbkxZbAxTaexIZ8w9ZYw-Y0xDYRxFXqw_XLwpXEwDXdvnYEvaYnvXZLvOZguxZruNZ3traDtJaPsmacsEarrja5rAa4qcasp5afpXaOo1ZuolZJofYloZYBoRXeoIW7n_WWn3Vzn2VRn-UooCUKnyUDnIUSmnUymSVWmHV5mDWcmLW_mWXimfYGmoYpmvZNm1Zxm7aUm8a3mzbfmwb6nEb_nsb8oQcBoycMpWchp1dFp7dqp5eOp5e0p9fZp-f6pxgUpVgto6hLomhuoaiRoPi0oEjYn4j6nrkcnbk4nAk_mZksl1kFlyjemAi_mQicmdh4mohVmxgym7gPnGfvnWfXnye_oOeboZdyoRdjnzdonKdnmodXmIdClocqlMcIlEbjlGbAlJaclNZ4lOZVlLYxlGYNlAXqk4XIksWnkbWGkNVkkRVCkeUhkrUAk5TglKTDlfSul6ShmdSbm_SjnhSooISTohRroqRLohQwoHQKn-PtoPPgo1PYpXPEp1O4qYPGq8PnrUQJrLQmqvRAqYRiqPSHqJSrqATNpyTvpmUTplU4pmVepjWCpiWnpmXMpvXvp5YTp_Y4qNZIquY-rUYwr2YlsZYas-YJtgXtt3XKuIWnuYWFumVhuoU7umUWuoTyuyTQvCS0vaSfv5SOwcSLxASXxiScyNSLyxRmyxREyZQvx6QVxpPsxcPXw9PkwfQIwIQlv2Q7vZRNu4RfuZR3t9SVtoS1tYTXtMT7tDUfs9VDs8Vns6WLs1WuskXEsEXDreWhrKV5rIVWrNUyrQUNrTTpraTGrkSiruSAr5RgsKRAseQis0QMtPP9twPquRPTutO4vFOdvfN9v0NbvoM8vTMgu9MBupLjuTLOt5K3tcKms8KTsdKAr-JvrfJcq_JJqiI2qDInpiITpEH_olHuoFHfnmHZm-HkmcILmQI0maJHm4JNncJaoCJ5ocKboQK0ntK4nJKvmmKhmDKXlhKck9KmkYKuj1KzjQKvisKgiMKYhlKkhALIg2LvhEMHhfMXiAMkiiMnjFMejpMTkMMLkwMIlUMOl3MZmbMhm_MhniMWoGMGooLxpFLWpeK9p8LEqfLZq_LsrdL9r9MQsdMks7M7tXNctvN-twOctTOmstOSsNN2rzNfrYNMq3NEqTNQpxNjpRNzowOBoPONnrORnIOImkN-mAN2lcNzk5N5kSOOj0O0jzPbkHPqklPjlLPhlxPxmVQXmiQ6mURKlvRQlJRcknR5kQSaj9S6jrTbjZT8jJUei7VCitVfiYVuh2V7hRWPgzWygjXXgYX7gOYggFZFgDZogKaOgSa1gLbLfqbGfEaneqaDedZfeWY6eTYWeaXzemXPezWre_WFfHVhfEVCevUneTULd7Tmd3S-eJSxeoTDfPTefpT-f6UagYUWg9T7hYTWhlS3h1SYiKR3idRWivQyi6QPiyPsiiPKiVOmiIOJhzN1hUNkgzNSgTM7f1MdfjL4fcLSfWKwfNKNe8Joe4JPfUJFf6I9gcI1hAI0hkI3iJI-itJEjRJFj0I-kbIok1H7k6HYkqHUkEHTjfHRi8HNiYHKh0HGhQHGgsHUgKHffoHpfFH3ekIDeCITdhIZc_IScaIWbyIvbRJRbIJtbpJ5cRKBczKWdPK4dgLadtL9d7Mmd8NAdiNDc6MqcdMGcMLob6LQbhK6a-K2abLQZ8L4Z7MXaMMxanNLa-NqbXOMbjOwbTPJaxPAaROgZ2ODZjNlZNNHY2MxYcMmXyNBXNNhXFOFXbOgX0O7YLPXYjPzY7QPZUQvZiRUZfR3ZVScZPTAZdTXZ_TLaiSra6SHbCRkbHRAbRQlboQNcDPxcbPTcxO1dHOkdlOXeJORetOefOOyfuPGgMPegmP8g5QfhHRBhIRng3R7gZRtfzRRfbQrfUQNe-QEeaQZd6Q7dmRYdTRzc7SScqS1cgTacWT7cIURbqUmbLU-ayVdaXVnZ2VRZXUyZBUXYrT-YRTjX2TFXlShXlR9XsRZXyQ3XrQZXWP9W9PjWkPGWSOiV8OXVhOsU-PKUnPdUMP5T0QSTZQqS-RCSjRlSeSISaSqSUTPSJTsSbT9S_T_TlTwUGTOUPSoUISGUHRnUSRIUoQuVJQwVmRQWCRzWHSVV8S2V1TbVyT9V5UWWTUtWvVGXJVhXhV8X4WYYOW2YiXRY7XXZdXTaCXSanXJbJWtbgWObyVwcKVecvVudQWRdeW3dVXWdCX1cvYXciY7ckZfcpaEctamc3bIdHbndbcFdvckeGc7ejc7fIcyftcqgQchg1cQhVbzhsbPh2aqh5aFh4Zgh1Y8hwYYhuXwh2XSiQXNi1XrjQYTjaY2jdZbjgaAjialjibKjgbvjdcVjZc2jJdRivdriTeBh2eJhRePgseVgHeefhewfBfUeyf5esgeenhEeXhcd4hPdSgqdBgBdAfddGe4dNeSdPdxc-dScnc0cScUb9b1bpbVbUa0bDaRbBZqbEZDa6YzaaY5ZuZSZYZ9ZVabZFanYbabX3Z3XpZQXqYsXrYLXeXsXKXOW0WwWfWUWGV6VtViVPVVUuVbUKVnTkVoTBVXShVER5VMRaVyREWYRWW0R0XSR7X2SEYZSMY7SWZeSdaASnajSsbFS0bnTAcJTJctTPdOTcdvTqeQT3exUEfRUSfzUfgSUvg2U3hWVHh8VCieU1i-UjjdURj-UBkfTxk_ThlgTQl_S-mdSnm9SWnbSAn2RnoURRoyQ7pUQrp4QkqdQerDQfroQWsNQTsyQPtXQKt7QIukQEvHQcvKREuuRluLR3tnSCtCSGscSDr2SDrPSGqqSMqFSWpkSnpFS8omTRoGTlnnT5nIUOmoUjmIU2loVJlIVckpVvkIWAjnWPjFWfiiWqh-WuhYWsgzWmgPWcftWQfKWEemV6eEVvdkVgdEVOciU_cAUybdUpa6UhaWUaZzUTZQUJYxT7YPTrXlTjXJTzXCUcXUU-XzVUYSVlYyV0ZUV9Z4WCabWIa-WQbfWXcFWhchW4ceXccPYAcHYhcBZGcCZqcZaFc4aZdWasd0bAeUbSe1bdfabcf-bagjbchHbhhsboiPbziqcKi4cujDdRjSd0jUeYi_e4ijfRiFfmhkf3hAgEgbgNf8gffthHf2htgah7hDh0hlhmiIhYishKjMg4jrgikHgIkgfsk5fPlYe6l_ewmkeznIfInZftnJgSmmgmmBgylihGlGhgkqh6kMiSjrikjHiwiji9h_jKhbjWg1jggQjifrjdfFjXejjqeMkMeTkverlSfKlnfwlggUlTg3lKhclBiBk3ikkqjIkdjtkSkSkJk2j_lTjolujNmKizmoidnJiMnth-oPhsomhPo6gupLgLpOfmpDfBoxefoZeDn8drncdXm5dFmWc9lxdGlJdNkqc9kYcWkZbwk3bYlbbFloakliZ5lKZbkjZekBZyjjaIi_aPiaaIh2aAhRZ6gsZ2gGZzfhZwe-ZqebZdd6ZIduYod3X9eRXle4XqfbX7f9YHgiYOhHYShsYWiRYai2YajZYOj7X-keXylBXnliXXl_W_mcWom7WTnbWAn6VsoaVZo6VGpbU0p8UjqaUOq5T6rcTssGTrsiUCsiUrsUVQsMVzsZWYs0W1taW7uAWquMWHuJVhuIU9uMUXuVTyuxTZvSTHvxSywLSYwpR9xPR9xwSUyNSpykTHysTyyZUQxvUVxKUMwmUPwEUlv1VHv1Vtv0WSv1W3v3XevkX9u_YLubYTt3YctSYlssYpsKYcrrYErRXpq_XJqrWmqJWZpjWopEW9olXQoEXjnlX3nIYRm5Yzm-ZZnHZ-nMaknUbJnsbloNb5otcMpMchprc3qGdSqYdzqleWq0e5rLfXrrfqsNf8stgQtNgltxgvuXgru9glviggwIgawrgNxJf1xjfYx6e5ySebypd8yydVyjcxyHcVxtb5xPbgwqbWwDbWvdbbu3bguQbntrb7tgcgt2dEuddSvCdLvodAwTdEwsdjwgeLwBeovde1u3e8uQe-tre2tIelsoePsPdzr_dQrzcrrhcJrEbwqlbbqFbFplaxpFabovZ7orZSpEYzpsYmqNY4qoZWrEZurjaEsEaXspaetPaUtzaIuZZ-u-Z2vkZuwJZowwZqxXZqx3ZUyLYvyIYJxwXpxeXJxaWfxrV9yWVzy6WCzKWozlXE0HXV0sXg1WXq1oYQ1WY20zZN0OZYzrZozOaFzBaszVbRz6bl0gbY1BbC1jax2Dac2gaB3FZx3rZ9";
const folds = (): V[] => { const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_", n = (i: number) => (A.indexOf(FOLDS[i]) * 64 + A.indexOf(FOLDS[i + 1])) / 2047.5 - 1, out: V[] = []; for (let i = 0; i < FOLDS.length; i += 4) { const x = n(i), y = n(i + 2); out.push([x, y, 1 - x * x - y * y * 1.6]); } return [...out, out[0]]; };

/** The front of a face, from the brow to the throat: how far forward it stands at each height. */
const PROFILE: Array<[number, number]> = [[0.80, 0.10], [0.78, 0.30], [0.68, 0.45], [0.52, 0.525], [0.38, 0.53], [0.27, 0.505], [0.17, 0.545], [0.045, 0.625], [-0.035, 0.655], [-0.075, 0.61], [-0.09, 0.545], [-0.145, 0.565], [-0.19, 0.585], [-0.225, 0.545], [-0.27, 0.572], [-0.325, 0.555], [-0.35, 0.505], [-0.42, 0.52], [-0.505, 0.495], [-0.55, 0.40], [-0.57, 0.27], [-0.62, 0.19], [-0.72, 0.13], [-0.80, 0.06]];
const front = (t: number): [number, number] => { const f = t * (PROFILE.length - 1), i = min(PROFILE.length - 2, floor(f)), u = f - i, s = u * u * (3 - 2 * u), a = PROFILE[i], b = PROFILE[i + 1]; return [a[1] + (b[1] - a[1]) * s, a[0] + (b[0] - a[0]) * u]; };

/* ---------- The drawings ---------- */
export const drawings = {
  /* Consciousness */
  /** A bottle that passes through itself: a rule that can reach its own making. */
  klein: () => {
    // up the bottle, over its own shoulder, in through its side, and out again as its base
    const way: Array<[number, number, number]> = [[0, -0.86, 0.36], [0, -0.80, 0.42], [0, -0.55, 0.44], [0, -0.25, 0.40], [0.01, 0.08, 0.27], [0.02, 0.36, 0.155], [0.07, 0.62, 0.125], [0.25, 0.80, 0.12], [0.48, 0.72, 0.12], [0.57, 0.46, 0.12], [0.50, 0.16, 0.12], [0.30, -0.10, 0.12], [0.10, -0.34, 0.125], [0.01, -0.56, 0.15], [0, -0.72, 0.21], [0, -0.82, 0.29], [0, -0.86, 0.36]];
    const at = (t: number) => { const f = min(0.99999, max(0, t)) * (way.length - 1), i = floor(f), u = f - i, g = (k: number) => way[min(way.length - 1, max(0, k))]; return [0, 1, 2].map((k) => { const [a, b, c, d] = [g(i - 1)[k], g(i)[k], g(i + 1)[k], g(i + 2)[k]]; return 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u); }); };
    return fit(look(tube((t) => { const [x, y] = at(t); return [x, y, 0]; }, (t) => at(t)[2], 96, 9000), 0.5, 0.34, 0.06, -0.10), 0.87, 0.05, 0.30);
  },
  /** The folds of a brain, as one unbroken line. */
  folds: () => fit(folds(), 0.87, 0.05, 0.27),
  /** Rings within rings, each free to turn, all about one centre. */
  gimbal: () => {
    const out: V[] = [], hoop = (R: number, w: number, laps: number) => run(laps * 90, (t) => { const a = t * laps * TAU, k = 2 * t - 1; return [R * sin(a), R * cos(a), w * k] as V; });
    [[0.86, 0.10], [0.70, 0.09], [0.55, 0.08], [0.40, 0.07]].forEach(([R, w], i) => { const [yaw, pitch, roll] = [[0.16, 0.12, 0], [0.95, 0.2, 0.35], [0.35, 1.02, -0.4], [1.15, -0.45, 0.9]][i]; out.push(...look(hoop(R, w, 7), yaw, pitch, 0, roll)); });
    out.push(...look(run(1500, (t) => { const a = PI * t, r = 0.21; return [r * sin(a) * cos(t * 12 * TAU), r * cos(a), r * sin(a) * sin(t * 12 * TAU)]; }), 0.3, 0.5));
    return out.map(([x, y, z]) => [x, y, 0.16 + 0.13 * z]);
  },
  /** The triangle that is right at every corner and wrong as a whole. */
  penrose: () => {
    // Three faces, each a strip that turns one corner; d is the distance from the middle toward each side.
    const c = 0.17, w = 0.19, n = [90, 210, 330].map((d) => [cos((d * PI) / 180 + PI), sin((d * PI) / 180 + PI)]), out: V[] = [];
    const meet = (i: number, di: number, j: number, dj: number): V => { const [a, b] = n[i % 3], [p, q] = n[j % 3], det = a * q - b * p; return [(di * q - dj * b) / det, (a * dj - p * di) / det, 0]; };
    [15, 9, 5].forEach((N, k) => { const e = [0, 1].map((t) => [meet(k, c + w + w * t, k + 2, c + 2 * w), meet(k, c + w + w * t, k + 1, c + w * t), meet(k + 1, c + w * t, k + 2, c)]); out.push(...e[0], ...[...e[1]].reverse(), e[0][0]); for (let m = 0; m <= N; m++) { const t = m / N, l: V[] = [meet(k, c + w + w * t, k + 2, c + 2 * w), meet(k, c + w + w * t, k + 1, c + w * t), meet(k + 1, c + w * t, k + 2, c)]; out.push(...(m % 2 ? l.reverse() : l)); } });
    return fit(out.map(([x, y], i) => [x, y, sin(i * 0.05)]), 0.86, 0.10, 0.16);
  },
  /** A shell: each room is built on the one before. */
  nautilus: () => {
    const b = 0.1760, R = (a: number) => 0.0062 * exp(b * a), P = (a: number, k = 1): V => [R(a) * k * cos(a), R(a) * k * sin(a), 0], out: V[] = [], end = 9.15 * PI, back = exp(-b * TAU), step = 0.205;
    for (let a = 1.6 * PI; a <= end; a += 0.03) out.push(P(a));
    // the open mouth, then the ribs of the living chamber
    const lip = run(24, (t) => P(end + 0.22 * sin(t * PI) * (1 - 0.3 * t), 1 - (1 - back) * t)); out.push(...lip, ...lip.reverse());
    for (let j = 1; j <= 8; j++) { const q = 1 - j * 0.022, l = run(110, (t) => P(end - t * 1.75, 1 - (1 - q) * sin(min(1, t * 1.0) * PI))); out.push(...(j % 2 ? l : l.reverse())); }
    let a = end - 1.75;
    for (let i = 0; a > 3.6 * PI; i++) { const wall = run(18, (t) => P(a + 0.42 * sin(t * PI) * (1 - 0.25 * t), 1 - (1 - back) * t)), n = a - step - 0.002 * i; out.push(...wall, ...[...wall].reverse(), ...run(10, (t) => P(a + (n - a) * t))); a = n; }
    return fit(out.map(([x, y]) => [x, y, -hypot(x, y)]), 0.86, 0.05, 0.24);
  },
  /** Two faces, and what stands between them. */
  faces: () => {
    const gap = 0.70, lines: V[][] = [], N = 90;
    for (let k = 9; k >= 1; k--) lines.push(run(N, (t) => { const [x, y] = front(t), s = k / 9; return [-(gap - x * (1 - 0.115 * (k - 0))) - 0.018 * k * k * 0.5 * s, y * (1 - 0.012 * k), 0.05 + 0.02 * (9 - k)]; }));
    for (let k = -7; k <= 7; k++) lines.push(run(N, (t) => { const [x, y] = front(t); return [(k / 7) * (gap - x), y, 0.23 + 0.06 * (1 - abs(k / 7))]; }));
    for (let k = 1; k <= 9; k++) lines.push(run(N, (t) => { const [x, y] = front(t), s = k / 9; return [gap - x * (1 - 0.115 * k) + 0.018 * k * k * 0.5 * s, y * (1 - 0.012 * k), 0.05 + 0.02 * (9 - k)]; }));
    return plough(lines).map(([x, y, z]) => { const r = hypot(x, y), k = r > 0.88 ? 0.88 / r : 1; return [x * k, y * k, z]; });
  },
  /** The whole of a history at once, and one life running through it. */
  block: () => {
    const out: V[] = [], n = 15, s = 0.40;
    for (let i = 0; i < n; i++) { const z = -0.72 + (1.44 * i) / (n - 1), q: V[] = [[-s, -s, z], [s, -s, z], [s, s, z], [-s, s, z], [-s, -s, z]]; out.push(...q); }
    out.push([-s, s, 0.72], [-s, s, -0.72], [-s, s, 0.72], [s, s, 0.72], [s, s, -0.72], [s, s, 0.72], [s, -s, 0.72], [s, -s, -0.72], [s, -s, 0.72], [0.17, 0, 0.72]);
    for (let l = 0; l < 3; l++) { const h = run(420, (t) => [(0.17 + 0.03 * l) * cos(t * 3 * TAU + l * 0.12), (0.17 + 0.03 * l) * sin(t * 3 * TAU + l * 0.12), 0.72 - 1.44 * t]); out.push(...(l % 2 ? h.reverse() : h)); }
    return fit(look(out, 0.86, 0.42, 0.22), 0.86);
  },
  /** Strands that hold each other, and make a ring none of them is. */
  wreath: () => run(9000, (t) => { const p = 5, q = 23, a = t * TAU, r = 0.60 + 0.245 * cos(q * a); return [r * cos(p * a), r * sin(p * a), 0.16 + 0.11 * sin(q * a)]; }),
  /** Two pendulums writing as they slow. */
  harmonograph: () => fit(run(9000, (t) => { const a = t * 23 * TAU, d = exp(-t * 1.25); return [d * (0.52 * sin(2 * a + 0.4) + 0.42 * sin(3.007 * a)), d * (0.52 * sin(3 * a + 1.5) + 0.42 * sin(2.006 * a + 0.9)), t]; }), 0.87),
  /** A sunflower's order: no part arranges it. */
  sunflower: () => {
    const N = 466, g = PI * (3 - sqrt(5)), at: V[] = Array.from({ length: N }, (_, n) => { const r = 0.87 * sqrt((n + 0.6) / N); return [r * cos(n * g), r * sin(n * g), 0.05 + 0.22 * (1 - r * r)]; }), e: Array<[number, number]> = [];
    for (let n = 0; n < N; n++) for (const [d, lo] of [[8, 0], [13, 0], [21, 34], [34, 120]]) if (n + d < N && n >= lo && (d > 20 || n < (d === 8 ? 44 : 150))) e.push([n, n + d]);
    return walk(at, e);
  },
  /** An arcade: every doorway seen from exactly one place. */
  arcade: () => {
    const out: V[] = [], n = 13, vx = 0.10, vy = -0.10;
    const arch = (s: number, z: number): V[] => { const w = 0.62, h = 0.36, p: V[] = [[-w, -0.80, z], [-w, h - 0.05, z], ...run(26, (t) => [-w * cos(t * PI), h - 0.05 + 0.47 * sin(t * PI), z] as V), [w, -0.80, z]]; return p.map(([x, y, q]) => [vx + (x - vx * 0.4) * s, vy + (y - vy) * s, q]); };
    for (let i = 0; i < n; i++) { const s = 1 / (1 + 0.30 * i), a = arch(s, 0.05 + 0.24 * (i / n)), b = arch(s * 0.955, 0.05 + 0.24 * (i / n)); out.push(...(i % 2 ? [...a].reverse() : a), ...(i % 2 ? b : [...b].reverse()), ...(i % 2 ? [] : []), ...(i % 2 ? [b[b.length - 1]] : [b[0]])); }
    const floorAt = (x: number, s: number): V => [vx + (x - vx * 0.4) * s, vy + (-0.80 - vy) * s, 0.06];
    for (let j = 0; j <= 10; j++) { const x = -0.62 + 0.124 * j, a = floorAt(x, 1 / (1 + 0.30 * (n - 1))), b = floorAt(x, 1); out.push(...(j % 2 ? [b, a] : [a, b])); }
    return fit(out, 0.87, 0.05, 0.27, [0, -0.02]);
  },
  /** An eye, which never appears in what it sees. */
  eye: () => {
    const out: V[] = [], rnd = chance(77), lid = (k: number, up: number) => run(80, (t) => { const x = -1 + 2 * t; return [0.88 * x * (1 - 0.006 * k), up * (0.40 + 0.036 * k) * Math.pow(max(0, 1 - x * x), 0.72) + 0.03 * x, 0.06 + 0.008 * k]; });
    const iris: V[] = [], p = (r: number, b: number): V => [r * sin(b), r * cos(b), 0.10 + 0.4 * (0.4 - r)];
    for (let i = 0; i <= 170; i++) { const a = (i / 170) * TAU, r0 = 0.155 + 0.06 * rnd(), r1 = 0.37 + 0.025 * rnd(); iris.push(...(i % 2 ? [p(r0, a), p(0.27, a + 0.02), p(r1, a)] : [p(r1, a), p(0.27, a - 0.02), p(r0, a)])); }
    iris.push(...run(700, (t) => p(0.40 - 0.014 * t, t * 3 * TAU)), p(0.145, 0), ...run(800, (t) => { const r = 0.145 * (1 - t); return [r * sin(t * 11 * TAU), r * cos(t * 11 * TAU), 0.26] as V; }));
    const first = lid(0, 1); out.push(...first.slice(0, 41), ...iris, ...first.slice(40), ...lid(0, -0.86).reverse());
    for (let k = 1; k < 9; k++) out.push(...lid(k, 1), ...lid(k, -0.86).reverse());
    return out;
  },
  /** A closed box: what goes in, what comes out, and nothing else. */
  sealed: () => {
    const s = 0.40, out: V[] = [], face = (o: V, u: V, v: V, n: number) => { for (let i = 0; i <= n; i++) { const p = (a: number, b: number): V => [o[0] + u[0] * a + v[0] * b, o[1] + u[1] * a + v[1] * b, o[2] + u[2] * a + v[2] * b]; out.push(...(i % 2 ? [p(1, i / n), p(0, i / n)] : [p(0, i / n), p(1, i / n)])); } };
    const view = (p: V[]) => look(p, -0.62, 0.50, 0.16);
    face([-s, -s, s], [2 * s, 0, 0], [0, 2 * s, 0], 17); face([-s, s, s], [2 * s, 0, 0], [0, 0, -2 * s], 13); out.push([s, s, -s], [s, s, s]); face([s, s, s], [0, -2 * s, 0], [0, 0, -2 * s], 9);
    const box = view(out), last = box[box.length - 1], lines: V[] = [last];
    for (let i = 0; i < 9; i++) { const y = -0.36 + 0.09 * i, l = run(40, (t) => [0.34 + 0.54 * t * (1 - 0.35 * abs(y)), y * 0.35 * (1 - t) + (y * 1.35 + 0.05 * sin(7 * t + i * 1.7) * sin(PI * t)) * t - 0.02, 0.3 * (1 - t)]); lines.push(...(i % 2 ? l.reverse() : l)); }
    const first = box[0], into: V[] = [];
    for (let i = 0; i < 9; i++) { const y = -0.36 + 0.09 * i, l = run(40, (t) => [-0.36 - 0.52 * (1 - t) * (1 - 0.35 * abs(y)), y * 0.35 * t + (y * 1.35 + 0.05 * sin(5 * t + i * 2.3) * sin(PI * t)) * (1 - t) - 0.02, 0.3 * t]); into.push(...(i % 2 ? l.reverse() : l)); }
    into.push(first); return fit([...into, ...box, ...lines], 0.88, 0.05, 0.25);
  },
  /** Boxes that stand out or fall in: the same lines, two structures. */
  necker: () => {
    const at: V[] = [], id = new Map<string, number>(), e: Array<[number, number]> = [], put = (x: number, y: number) => { const k = `${Math.round(x * 500)},${Math.round(y * 500)}`; let i = id.get(k); if (i === undefined) { i = at.length; id.set(k, i); at.push([x, y, 0.06 + 0.14 * (1 - hypot(x, y))]); } return i; };
    const s = 0.172, w = s * sqrt(3) / 2, had = new Set<string>(), join = (a: number, b: number) => { const k = a < b ? `${a}.${b}` : `${b}.${a}`; if (!had.has(k)) { had.add(k); e.push([a, b]); } };
    for (let r = -4; r <= 4; r++) for (let q = -5; q <= 5; q++) {
      const cx = q * 2 * w + (r & 1 ? w : 0), cy = r * 1.5 * s, c = Array.from({ length: 6 }, (_, i): C => [cx + s * cos(PI / 6 + (i * PI) / 3), cy + s * sin(PI / 6 + (i * PI) / 3)]); if (!c.every(([x, y]) => inDisc(x, y, 0.89))) continue;
      const v = c.map(([x, y]) => put(x, y)), o = put(cx, cy); v.forEach((a, i) => join(a, v[(i + 1) % 6])); join(o, v[0]); join(o, v[2]); join(o, v[4]);
      for (let k = 1; k < 5; k++) { const t = k / 5, a = put(cx + (c[4][0] - cx) * t, cy + (c[4][1] - cy) * t), b = put(c[0][0] + (c[5][0] - c[0][0]) * t, c[0][1] + (c[5][1] - c[0][1]) * t); join(a, b); join(a, o); }
    }
    return walk(at, e);
  },
  /** A compass rose: somewhere to start. */
  compass: () => {
    const out: V[] = [], tip = [0.87, 0.44, 0.66, 0.44], P = (r: number, a: number, z = 0.12): V => [r * sin(a), r * cos(a), z];
    for (let i = 0; i <= 32; i++) { const a = (i / 32) * TAU, R = i % 8 === 0 ? tip[0] : i % 4 === 0 ? tip[2] : i % 2 === 0 ? 0.50 : 0.36, h = R * 0.55 * 0.33; void h; const half = TAU / 32 * (i % 8 === 0 ? 1.25 : i % 4 === 0 ? 1.0 : 0.8), base = 0.17 + 0.02 * (R - 0.3); out.push(P(0.10, a)); for (let k = 0; k <= 6; k++) { const b = P(base * (1 - 0.0 * k), a + half * (k / 6)); out.push(P(R, a, 0.05), b, P(R, a, 0.05)); } out.push(P(base, a - half), P(R, a, 0.05), P(0.10, a)); }
    for (const [r, n] of [[0.10, 1], [0.60, 1], [0.625, 1], [0.79, 1], [0.815, 1]] as const) out.push(...run(200 * n, (t) => P(r, t * TAU, 0.16)));
    for (let i = 0; i <= 128; i++) { const a = (i / 128) * TAU; out.push(P(0.815, a, 0.16), P(i % 4 ? 0.79 : 0.74, a, 0.16), P(0.815, a, 0.16)); }
    return out;
  },
  /** Cells: a distinction is a wall with two sides. */
  cells: () => {
    const rnd = chance(5), at: V[] = [], id = new Map<string, number>(), e: Array<[number, number]> = [], s = 0.112, w = (s * sqrt(3)) / 2, had = new Set<string>();
    const put = (x: number, y: number) => { const k = `${Math.round(x * 300)},${Math.round(y * 300)}`; let i = id.get(k); if (i === undefined) { i = at.length; id.set(k, i); at.push([x + (rnd() - 0.5) * 0.085, y + (rnd() - 0.5) * 0.085, 0.05 + 0.18 * rnd()]); } return i; };
    for (let r = -7; r <= 7; r++) for (let q = -7; q <= 7; q++) { const cx = q * 2 * w + (r & 1 ? w : 0), cy = r * 1.5 * s; if (!inDisc(cx, cy, 0.80)) continue; const v = Array.from({ length: 6 }, (_, i) => put(cx + s * cos(PI / 6 + (i * PI) / 3), cy + s * sin(PI / 6 + (i * PI) / 3))); v.forEach((a, i) => { const b = v[(i + 1) % 6], k = a < b ? `${a}.${b}` : `${b}.${a}`; if (!had.has(k)) { had.add(k); e.push([a, b]); } }); }
    return walk(at, e, (a, b) => { const m: V = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.1], bend = 0.06 * sin((a[0] + b[0]) * 40 + (a[1] + b[1]) * 23), nx = (a[1] - b[1]) * bend * 2, ny = (b[0] - a[0]) * bend * 2; const c = sign(a[0] - b[0] + 1e-6); return run(5, (t) => { const q = 4 * t * (1 - t) * c; return [a[0] + (b[0] - a[0]) * t + nx * q, a[1] + (b[1] - a[1]) * t + ny * q, a[2] + (b[2] - a[2]) * t]; }).slice(1).concat(0 ? [m] : []); });
  },

  /* Quantum measurement */
  /** The shape of an electron in the state called d. */
  orbital: () => { const out: V[] = [], n = 15; for (let k = 0; k < n; k++) { const s = 0.18 + (0.82 * (k + 1)) / n; out.push(...run(420, (t) => { const a = t * TAU, f = 3 * cos(a) ** 2 - 1, r = (0.86 * Math.pow(abs(f) / 2, 0.55 + 0.05 * (n - k) * 0.4)) * s * (f < 0 ? 0.92 : 1); return [r * sin(a), r * cos(a), 0.05 + 0.2 * (1 - s)]; })); } return out; },
  /** A current that goes round what stands in it. */
  stream: () => { const a = 0.27, lines: V[][] = []; for (let i = 0; i <= 34; i++) { const psi = -0.80 + (1.60 * i) / 34, l: V[] = []; for (let j = 0; j <= 140; j++) { const x = -0.88 + (1.76 * j) / 140; let y = psi + sign(psi || 1) * 0.02; for (let k = 0; k < 30; k++) { const r2 = x * x + y * y, f = y * (1 - (a * a) / r2) - psi, d = 1 - (a * a) / r2 + (2 * a * a * y * y) / (r2 * r2); y -= max(-0.05, min(0.05, f / (d || 1e-3))); if (x * x + y * y < a * a) y = sign(psi || 1) * sqrt(max(0, a * a - x * x)) * 1.0001 + 0.0001 * sign(psi || 1); } if (inDisc(x, y, 0.88)) l.push([x, y, 0.06 + 0.10 * exp(-6 * (x * x + y * y))]); } if (l.length > 2) lines.push(l); } return plough(lines); },
  /** A bell-shaped hill. */
  bell: () => { const h = (x: number, y: number) => 1.15 * exp(-5.2 * (x * x + y * y)), n = 23, A: V[][] = [], B: V[][] = []; for (let i = 0; i <= n; i++) { const u = -1 + (2 * i) / n, w = sqrt(max(0, 1.0 - u * u)); A.push(run(70, (t) => { const x = w * (2 * t - 1); return [x, h(x, u), u]; })); B.push(run(70, (t) => { const y = w * (2 * t - 1); return [u, h(u, y), y]; })); } return fit(look([...plough(A), ...plough(B)], 0.55, 0.50), 0.87); },
  /** A saddle: held in one direction, free in the other. */
  saddle: () => { const n = 25, f = (x: number, y: number) => 0.62 * (x * x - y * y), A: V[][] = [], B: V[][] = []; for (let i = 0; i <= n; i++) { const u = -1 + (2 * i) / n, w = sqrt(max(0, 1 - u * u)); A.push(run(50, (t) => { const x = w * (2 * t - 1); return [x, f(x, u), u]; })); B.push(run(50, (t) => { const y = w * (2 * t - 1); return [u, f(u, y), y]; })); } return fit(look([...plough(A), ...plough(B)], 0.62, 0.62), 0.87); },
  /** A chain closed on itself. */
  chain: () => { const out: V[] = [], n = 16, R = 0.68; for (let i = 0; i < n; i++) { const a = (i / n) * TAU, flat = i % 2 === 0, L = 0.146, W = flat ? 0.125 : 0.026, c = [R * cos(a), R * sin(a)], T = [-sin(a), cos(a)], N = [cos(a), sin(a)]; for (let k = 0; k < 5; k++) { const w = W - (flat ? 0.0095 : 0.004) * k, l = L - (flat ? 0.0095 : 0.0) * k; out.push(...run(80, (t) => { const b = -PI / 2 + t * TAU, u = min(1, max(-1, 1.9 * sin(b))) * (l * 0.55) + sin(b) * l * 0.62, v = cos(b) * w; return [c[0] + T[0] * u + N[0] * v, c[1] + T[1] * u + N[1] * v, (flat ? 0.08 : 0.16) + 0.004 * k]; })); } out.push(...run(16, (t) => { const b = a + (t * TAU) / n; return [R * cos(b), R * sin(b), 0.1]; })); } return out; },
  /** Falling through pins: every path hops, and the hops make a law. */
  galton: () => { const rnd = chance(91), rows = 13, dx = 0.098, dy = 0.112, out: V[] = []; for (let p = 0; p < 34; p++) { let x = 0, y = 0.80; const l: V[] = [[0, 0.88, 0.1], [0, 0.80, 0.1]]; for (let r = 0; r < rows; r++) { const d = (rnd() < 0.5 ? -1 : 1) * dx * 0.5; for (let j = 1; j <= 9; j++) { const t = j / 9; l.push([x + d * (1 - cos(t * PI)) * 0.5 + d * 0.0, y - dy * t * t + 0.045 * sin(t * PI), 0.05 + 0.2 * (1 - r / rows) + 0.03 * sin(t * PI)]); } x += d; y -= dy; } l.push([x, max(-0.88 + abs(x) * 0.4, y - 0.1), 0.04]); out.push(...(p % 2 ? l.reverse() : l)); } return out.map(([x, y, z]) => [x * 1.25, y, z]); },
  /** A course that never settles and never repeats. */
  attractor: () => { let x = 0.1, y = 1, z = 20; const out: V[] = [], h = 0.006, d = (a: number, b: number, c: number) => [10 * (b - a), a * (28 - c) - b, a * b - (8 / 3) * c]; for (let i = 0; i < 9400; i++) { const k1 = d(x, y, z), k2 = d(x + (h / 2) * k1[0], y + (h / 2) * k1[1], z + (h / 2) * k1[2]); x += h * k2[0]; y += h * k2[1]; z += h * k2[2]; if (i > 400) out.push([x + 0.25 * y, z, y]); } return fit(out, 0.92, 0.04, 0.30); },
  /** A pendulum's day: it comes back, turned. */
  foucault: () => run(9000, (t) => { const n = 37, a = t * n * PI, o = t * TAU * 1.0, x = 0.87 * cos(a), y = 0.075 * sin(a); return [x * cos(o) - y * sin(o), x * sin(o) + y * cos(o), 0.05 + 0.22 * (1 - x * x)]; }),
  /** Two centres, and every balance between them. */
  cassini: () => { const at = (c: number, th: number, side: number): V => { const a = 0.50, e = c * c, q = cos(2 * th) * cos(2 * th) - 1 + e * e; const r = a * sqrt(max(0, cos(2 * th) + side * sqrt(max(0, q)))); return [r * cos(th), r * sin(th), 0.05 + 0.08 / (0.4 + c)]; }; const out: V[] = []; for (let i = 0; i < 9; i++) { const c = 0.24 + 0.092 * i, m = 0.5 * Math.asin(min(1, c * c)); const loop = [...run(60, (t) => at(c, -m + 2 * m * (0.5 + 0.5 * t), 1)), ...run(60, (t) => at(c, m - 2 * m * t, -1)), ...run(60, (t) => at(c, -m * (1 - t), 1))]; out.push(...loop); } const left = out.map(([x, y, z]): V => [-x, y, z]).reverse(); const ends: V[] = [...out, [0, 0, 0.12], ...left, [0, 0, 0.12], [0.72, 0, 0.1]]; for (let i = 0; i < 11; i++) { const c = 1.02 + 0.062 * i + 0.002 * i * i; ends.push(...run(260, (t) => at(c, t * TAU, 1))); } return fit(ends, 0.87, 0.05, 0.24); },
  /** One pendulum, photographed many times. */
  swing: () => { const out: V[] = [], n = 29, top = 0.74, L = 1.30; for (let i = 0; i < n; i++) { const a = 0.60 * sin(PI * (i / (n - 1) - 0.5)), r = 0.052, bx = L * sin(a), by = top - L * cos(a), z = 0.05 + 0.18 * (1 - abs(a) / 0.6), bob = run(26, (t) => [bx - r * sin(a + t * TAU) * -1 * -1, by + r * cos(a + t * TAU), z] as V), rod: V[] = run(20, (t) => [L * sin(a) * t * (1 - r / L), top - L * cos(a) * t * (1 - r / L), z]); out.push(...rod, ...bob, ...rod.reverse()); } out.push(...run(60, (t) => [0.03 * sin(t * TAU), top + 0.03 * cos(t * TAU), 0.2])); return fit(out, 0.86, 0.05, 0.24); },
  /** Rings from something that moves: the source is where they crowd. */
  wake: () => { const out: V[] = [], n = 23; for (let i = 0; i < n; i++) { const f = i / (n - 1), r = 0.035 + 0.80 * f, x = 0.46 * (1 - f) + 0.0 - 0.02 * f; out.push(...run(180, (t) => [x + r * cos(t * TAU), r * sin(t * TAU), 0.05 + 0.2 * (1 - f)])); } return fit(out.map(([x, y, z]) => [x * cos(0.6) - y * sin(0.6), x * sin(0.6) + y * cos(0.6), z]), 0.87, 0.05, 0.25); },
  /** Three bodies on one path. */
  eights: () => run(9000, (t) => { const a = t * 22 * TAU, o = t * PI, x = 0.86 * sin(a), y = 0.40 * sin(2 * a), z = 0.15 + 0.1 * cos(a); return [x * cos(o) - y * sin(o), x * sin(o) + y * cos(o), z]; }),
  /** The paths behind two slits, computed from the wave that guides them. */
  bohm: () => {
    const lines: V[][] = [], s0 = 0.03, d = 0.23, k = 0.040, N = 1800; // two packets spreading freely; k is hbar / m, the time runs from 0 to 1
    const packet = (u: number, t: number) => { const w = 1 + (k * t / (2 * s0 * s0)) ** 2, a = 4 * s0 * s0 * w, b = (k * t) / (2 * s0 * s0), e = exp((-u * u) / a), f = (u * u * b) / a; return [e * cos(f), e * sin(f), (-2 * u) / a, (2 * u * b) / a]; };
    const speed = (y: number, t: number) => { const [ar, ai, ap, aq] = packet(y - d, t), [br, bi, bp, bq] = packet(y + d, t), r = ar + br, i = ai + bi, gr = ar * ap - ai * aq + br * bp - bi * bq, gi = ar * aq + ai * ap + br * bq + bi * bp; return (k * (gi * r - gr * i)) / (r * r + i * i + 1e-15); };
    for (let i = 0; i < 48; i++) { const side = i < 24 ? 1 : -1, q = ((i % 24) / 23) * 2 - 1; let y = side * d - q * 1.9 * s0; const l: V[] = []; for (let n = 0; n <= N; n++) { const t = n / N, h = 1 / N; if (n % 12 === 0) l.push([-0.80 + 1.64 * t, y * 0.66, 0.06 + 0.10 * (1 - t)]); const v = speed(y, t); y += h * speed(y + (h / 2) * v, t + h / 2); } lines.push(l.filter(([x, yy]) => inDisc(x, yy, 0.89))); }
    return plough(lines);
  },

  /* Source and readout */
  /** Loops on a lattice. */
  lattice: () => { const n = 5, at: V[] = [], e: Array<[number, number]> = [], id = (i: number, j: number, k: number) => i * n * n + j * n + k; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) { at.push([(i / (n - 1)) * 2 - 1, (j / (n - 1)) * 2 - 1, (k / (n - 1)) * 2 - 1]); if (i) e.push([id(i, j, k), id(i - 1, j, k)]); if (j) e.push([id(i, j, k), id(i, j - 1, k)]); if (k) e.push([id(i, j, k), id(i, j, k - 1)]); } return walk(fit(look(at, 0.42, 0.34, 0.24), 0.87), e); },
  /** A world whose edge is infinitely far and entirely in view. */
  hyperbolic: () => tiling(7, 3, 0.93).map(([x, y, z]) => [x * 0.89, y * 0.89, z]),
  /** Light through one point, and the horizon it draws. */
  cone: () => { const n = 46, out: V[] = []; for (let i = 0; i <= n; i++) { const a = (i / n) * TAU, s = i % 2 ? -1 : 1, p = (h: number): V => [0.62 * h * cos(a), h, 0.62 * h * sin(a)]; out.push(p(s), p(0), p(-s)); const b = ((i + 1) / n) * TAU; out.push([0.62 * -s * cos(b), -s, 0.62 * -s * sin(b)]); } for (const h of [-1, -0.8, -0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8, 1]) out.push(...run(120, (t) => [0.62 * h * cos(t * TAU), h, 0.62 * h * sin(t * TAU)])); return fit(look(out, 0.3, 0.34, 0.1, -0.28), 0.86); },
  /** An orbit that does not quite close: Mercury's, much exaggerated. */
  mercury: () => { const out: V[] = run(9000, (t) => { const n = 27, a = t * n * TAU * (n / (n - 1)) , e = 0.62, f = a * (1 - 1 / n), r = 0.34 / (1 + e * cos(f)); return [r * cos(a), r * sin(a), 0.05 + 0.2 * (0.34 / (1 + e)) / r]; }); return fit(out, 0.87, 0.05, 0.25); },
  /** Straight lines in a bent space: light passing a mass. */
  lens: () => { const lines: V[][] = [], m = 0.085; for (let i = -17; i <= 17; i++) { let x = -0.9, y = i * 0.050 + (i === 0 ? 0.0 : 0), vx = 1, vy = 0; const l: V[] = []; for (let s = 0; s < 420; s++) { const r2 = x * x + y * y + 0.0035, f = (2.2 * m) / (r2 * sqrt(r2)) * (r2 > 0.004 ? 1 : 0.2); vx -= f * x * 0.0055 * sqrt(r2) * 1.6; vy -= f * y * 0.0055 * sqrt(r2) * 1.6; const v = hypot(vx, vy); vx /= v; vy /= v; x += vx * 0.0055; y += vy * 0.0055; if (inDisc(x, y, 0.89)) l.push([x, y, 0.05 + 0.03 / (0.2 + sqrt(r2))]); } if (l.length > 3) lines.push(l); } return plough(lines); },
  /** Circles that are all linked and never touch. */
  hopf: () => fit(look(run(9000, (t) => { const a = t * TAU, R = 1, r = 0.72; return [(R + r * cos(31 * a)) * cos(30 * a), (R + r * cos(31 * a)) * sin(30 * a), r * sin(31 * a)]; }), 0.0, 0.62, 0.05, 0.3), 0.87, 0.05, 0.30),
  /** Spectra, one behind another. */
  ridges: () => { const rnd = chance(12), lines: V[][] = [], n = 27; for (let i = 0; i < n; i++) { const y = -0.78 + (1.40 * i) / (n - 1), w = sqrt(max(0.02, 0.86 ** 2 - y * y)), pk = Array.from({ length: 5 }, () => [(rnd() - 0.5) * 0.52, 0.02 + 0.05 * rnd(), 0.04 + 0.17 * rnd()]); lines.push(run(150, (t) => { const x = (2 * t - 1) * w; let h = 0; for (const [c, s, a] of pk) h += a * exp(-(((x - c) / s) ** 2)); const v = y + h * exp(-((x / 0.42) ** 4)); return [x, v, 0.05 + 0.5 * h]; })); } return plough(lines); },
  /** Notes in small-number ratio. */
  lissajous: () => fit(look(run(9000, (t) => { const a = t * TAU, b = 1.22 * sin(19 * a); return [cos(b) * cos(12 * a), sin(b), cos(b) * sin(12 * a)]; }), 0.2, 0.34, 0.12, 0.3), 0.87, 0.05, 0.30),
  /** A folded sheet: one input, two places to stand. */
  fold: () => { const A: V[][] = [], n = 26; for (let i = 0; i <= n; i++) { const b = -0.35 + (1.5 * i) / n; A.push(run(90, (t) => { const u = -1.32 + 2.64 * t; return [u * u * u * 0.62 - b * u * 0.95, u * 0.78, (b - 0.4) * 1.5]; })); } const B: V[][] = []; for (let j = 0; j <= 16; j++) { const u = -1.32 + (2.64 * j) / 16; B.push(run(40, (t) => { const b = -0.35 + 1.5 * t; return [u * u * u * 0.62 - b * u * 0.95, u * 0.78, (b - 0.4) * 1.5]; })); } return fit(look([...plough(A), ...plough(B)], 0.62, 0.40, 0.08), 0.87); },
  /** A coil closed on itself, carrying what drives it. */
  coil: () => fit(look(run(9000, (t) => { const a = t * TAU, k = 58; return [(1 + 0.36 * cos(k * a)) * cos(a), (1 + 0.36 * cos(k * a)) * sin(a), 0.36 * sin(k * a)]; }), 0.42, 0.72, 0.06), 0.87),
  /** Every line that leaves comes back. */
  dipole: () => { const out: V[] = []; for (let i = 0; i < 40; i++) { const side = i % 2 ? -1 : 1, L = 0.13 * Math.pow(1.19, Math.floor(i / 2)); out.push(...run(200, (t) => { const a = t * PI, r = min(0.87, L * sin(a) ** 2); return [side * r * sin(a), r * cos(a), 0.05 + 0.2 * exp(-r * 2)]; })); } return out.map(([x, y, z]) => [x * cos(0.4) - y * sin(0.4), x * sin(0.4) + y * cos(0.4), z]); },
  /** The engraving on a certificate. */
  guilloche: () => { const out: V[] = []; for (let k = 0; k < 20; k++) { const p = (k / 20) * TAU; out.push(...run(420, (t) => { const a = t * TAU, r = 0.60 + 0.115 * sin(12 * a + p) + 0.115 * cos(6 * a - p) + 0.0; return [r * cos(a), r * sin(a), 0.05 + 0.2 * (1 - r)]; })); } for (let k = 0; k < 9; k++) { const p = (k / 9) * TAU; out.push(...run(260, (t) => { const a = t * TAU, r = 0.235 + 0.085 * sin(8 * a + p); return [r * cos(a), r * sin(a), 0.22]; })); } return out.map(([x, y, z]) => [x * 1.03, y * 1.03, z]); },
  /** One beam in, many out. */
  prism: () => { const A: V = [0, 0.50, 0.14], B: V = [-0.46, -0.30, 0.14], D: V = [0.46, -0.30, 0.14], out: V[] = [], c: V = [0, -0.033, 0.2], mix = (p: V, q: V, t: number): V => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t]; const i0 = mix(B, A, 0.52), src: V = [-0.86, -0.12, 0.05]; for (let k = 0; k < 3; k++) { const o = 0.009 * (k - 1); const s: V = [src[0], src[1] + o, src[2]], i: V = [i0[0], i0[1] + o, 0.14]; out.push(...(k % 2 ? [i, s] : [s, i])); } for (let k = 0; k < 24; k++) { const f = k / 23, e = mix(A, D, 0.42 + 0.22 * f), a = -0.02 - 0.72 * f, l = 2; let q: V = e; for (let j = 0; j < 200; j++) { const n: V = [e[0] + cos(a) * l * (j / 200), e[1] + sin(a) * l * (j / 200), 0.05]; if (!inDisc(n[0], n[1], 0.88)) break; q = n; } out.push(...[i0, e, q, e, i0]); } out.push(A); for (let k = 0; k < 9; k++) { const s = 1 - 0.022 * k; out.push(mix(c, A, s), mix(c, B, s), mix(c, D, s), mix(c, A, s)); } return out; },
  /** A dish that brings what is scattered to one point. */
  dish: () => { const out: V[] = [], f: V = [0, -0.02, 0.2], y0 = -0.62, k = 1 / (4 * (f[1] - y0)); for (let i = 0; i <= 44; i++) { const x = -0.76 + (1.52 * i) / 44, y = y0 + k * x * x, t = sqrt(max(0, 0.87 ** 2 - x * x)); const l: V[] = [[x, t, 0.05], [x, y, 0.10], f]; out.push(...l, ...[...l].reverse()); const x2 = x + 1.52 / 44; if (i < 44) out.push([x, y, 0.1], [x2, y0 + k * x2 * x2, 0.1], [x2, sqrt(max(0, 0.87 ** 2 - x2 * x2)), 0.05]); } for (let j = 1; j < 6; j++) { const l = run(60, (t) => { const x = 0.76 - 1.52 * t; return [x, y0 + k * x * x - 0.016 * j, 0.1] as V; }); out.push(...(j % 2 ? l : l.reverse())); } return out; },
  /** A least surface: nothing on it can be spared. */
  enneper: () => { const w = (u: number, v: number): V => [u - u ** 3 / 3 + u * v * v, -(v - v ** 3 / 3 + v * u * u), u * u - v * v]; const out: V[] = []; const R = 1.42, S = 19; for (let i = 1; i <= S; i++) out.push(...run(200, (t) => w(((R * i) / S) * cos(t * TAU), ((R * i) / S) * sin(t * TAU)))); for (let j = 0; j < 40; j++) { const a = (j / 40) * TAU, l = run(30, (t) => w(R * (1 - 0.95 * t) * cos(a), R * (1 - 0.95 * t) * sin(a))); out.push(...l, ...[...l].reverse()); out.push(...run(5, (t) => w(R * cos(a + (t * TAU) / 40), R * sin(a + (t * TAU) / 40)))); } return fit(look(out, 0.5, 1.02, 0.04), 0.87); },
  /** A knot, which no flat picture of it can undo. */
  trefoil: () => fit(look(tube((t) => { const a = t * TAU; return [sin(a) + 2 * sin(2 * a), cos(a) - 2 * cos(2 * a), -1.1 * sin(3 * a)]; }, () => 0.46, 128, 9000), 0.12, 0.2, 0.03), 0.87, 0.05, 0.32),
  /** A sheet folded flat along a single motion. */
  origami: () => { const n = 9, m = 9, at: V[] = [], e: Array<[number, number]> = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { at.push([(i - n / 2) * 0.2, (i % 2 ? 0.13 : 0) + (j % 2 ? 0.0 : 0), (j - m / 2) * 0.22 + (i % 2 ? 0.10 : 0)]); at[at.length - 1][1] = (j % 2 ? 0.15 : 0); const id = i * (m + 1) + j; if (i) e.push([id, id - (m + 1)]); if (j) e.push([id, id - 1]); } const p = fit(look(at, 0.5, 0.78, 0.1), 0.87); const hatch: V[] = walk(p, e); const lines: V[][] = []; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if (j % 2 === 0) { const a = p[i * (m + 1) + j], b = p[(i + 1) * (m + 1) + j], c = p[i * (m + 1) + j + 1], d = p[(i + 1) * (m + 1) + j + 1]; for (let k = 1; k < 4; k++) { const t = k / 4, mix = (u: V, v: V): V => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t, u[2] + (v[2] - u[2]) * t]; lines.push([a, mix(a, c), mix(b, d), mix(a, c), a]); } } const out = [...hatch]; const start = p[0]; let last = start; for (let i = 0; i < n; i++) { for (let j = 0; j < m; j++) { const k = lines.filter((l) => l[0] === p[i * (m + 1) + j]); out.push(p[i * (m + 1) + j]); for (const l of k) out.push(...l); } for (let j = m - 1; j >= 0; j--) out.push(p[i * (m + 1) + j]); out.push(p[(i + 1) * (m + 1)]); last = p[(i + 1) * (m + 1)]; } void last; return out; },
  /** Many circles through one point: one motion, seen in all its places. */
  orbits: () => { const out: V[] = []; for (let i = 0; i < 30; i++) { const a = (i / 30) * TAU, r = 0.433; out.push(...run(180, (t) => { const b = a + PI + t * TAU; const x = r * cos(a) + r * cos(b), y = r * sin(a) + r * sin(b); return [x, y, 0.05 + 0.2 * (1 - hypot(x, y))]; })); } return out; },
  /** A globe and its lines: the round thing every flat map leaves out. */
  globe: () => { const at: V[] = [], e: Array<[number, number]> = [], M = 24, L = 11, id = (i: number, j: number) => 2 + ((i + M) % M) * L + j; at.push([0, 1, 0], [0, -1, 0]); for (let i = 0; i < M; i++) for (let j = 0; j < L; j++) { const a = (i / M) * TAU, b = ((j + 1) / (L + 1)) * PI; at.push([sin(b) * cos(a), cos(b), sin(b) * sin(a)]); if (j) e.push([id(i, j), id(i, j - 1)]); else e.push([0, id(i, 0)]); if (j === L - 1) e.push([id(i, j), 1]); } for (let i = 0; i < M; i++) for (let j = 0; j < L; j++) e.push([id(i, j), id(i + 1, j)]); const arc = (a: V, b: V) => run(4, (t) => { const p: V = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], l = hypot(...p) || 1; return [p[0] / l, p[1] / l, p[2] / l]; }).slice(1); return fit(look(walk(at, e, arc), 0.2, 0.42, 0.16, -0.41), 0.86, 0.04, 0.30); },
  /** Sheets that crowd together in one direction. */
  branes: () => { const out: V[] = []; for (let k = 0; k < 9; k++) { const x = -1.05 + 2.4 * (1 - exp(-0.30 * k)), L: V[][] = []; const n = 9; for (let i = 0; i <= n; i++) { const u = -0.62 + (1.24 * i) / n; L.push([[x, u, -0.62], [x, u, 0.62]]); } const M: V[][] = []; for (let i = 0; i <= n; i++) { const u = -0.62 + (1.24 * i) / n; M.push([[x, -0.62, u], [x, 0.62, u]]); } out.push(...plough(k === 0 || k === 8 ? [...L, ...M] : [[[x, -0.62, -0.62], [x, 0.62, -0.62], [x, 0.62, 0.62], [x, -0.62, 0.62], [x, -0.62, -0.62]]])); out.push([x, -0.62, -0.62]); } for (let j = 0; j < 7; j++) { const l = run(80, (t) => { const u = -1.05 + 2.4 * (1 - exp(-0.30 * 8 * t)); const s = 0.09 * (j - 3) * (0.25 + 0.75 * (1 - t)); return [u, s, s * 0.6] as V; }); out.push(...(j % 2 ? l.reverse() : l)); } return fit(look(out, 0.66, 0.30, 0.12), 0.88); },
  /** A seed head: everything still joined at the stem. */
  seed: () => { const out: V[] = [], c: V = [0, 0.16, 0], N = 130, g = PI * (3 - sqrt(5)), R = 0.60, o = (p: V): V => p; const stem = run(60, (t) => [0.10 * sin(t * 2.2) * (1 - t) * 1.6, -0.88 + 0.98 * t, 0.05] as V); out.push(...stem); for (let i = 0; i < N; i++) { const y = 1 - (2 * (i + 0.5)) / N, r = sqrt(1 - y * y), a = i * g, d: V = [r * cos(a), y, r * sin(a)], base: V = [c[0] + d[0] * 0.085, c[1] + d[1] * 0.085, d[2] * 0.1], tip: V = [c[0] + d[0] * R, c[1] + d[1] * R, d[2]]; out.push(o(base), tip); const px = -d[1], py = d[0], m = hypot(px, py) || 1, fore = max(0.18, sqrt(d[0] ** 2 + d[1] ** 2)); for (let k = 0; k < 7; k++) { const b = -1.15 + (2.3 * k) / 6, l = 0.115; out.push([tip[0] + (d[0] * cos(b) + (px / m) * sin(b)) * l, tip[1] + (d[1] * cos(b) + (py / m) * sin(b)) * l + 0 * fore, d[2]], tip); } out.push(o(base)); } return out.map(([x, y, z]) => [x, y, 0.15 + 0.10 * z]); },
  /** A vessel, and one thread that has found a way out. */
  vessel: () => { const prof = (t: number): [number, number] => { const y = -0.72 + 1.44 * t; const pts: Array<[number, number]> = [[0, 0.17], [0.035, 0.20], [0.06, 0.13], [0.16, 0.24], [0.36, 0.445], [0.56, 0.50], [0.72, 0.40], [0.82, 0.235], [0.90, 0.165], [0.96, 0.19], [1, 0.255]]; let i = 0; while (i < pts.length - 2 && pts[i + 1][0] < t) i++; const u = min(1, max(0, (t - pts[i][0]) / (pts[i + 1][0] - pts[i][0]))), s = u * u * (3 - 2 * u); return [pts[i][1] + (pts[i + 1][1] - pts[i][1]) * s, y]; }; const body = look(spun(prof, 58, 7600), 0.2, 0.26, 0.08).reverse(); const [r0, y0] = [0.36, -0.30]; const leak: V[] = [body[body.length - 1], [r0 * 0.4, -0.7, 0.1]]; void leak; const drop = run(200, (t) => [r0 + 0.07 * sqrt(t) + 0.03 * t + 0.012 * sin(t * 22), y0 - 0.50 * t * t - 0.02 * t, 0.2] as V), pool = run(500, (t) => { const r = 0.155 * t; return [r0 + 0.10 + r * cos(t * 9 * TAU), y0 - 0.52 + 0.32 * r * sin(t * 9 * TAU), 0.05] as V; }); const i = body.reduce((b, p, k) => (hypot(p[0] - r0, p[1] - y0) < hypot(body[b][0] - r0, body[b][1] - y0) ? k : b), 0); const way = [...drop, ...pool]; return [...body.slice(0, i + 1), ...way, ...[...way].reverse(), ...body.slice(i + 1)].map(([x, y, z]) => [(x - 0.05) * 0.97, y * 0.97 + 0.03, 0.16 + 0.2 * z]); },

  /* Arithmetic */
  /** The whole numbers wound in a square; the thread knots at each prime. */
  ulam: () => { const side = 31, s = 1.24 / side, out: V[] = []; let x = 0, y = 0, dx = 1, dy = 0, run1 = 1, left = 1, turns = 0; const prime = (n: number) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; }; for (let n = 1; n <= side * side; n++) { const X = x * s, Y = y * s, z = 0.05 + 0.18 * (1 - max(abs(X), abs(Y))); out.push([X, Y, z]); if (prime(n)) { const q = s * 0.42; out.push([X + q, Y, z], [X, Y + q, z], [X - q, Y, z], [X, Y - q, z], [X + q, Y, z], [X - q, Y, z], [X, Y, z], [X, Y + q, z], [X, Y - q, z], [X, Y, z]); } x += dx; y += dy; if (--left === 0) { [dx, dy] = [-dy, dx]; if (++turns % 2 === 0) run1++; left = run1; } } return out; },
  /** Arcs that never cross: a planar pairing. */
  planar: () => { const rnd = chance(33), N = 96, pair: Array<[number, number]> = [], open: number[] = []; for (let i = 0; i < N; i++) { const left = N - i; if (open.length < left && (open.length < 2 || rnd() < 0.62 - 0.02 * open.length)) open.push(i); else pair.push([open.pop()!, i]); } const R = 0.985, at: V[] = Array.from({ length: N }, (_, i) => [R * cos((i / N) * TAU), R * sin((i / N) * TAU), 0.05]); const e: Array<[number, number]> = pair; const out: V[] = []; const mate = new Map<number, number>(); for (const [a, b] of e) { mate.set(a, b); mate.set(b, a); } const rim = (i: number) => run(4, (t) => { const a = ((i + t) / N) * TAU; return [R * cos(a), R * sin(a), 0.05] as V; }); for (let k = 0; k < 3; k++) { const s = 1 - 0.022 * k; for (let i = 0; i < N; i++) { const m = mate.get(i)!; if (m > i) { const g = [at[i], ...geodesic(at[i], at[m], 26)].map(([x, y]) => [x * s, y * s, 0.05 + 0.25 * (1 - hypot(x, y))] as V); out.push(...g, ...[...g].reverse()); } out.push(...rim(i).map(([x, y, z]) => [x * s, y * s, z] as V)); } } return out.map(([x, y, z]) => [x * 0.885, y * 0.885, z]); },
  /** Strands on a loom: hidden crossings, a visible cloth. */
  loom: () => { const rnd = chance(8), n = 26, rows = 7; let order = Array.from({ length: n }, (_, i) => i); const lay: number[][] = [order]; for (let r = 0; r < rows; r++) { const next = [...order]; for (let i = (r % 2) * 2; i + 3 < n; i += 4) { const w = floor(rnd() * 3); const g = next.slice(i, i + 4); next.splice(i, 4, ...(w === 0 ? g.reverse() : w === 1 ? [g[2], g[3], g[0], g[1]] : [g[1], g[0], g[3], g[2]])); } order = next; lay.push(order); } const pos = lay.map((l) => { const p = new Array<number>(n); l.forEach((s, i) => { p[s] = i; }); return p; }); const lines: V[][] = []; for (let s = 0; s < n; s++) { lines.push(run(rows * 18, (t) => { const f = t * rows, i = min(rows - 1, floor(f)), u = f - i, e = u * u * (3 - 2 * u), x = pos[i][s] + (pos[i + 1][s] - pos[i][s]) * e, y = 0.86 - 1.72 * t, w = sqrt(max(0.02, 0.88 ** 2 - y * y)); return [((x / (n - 1)) * 2 - 1) * min(0.60, w), y, 0.06 + 0.14 * abs(sin(u * PI)) * (s % 2)]; })); } return plough(lines); },
  /** Circles that touch, down to the smallest. */
  gasket: () => { const R = 0.87, r = R / (1 + 2 / sqrt(3)), kids: Bead[] = [0, 1, 2].map((i) => ({ x: (R - r) * cos(PI / 2 + (i * TAU) / 3), y: (R - r) * sin(PI / 2 + (i * TAU) / 3), r, kids: [] })), root: Bead = { x: 0, y: 0, r: R, kids }; type Q = { x: number; y: number; k: number; b: Bead }; const q = (b: Bead, s = 1): Q => ({ x: b.x, y: b.y, k: s / b.r, b }); const fill = (a: Q, b: Q, c: Q, old: Q, host: Bead, d: number) => { const k = 2 * (a.k + b.k + c.k) - old.k; if (k > 88 || d > 7) return; const x = (2 * (a.k * a.x + b.k * b.x + c.k * c.x) - old.k * old.x) / k, y = (2 * (a.k * a.y + b.k * b.y + c.k * c.y) - old.k * old.y) / k, n: Bead = { x, y, r: 1 / k, kids: [] }; host.kids.push(n); const m = q(n); fill(m, b, c, a, n, d + 1); fill(a, m, c, b, n, d + 1); fill(a, b, m, c, n, d + 1); }; const o = q(root, -1), [A, B, D] = kids.map((k) => q(k)); const far = (a: Q, b: Q, c: Q): Q => ({ x: 0, y: 0, k: 0, b: a.b, ...((): object => { void b; void c; return {}; })() }); void far; fill(A, B, D, o, kids[0], 0); fill(o, A, B, D, kids[0], 0); fill(o, B, D, A, kids[1], 0); fill(o, D, A, B, kids[2], 0); return beads(root, 0); },
  /** Ellipses, each turned a little from the last. */
  ellipses: () => { const out: V[] = []; for (let i = 0; i < 40; i++) { const f = i / 39, a = 0.87 * (1 - 0.93 * f), b = a * 0.66, o = 0.5 + f * 2.7; out.push(...run(180, (t) => { const u = a * cos(t * TAU - o * 1.4), v = b * sin(t * TAU - o * 1.4); return [u * cos(o) - v * sin(o), u * sin(o) + v * cos(o), 0.05 + 0.24 * f]; })); } return out; },
  /** A wave whose plane turns as it goes. */
  ribbon: () => { const out: V[] = [], n = 120; for (let i = 0; i <= n; i++) { const t = i / n, x = -1.15 + 2.3 * t, a = 0.3 + t * PI * 1.7, h = 0.40, p: V = [x, h * cos(a), h * sin(a)], q: V = [x, -p[1], -p[2]]; out.push(...(i % 2 ? [p, q] : [q, p])); } for (let k = 0; k < 5; k++) { const h = 0.40 * (1 - 0.5 * k), l = run(200, (t) => { const s = k % 2 ? t : 1 - t, a = 0.3 + s * PI * 1.7; return [-1.15 + 2.3 * s, h * cos(a), h * sin(a)] as V; }); out.push(...l); } return fit(look(out, 0.42, 0.24, 0.26, 0.46), 0.89); },
  /** Threes within threes: nearness measured by divisibility. */
  adic: () => { const make = (x: number, y: number, r: number, d: number, o: number): Bead => { const k = r / (1 + 2 / sqrt(3)); return { x, y, r, kids: d ? [0, 1, 2].map((i) => { const a = o + (i * TAU) / 3; return make(x + (r - k) * cos(a), y + (r - k) * sin(a), k, d - 1, o + 0.0); }) : [] }; }; return beads(make(0, 0, 0.87, 5, PI / 2), 0); },
  /** The running total of a wave whose pitch keeps rising. */
  curlicue: () => { const out: V[] = []; let x = 0, y = 0; const a = 0.0113; for (let n = 0; n < 1420; n++) { out.push([x, y, n]); const p = PI * a * n * n * 0.5; x += cos(p); y += sin(p); } return fit(out, 0.88, 0.05, 0.26); },
  /** Three planes in one space. */
  planes: () => { const out: V[] = [], n = 12, P = (o: number, u: number, v: number): V => (o === 0 ? [0, u, v] : o === 1 ? [u, 0, v] : [u, v, 0]); for (let o = 0; o < 3; o++) { for (let i = 0; i <= n; i++) { const u = -1 + (2 * i) / n; out.push(...(i % 2 ? [P(o, u, 1), P(o, u, -1)] : [P(o, u, -1), P(o, u, 1)])); } out.push(P(o, 1, 1), P(o, -1, 1), P(o, -1, -1), P(o, 1, -1), P(o, 1, 1), [0, 0, 0]); } return fit(look(out, 0.60, 0.44, 0.10, 0.1), 0.87); },
  /** Directions spread evenly over a sphere. */
  geodesic: () => { const g = (1 + sqrt(5)) / 2, v: V[] = [[-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0], [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g], [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]], f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]], at: V[] = [], id = new Map<string, number>(), had = new Set<string>(), e: Array<[number, number]> = [], F = 4; const put = (p: V) => { const l = hypot(...p), q: V = [p[0] / l, p[1] / l, p[2] / l], k = q.map((x) => Math.round(x * 500)).join(); let i = id.get(k); if (i === undefined) { i = at.length; id.set(k, i); at.push(q); } return i; }; for (const [a, b, c] of f) { const G: number[][] = []; for (let i = 0; i <= F; i++) { G.push([]); for (let j = 0; j <= F - i; j++) { const k = F - i - j; G[i].push(put([0, 1, 2].map((d) => (v[a][d] * i + v[b][d] * j + v[c][d] * k) / F) as V)); } } const J = (p: number, q: number) => { const k = p < q ? `${p}.${q}` : `${q}.${p}`; if (!had.has(k)) { had.add(k); e.push([p, q]); } }; for (let i = 0; i < F; i++) for (let j = 0; j < F - i; j++) { J(G[i][j], G[i + 1][j]); J(G[i][j], G[i][j + 1]); J(G[i + 1][j], G[i][j + 1]); } } return walk(fit(look(at, 0.3, 0.26, 0.26), 0.87, 0.04, 0.32), e); },
  /** A surface with two holes: the home of a curve of the fifth degree. */
  pretzel: () => fit(look(tube((t) => { const a = t * TAU, d = 1 + sin(a) ** 2; return [(2.35 * cos(a)) / d, (2.55 * sin(a) * cos(a)) / d, 0.32 * sin(a)]; }, () => 0.42, 104, 9000), 0.16, 0.56, 0.05, 0.36), 0.88, 0.05, 0.32),
  /** Recaman's sequence: step back if you can, forward if you must. */
  recaman: () => { const seen = new Set([0]), out: V[] = []; let a = 0; for (let n = 1; n < 63; n++) { const b = a - n > 0 && !seen.has(a - n) ? a - n : a + n; seen.add(b); const c = (a + b) / 2, r = abs(b - a) / 2, up = n % 2 ? 1 : -1, dir = b > a ? 1 : -1; out.push(...run(60, (t) => [c - dir * r * cos(t * PI), up * r * sin(t * PI), 0.05 + 0.002 * n] as V)); a = b; } const o = 0.62; return fit(out.map(([x, y, z]) => [x * cos(o) - y * sin(o), x * sin(o) + y * cos(o), z]), 0.89, 0.05, 0.24); },
  /** One way a sphere can ring. */
  harmonic: () => fit(look(run(9000, (t) => { const th = PI * t, ph = t * 70 * TAU, r = 0.42 + 0.58 * abs(sin(th) ** 3 * (9 * cos(th) ** 2 - 1) * 0.55 * cos(3 * ph)) ** 0.9; return [r * sin(th) * cos(ph), r * cos(th), r * sin(th) * sin(ph)]; }), 0.38, 0.46), 0.87, 0.05, 0.32),
  /** A target, less and less sure of itself. */
  unsharp: () => { const rnd = chance(21), W = Array.from({ length: 60 }, () => rnd() * TAU); return run(9000, (t) => { const a = t * 31 * TAU, f = t, R = 0.84 * f, s = 0.105 * f * f; let n = 0; for (let j = 3; j < 26; j++) n += sin(j * a + W[(j * 7) % 60] + t * 7.3 * j) / sqrt(j); return [(R + s * n * 0.22) * cos(a), (R + s * n * 0.22) * sin(a), 0.05 + 0.2 * (1 - f)]; }); },
  /** A bridge: two towers and one line that carries the road. */
  bridge: () => {
    const out: V[] = [], cable = (x: number) => (abs(x) < 0.62 ? 0.10 + 1.15 * x * x : 0.542 - 0.558 * Math.pow((abs(x) - 0.62) / 0.55, 0.8)), deck = (x: number) => -0.10 - 0.05 * x * x, xs = Array.from({ length: 53 }, (_, i) => -1.17 + (2.34 * i) / 52), over = (t: number, z: number, o: number): V => { const x = -1.17 + 2.34 * t; return [x, max(deck(x), cable(x)) + o, z]; };
    [-0.13, 0.13].forEach((z, side) => {
      for (const x of side ? [...xs].reverse() : xs) {
        const d: V = [x, deck(x), z]; out.push(d, [x, max(deck(x), cable(x)), z], d);
        if (abs(abs(x) - 0.62) < 0.0226) { const p = sign(x) * 0.62; for (let k = -2; k <= 2; k++) { const o = 0.013 * k; out.push([p + o, deck(p), z], [p + o, 0.60, z], [p + o, -0.62, z], [p + o, deck(p), z]); } if (side) { out.push([p, deck(p), z], [p, 0.56, z]); for (const y of [0.56, 0.3, 0.02, -0.34]) out.push([p, y, z], [p, y, -0.13], [p, y - 0.03, -0.13], [p, y - 0.03, z]); out.push([p, deck(p), z]); } out.push(d); }
      }
      for (let k = 0; k < 4; k++) { const l = run(80, (t) => over(t, z, 0.008 * k)); out.push(...((k + side) % 2 ? l : l.reverse())); }
      for (let k = 0; k < 4; k++) { const l = run(60, (t) => { const x = -1.17 + 2.34 * t; return [x, deck(x) - 0.016 * k, z] as V; }); out.push(...((k + side) % 2 ? l : l.reverse())); }
      if (!side) { const l = run(20, (t) => { const x = -1.17 + 2.34 * t; return [x, deck(x), z] as V; }); out.push(...l); }
    });
    return fit(look(out, 0.62, 0.20, 0.34), 0.90, 0.06, 0.24, [0.02, 0.04]);
  },
  /** A line let down into deep water. Something is there: it is never drawn, only the echoes that bend around it. */
  sounding: () => {
    const top = 0.27, rim = 0.87, edge = sqrt(rim * rim - top * top), at: C = [0.17, -0.36], hollow = 0.215, lead = 0.10, out: V[] = [];
    const bend = ([x, y, z]: V): V => { const dx = x - at[0], dy = y - at[1], d = hypot(dx, dy) || 1e-6, k = sqrt(d * d + hollow * hollow * exp(-((d / 0.37) ** 4))) / d; return [at[0] + dx * k, min(top, at[1] + dy * k), z]; };
    /** Whatever would leave the porthole follows its rim instead, in short steps so the rim stays round. */
    const inside = (l: V[]): V[] => {
      const kept: V[] = []; let last: number | null = null;
      for (const [x, y, z] of l) {
        const r = hypot(x, y); if (r <= rim) { kept.push([x, y, z]); last = null; continue; }
        const a = atan2(y, x), turn = last === null ? 0 : atan2(sin(a - last), cos(a - last)), n = max(1, Math.ceil(abs(turn) / 0.02));
        for (let k = 1; k <= n; k++) { const b = last === null ? a : last + (turn * k) / n; kept.push([rim * cos(b), rim * sin(b), z]); } last = a;
      }
      return kept;
    };
    // the porthole, then the line, its lead, and the surface of the water
    out.push(...run(320, (t) => [rim * sin(t * TAU), rim * cos(t * TAU), 0.07] as V), [0, rim, 0.30], [0, lead, 0.22]);
    for (let j = 0; j < 5; j++) out.push(...run(48, (t) => { const u = t * TAU, v = (1 - cos(u)) / 2; return [0.054 * (1 - j * 0.22) * sin(u) * (0.22 + 0.95 * v), lead - 0.19 * v, 0.22]; }));
    out.push([0, top, 0.2], [edge, top, 0.10], [-edge, top, 0.10]);
    // each ripple goes down through the water, and every other one comes home over the surface
    let side = -1;
    for (let i = 0, r = 0.075; r < rim + top; i++, r += 0.0735) {
      const s = side, z = max(0.05, 0.24 - 0.0125 * i), end = min(r, edge), start: V = [s * end, top, z];
      out.push(start, ...inside(run(900, (t) => bend([s * r * cos(t * PI), top - r * sin(t * PI), z]))), [-s * end, top, z]); side = -s;
      if (i % 2 === 0 && 0.36 * r < rim - top - 0.03) { out.push(...inside(run(400, (t) => [-s * r * cos(t * PI), top + 0.36 * r * sin(t * PI), z])).map(([x, y, h]) => [x, max(top, y), h] as V), start); side = s; }
    }
    return out;
  },
  /** Sand, and the narrow place. */
  hourglass: () => { const prof = (t: number): [number, number] => { const y = 1 - 2 * t, a = abs(y); return [0.035 + 0.50 * Math.pow(sin(PI * 0.80 * Math.pow(a, 1.05)), 1.25), y * 0.80]; }, disc = (y: number, to: number) => run(300, (t) => { const r = 0.56 * (to ? t : 1 - t) ; return [r * cos(t * 5 * TAU), y, r * sin(t * 5 * TAU)] as V; }), rim = (y: number) => run(200, (t) => [0.56 * cos(t * 3 * TAU), y + 0.03 * t, 0.56 * sin(t * 3 * TAU)] as V);
    const sand = run(700, (t) => { const r = 0.42 * (1 - t); return [r * cos(t * 15 * TAU), -0.72 + 0.34 * t, r * sin(t * 15 * TAU)] as V; });
    return fit(look([...rim(0.83).reverse(), ...disc(0.80, 0).slice(150), ...spun(prof, 54, 7000), ...sand, [0, 0.02, 0], [0.012, 0.02, 0], [0.012, -0.4, 0], [0, -0.8, 0], ...disc(-0.80, 1), ...rim(-0.86)], 0, 0.26, 0.05, 0.12), 0.88, 0.05, 0.26); },
  /** Eddies: each hands its turning to the next. */
  eddies: () => { const out: V[] = [], c: C[] = [[0, 0.50], [0.43, 0.25], [0.43, -0.25], [0, -0.50], [-0.43, -0.25], [-0.43, 0.25]]; const R = 0.262, n = 8; const eddy = (x: number, y: number, a: number, b: number, s: number) => { const inn = run(500, (t) => { const r = R * (1 - t * 0.97), th = a + s * t * n * TAU; return [x + r * cos(th), y + r * sin(th), 0.05 + 0.2 * t] as V; }), end = a + s * n * TAU, ou = run(500, (t) => { const r = R * (0.03 + 0.97 * t), th = end + PI + s * -1 * -t * (n * TAU + 0) + 0 * b; return [x + r * cos(th), y + r * sin(th), 0.25 - 0.2 * t] as V; }); out.push(...inn, ...ou); }; c.forEach(([x, y], i) => { const p = c[(i + 5) % 6], a = atan2(p[1] - y, p[0] - x); eddy(x * 1.06, y * 1.06, a, 0, i % 2 ? 1 : -1); }); eddy(0, 0, 0.6, 0, 1); return fit(out, 0.88, 0.05, 0.26); },
} satisfies Record<string, () => V[]>;
export type DrawingId = keyof typeof drawings;
