orbit: respo.orbit.s,
rev: Math.abs(respo.orbit.s - respo.axis),
consistent: (respo.axis % 3) === (respo.orbit.s % 3),
