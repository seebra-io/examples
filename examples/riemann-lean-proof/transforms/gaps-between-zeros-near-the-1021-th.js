// 10,000 consecutive zeros near the 10²¹-th, from Odlyzko's table: the file
// gives γ − 144,176,897,509,546,973,000. Unfolded with the mean density
// log(γ/2π)/2π at that height (constant across this window), so their
// spacings can be compared with the first 100,000.
(() => {
  const OFFSET = 144176897509546973000;
  const lines = String(data).split("\n").map(s => s.trim()).filter(s => /^\d+\.\d+$/.test(s)).map(Number);
  const density = Math.log((OFFSET + lines[0]) / (2 * Math.PI)) / (2 * Math.PI);
  const spacings = [];
  for (let i = 0; i + 1 < lines.length; i++) spacings.push((lines[i + 1] - lines[i]) * density);
  return {height: "10^21", first: OFFSET + lines[0], zeros: lines.length, mean_gap: (lines.at(-1) - lines[0]) / (lines.length - 1), density, spacings};
})()