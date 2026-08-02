function EVO_FUSION(respo){
  return {
    id: respo.room,
    axis: respo.axis,
    orbit: respo.orbit,
    pulse: respo.pulse,

    GEN: GEN(respo),
    AIR: AIR(respo),
    AIV: AIV(respo),

    stamp: new Date().toLocaleTimeString(),
    sand: "⏳"
  };
}
