// The largest programmes (regimes) on each list and the theme each was
// grouped under on the themes slide, with its share of the list.
(() => {
  const total = Object.fromEntries((data.lists ?? []).map(l => [l.list, l.targets]));
  return (data.programs ?? []).map(p => ({list: p.list, program: p.program, theme: p.theme, targets: p.targets,
    share_of_list: +(100 * p.targets / (total[p.list] || 1)).toFixed(1)}));
})()