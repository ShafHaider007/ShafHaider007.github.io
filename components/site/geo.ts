/** Small deterministic helpers. All shapes on the site are generated: they show methods, not places. */
export const rnd = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
const hash = (x: number, y: number, s: number) => rnd(x * 7919 + y * 104729 + s * 131)()
export function noise(x: number, y: number, s = 1) {
  const xi = Math.floor(x), yi = Math.floor(y)
  const f = (t: number) => t * t * (3 - 2 * t)
  const u = f(x - xi), v = f(y - yi)
  const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}
export const r1 = (v: number) => Math.round(v * 10) / 10

/** Smooth closed outlines of the area where f is above t (marching squares), as one SVG path. */
export function region(f: (u: number, v: number) => number, t: number, x: number, y: number, size: number, n = 34) {
  const N = n + 3, pos = (i: number) => Math.min(n, Math.max(0, i - 1)) / n
  const val = Array.from({ length: N * N }, (_, k) => { const i = k % N, j = Math.floor(k / N); return i === 0 || j === 0 || i === N - 1 || j === N - 1 ? t - 1 : f(pos(i), pos(j)) })
  const pts = new Map<string, [number, number]>(), next = new Map<string, string[]>()
  const cross = (a: number, b: number) => {
    const k = `${a}-${b}`
    if (!pts.has(k)) { const p = (t - val[a]) / (val[b] - val[a]), m = (q: number) => [pos(q % N), pos(Math.floor(q / N))], A = m(a), B = m(b); pts.set(k, [x + (A[0] + (B[0] - A[0]) * p) * size, y + (A[1] + (B[1] - A[1]) * p) * size]) }
    return k
  }
  const join = (a: string, b: string) => { next.set(a, [...(next.get(a) ?? []), b]); next.set(b, [...(next.get(b) ?? []), a]) }
  for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) {
    const a = j * N + i, b = a + 1, d = a + N, c = d + 1, up = (k: number) => val[k] > t, e: string[] = []
    if (up(a) !== up(b)) e.push(cross(a, b)); if (up(b) !== up(c)) e.push(cross(b, c)); if (up(d) !== up(c)) e.push(cross(d, c)); if (up(a) !== up(d)) e.push(cross(a, d))
    if (e.length === 2) join(e[0], e[1]); else if (e.length === 4) { if (up(a)) { join(e[0], e[3]); join(e[1], e[2]) } else { join(e[0], e[1]); join(e[2], e[3]) } }
  }
  let out = ''; const done = new Set<string>()
  for (const s of next.keys()) {
    if (done.has(s)) continue
    const loop: [number, number][] = []; let k: string | undefined = s
    while (k && !done.has(k)) { done.add(k); loop.push(pts.get(k)!); k = next.get(k)!.find((q) => !done.has(q)) }
    const mid = (a: [number, number], b: [number, number]) => `${r1((a[0] + b[0]) / 2)} ${r1((a[1] + b[1]) / 2)}`
    const l = loop.length; if (l < 4) continue
    out += `M${mid(loop[l - 1], loop[0])}` + loop.map((p, i) => `Q${r1(p[0])} ${r1(p[1])} ${mid(p, loop[(i + 1) % l])}`).join('') + 'Z'
  }
  return out
}
