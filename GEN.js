function GEN(respo){
  return {
    gen: (respo.axis + respo.orbit + respo.tick) % 999,
    seed: respo.axis * 3 + respo.orbit,
    evo: respo.pulse === "good" ? "UP" : "HOLD"
  };
}
