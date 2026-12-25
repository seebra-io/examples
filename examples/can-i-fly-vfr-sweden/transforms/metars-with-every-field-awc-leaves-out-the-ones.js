// AWC's JSON leaves a field out when no station in the box reports it:
// no gusts anywhere, no wxString, no obscured sky (vertVis). The decoding
// next reads all three, and a missing column failed it ("not found: wgst",
// then "vertVis"), so they're null here
data.map((r) => ({ wgst: null, wxString: null, vertVis: null, ...r }))
