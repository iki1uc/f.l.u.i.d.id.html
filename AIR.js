function AIR(respo){
  return {
    valid: respo.pulse === "good",
    integrity: (respo.axis + respo.orbit) > 0,
    stand: ["LOW","MID","HIGH"][respo.orbit % 3]
  };
}
