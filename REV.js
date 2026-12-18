orbit: respo.orbit,
rev: Math.abs(respo.axis - respo.orbit),
consistent: (respo.axis % 3) === (respo.orbit % 3),
