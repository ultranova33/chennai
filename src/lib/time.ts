/** Chennai time helpers. Everything is evaluated in IST regardless of the visitor's clock. */

export const DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"] as const;
export type Day = (typeof DAYS)[number];

export type IstNow = { day: Day; minutes: number };

export function istNow(d = new Date()): IstNow {
  const ist = new Date(d.getTime() + (d.getTimezoneOffset() + 330) * 60000);
  return { day: DAYS[ist.getDay()], minutes: ist.getHours() * 60 + ist.getMinutes() };
}

const toMin = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + (m || 0);
};

/** "07:00-10:30,15:30-18:30" | "20:00-05:00" (overnight) | "24h" */
export function parseSlots(hours: string): Array<[number, number]> {
  if (hours === "24h") return [[0, 1440]];
  return hours.split(",").map((s) => {
    const [a, b] = s.trim().split("-");
    return [toMin(a), toMin(b)];
  });
}

export type OpenState = { open: boolean; label: string } | null;

const fmt = (m: number) => {
  const h24 = Math.floor((m % 1440) / 60);
  const mm = m % 60;
  const h = h24 % 12 || 12;
  const ap = h24 < 12 ? "AM" : "PM";
  return mm ? `${h}:${String(mm).padStart(2, "0")} ${ap}` : `${h} ${ap}`;
};

/** Open/closed right now (IST), with a short human label. null when hours are unknown. */
export function openState(hours: string | undefined, closed: Day[] | undefined, now: IstNow = istNow()): OpenState {
  if (!hours) return null;
  if (hours === "24h") return { open: true, label: "Open 24 hours" };
  const slots = parseSlots(hours);
  const t = now.minutes;
  const closedToday = closed?.includes(now.day);
  for (const [a, b] of slots) {
    const overnight = b <= a;
    const inSlot = overnight ? t >= a || t < b : t >= a && t < b;
    if (inSlot && !(closedToday && !(overnight && t < b))) {
      return { open: true, label: `Open till ${fmt(b)}` };
    }
  }
  if (closedToday) return { open: false, label: "Closed today" };
  const next = slots.map(([a]) => a).filter((a) => a > t).sort((x, y) => x - y)[0];
  return { open: false, label: next !== undefined ? `Opens ${fmt(next)}` : `Opens ${fmt(slots[0][0])} tomorrow` };
}

/** True if the place is open at some point between 23:00 and 04:00. */
export function isLateNight(hours: string | undefined) {
  if (!hours) return false;
  if (hours === "24h") return true;
  return parseSlots(hours).some(([a, b]) => b <= a || b >= 23 * 60 + 30);
}

/** Hour-of-day window check for moods; windows may wrap midnight, e.g. [21, 4]. */
export function inWindow(hour: number, windows: Array<[number, number]>) {
  return windows.some(([a, b]) => (a <= b ? hour >= a && hour < b : hour >= a || hour < b));
}
