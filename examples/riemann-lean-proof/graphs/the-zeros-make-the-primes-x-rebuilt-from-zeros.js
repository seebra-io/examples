// The zeros make the primes. Riemann's explicit formula:
//   ψ(x) = x − Σ_ρ x^ρ/ρ − log 2π − ½·log(1 − x⁻²),
// a sum over the zeros ρ = 1/2 + iγ. Each pair of zeros adds a wave
// 2√x·(½cos(γ log x) + γ sin(γ log x))/(¼ + γ²); with more zeros the waves
// build the staircase ψ(x) that jumps by log p at every prime power p^k.
// That every ρ has real part 1/2 is what keeps each wave at size √x.
// Choose how many zeros with the buttons.
const zeros = data?.[0]?.gammas ?? [], small = data?.[1]?.small ?? [];
const K = Math.min(zeros.length, +(parameters?.zeros ?? 100) || 100);
const X = 50, STEPS = 2500;
const xs = d3.range(STEPS + 1).map(i => 1.5 + (X - 1.5) * i / STEPS);
const approx = xs.map(x => {
  const L = Math.log(x), r = Math.sqrt(x);
  let sum = 0;
  for (let k = 0; k < K; k++) { const g = zeros[k]; sum += (0.5 * Math.cos(g * L) + g * Math.sin(g * L)) / (0.25 + g * g); }
  return {x, psi: x - 2 * r * sum - Math.log(2 * Math.PI) - 0.5 * Math.log(1 - 1 / (x * x))};
});
// the exact staircase, from the prime powers
const steps = [{x: 1.5, psi: 0}];
for (const d of small.filter(d => d.x <= X)) { steps.push({x: d.x, psi: steps.at(-1).psi}); steps.push({x: d.x, psi: d.psi}); }
steps.push({x: X, psi: steps.at(-1).psi});
const box = document.createElement("div");
const bar = document.createElement("div");
bar.style.cssText = "display:flex;gap:6px;align-items:center;font:12px system-ui,sans-serif;margin:0 0 6px 4px";
bar.append("Zeros used:");
for (const k of [1, 10, 100, 1000, 10000]) {
  const b = document.createElement("button");
  b.textContent = d3.format(",")(k);
  b.style.cssText = `padding:2px 8px;border-radius:4px;border:1px solid #71717a;cursor:pointer;background:${k === K ? "#a78bfa" : "transparent"};color:inherit`;
  b.onclick = () => setParameter("zeros", String(k));
  bar.append(b);
}
box.append(bar, plot({
  height: Math.max(340, (fit?.height ?? 460) - 70),
  x: {label: "x →", grid: true},
  y: {label: "↑ ψ(x) = Σ log p over prime powers p^k ≤ x", grid: true},
  color: {domain: ["ψ(x), exact", `from ${d3.format(",")(K)} pairs of zeros`], range: ["currentColor", "#f97316"], legend: true},
  marks: [
    Plot.line(steps, {x: "x", y: "psi", stroke: () => "ψ(x), exact", strokeWidth: 1.2}),
    Plot.line(approx, {x: "x", y: "psi", stroke: () => `from ${d3.format(",")(K)} pairs of zeros`, strokeWidth: 1.4}),
    Plot.dot(small.filter(d => d.x <= X), {x: "x", y: "psi", r: 2, fill: "currentColor", tip: true,
      channels: {"prime power": "x", "ψ": d => d.psi.toFixed(3)}}),
  ],
}));
return box;