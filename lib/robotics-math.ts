// Coordinates follow WPILib's robot convention: +x forward, +y left, +omega CCW.
export function swerveStates(vx: number, vy: number, omega: number) {
  const positions = [{x: 0.65, y: 0.65}, {x: 0.65, y: -0.65}, {x: -0.65, y: 0.65}, {x: -0.65, y: -0.65}];
  const states = positions.map(({x, y}) => {
    const wheelX = vx - omega * y;
    const wheelY = vy + omega * x;
    return {x, y, vx: wheelX, vy: wheelY, speed: Math.hypot(wheelX, wheelY), angle: Math.atan2(wheelY, wheelX)};
  });
  const maxSpeed = Math.max(1, ...states.map((state) => state.speed));
  return states.map((state) => ({...state, speed: state.speed / maxSpeed}));
}

export function gearOutput(inputTeeth: number, outputTeeth: number, inputRpm: number) {
  const reduction = outputTeeth / inputTeeth;
  return {reduction, rpm: inputRpm / reduction, idealTorqueMultiplier: reduction};
}

/** Normalized, damped teaching controller shared by the shaft and p5 trace. */
export function feedbackStep(position: number, velocity: number, target: number, gain: number, dt: number) {
  const step = Math.min(dt, .05) / 5;
  for (let i = 0; i < 5; i++) { velocity += ((target - position) * gain * .65 - velocity * 2.2) * step; position += velocity * step; }
  return {position, velocity};
}
