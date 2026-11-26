import { invitation } from './invitation.js';
// Nigeria observes West Africa Time (UTC+01:00).
export const EVENT_START = invitation.start;
export const EVENT_TIME_ZONE = invitation.timeZone;
export const EVENT_TIMESTAMP = new Date(EVENT_START).getTime();

export function countdownParts(now, target = EVENT_TIMESTAMP) {
  const seconds = Math.max(0, Math.ceil((target - now) / 1000));
  return [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60, seconds % 60];
}
