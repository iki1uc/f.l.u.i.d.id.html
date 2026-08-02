function EVO_FORM(respo){

  return {
    id: respo.room,
    axis: respo.axis,
    orbit: respo.orbit,
    pulse: respo.pulse,

    // GEN – neue Generation
    gen: (respo.axis + respo.orbit) % 99,

    // REV – Revision
    rev: Math.abs(respo.axis - respo.orbit),

    // Anpassungsgrad
    adapt: (respo.pulse === "good" ? 1 : 0) + respo.orbit,

    // 1-vs-1 Bench
    bench: (respo.axis % 3) === (respo.orbit % 3) ? "WIN" : "LOSE",

    // Zeit
    stamp: new Date().toLocaleTimeString(),

    // Symbol
    sand: "⏳"
  };
}
