function AIV(respo){
  return {
    deep: (respo.axis % 9) === (respo.orbit % 3),
    logic: respo.tick % 2 === 0,
    ready: respo.pulse === "good" && respo.axis > 0
  };
}
