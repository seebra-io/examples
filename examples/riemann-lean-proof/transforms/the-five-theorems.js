// The five headline theorems (Main.lean), the same names in all three
// editions, and what each states. To trust the result, read these
// statements and the axioms; everything else is the proof.
data.theorems.map(t => ({...t, axioms: "propext, Classical.choice, Quot.sound"}))