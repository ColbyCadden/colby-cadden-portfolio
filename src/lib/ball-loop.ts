/*
  Numbers from the V4 carriage CAD, in millimetres: 24 balls of 4 mm per loop,
  40 mm of each loop under load, 3.4 mm turns and a 60 mm carriage.
*/
export const BALLS = 24;
export const STRAIGHT = 40;
export const TURN = 3.4;
export const CARRIAGE = 60;
const LAP = 2 * STRAIGHT + 2 * Math.PI * TURN;

/** Position on a loop measured from the carriage centre. y is the distance out from the loaded row. */
function onLoop(distance: number) {
  let u = ((distance % LAP) + LAP) % LAP;
  if (u < STRAIGHT) return { x: u - STRAIGHT / 2, y: 0, loaded: true };
  u -= STRAIGHT;
  const arc = Math.PI * TURN;
  if (u < arc) {
    const angle = u / TURN;
    return { x: STRAIGHT / 2 + TURN * Math.sin(angle), y: TURN - TURN * Math.cos(angle), loaded: false };
  }
  u -= arc;
  if (u < STRAIGHT) return { x: STRAIGHT / 2 - u, y: 2 * TURN, loaded: false };
  u -= STRAIGHT;
  const angle = u / TURN;
  return { x: -STRAIGHT / 2 - TURN * Math.sin(angle), y: TURN + TURN * Math.cos(angle), loaded: false };
}

/** A loaded ball rolls at half the carriage's speed, so it drifts back through the carriage */
export function ballsAt(travel: number) {
  return Array.from({ length: BALLS }, (_, i) => onLoop((i * LAP) / BALLS - travel / 2));
}
