function REV_FORM(respo){
  return {
    id: respo.room,
    axis: respo.axis,
    orbit: respo.orbit,
    pulse: respo.pulse,

    // Revision: Differenz zwischen Achse und Orbit
    rev: Math.abs(respo.axis - respo.orbit),

    // Konsistenzprüfung
    consistent: (respo.axis % 3) === (respo.orbit % 3),

    // Stabilität
    stable: respo.pulse === "good",

    // Zeit
    stamp: new Date().toLocaleTimeString(),

    // Symbol
    sand: "⏳"
  };
}
