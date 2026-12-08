// True from Dec 1 through Jan 7: the window for the home banner and the nav lights.
export function inHolidaySeason(now = new Date()) {
  return now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 7);
}
