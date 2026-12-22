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

const dayKey = time => new Intl.DateTimeFormat('en-CA', { timeZone: EVENT_TIME_ZONE }).format(time);
// 'before' | 'today' | 'after', judged by the calendar date in Lagos, not the guest's own time zone.
export function eventPhase(now = Date.now()) {
  const today = dayKey(now), day = dayKey(EVENT_TIMESTAMP);
  return today < day ? 'before' : today === day ? 'today' : 'after';
}
export const IS_PRODUCTION = !!invitation.isProduction;
// Day-only features: always on while testing, only on the event day once live.
export const dayFeaturesOn = (now = Date.now()) => !IS_PRODUCTION || eventPhase(now) === 'today';
// Last day guests can upload: the event day plus invitation.photos.openDaysAfter (Lagos calendar dates).
export const UPLOADS_CLOSE_TIMESTAMP = EVENT_TIMESTAMP + invitation.photos.openDaysAfter * 86400000;
export const uploadsOpenOn = (now = Date.now()) => !IS_PRODUCTION
  || (eventPhase(now) !== 'before' && dayKey(now) <= dayKey(UPLOADS_CLOSE_TIMESTAMP));
