import type { OperatingHour } from '@/types/menu';

export interface ShopStatus { isOpen: boolean; label: string }
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const toMin = (t: string) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

function nowIn(tz: string, d: Date) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  let h = Number(get('hour')); if (h === 24) h = 0;
  return { day: DAYS.indexOf(get('weekday')), minutes: h * 60 + Number(get('minute')) };
}

export function getShopStatus(hours: OperatingHour[], tz: string, d = new Date()): ShopStatus {
  const { day, minutes } = nowIn(tz, d);
  const today = hours.find((h) => h.dayIndices.includes(day));
  if (today && minutes >= toMin(today.open) && minutes < toMin(today.close)) {
    return { isOpen: true, label: `Open · Closes at ${today.close}` };
  }
  for (let i = 0; i <= 7; i++) {
    const idx = (day + i) % 7;
    const slot = hours.find((h) => h.dayIndices.includes(idx));
    if (!slot) continue;
    if (i === 0 && minutes >= toMin(slot.open)) continue; // already closed for today
    const when = i === 0 ? 'today' : i === 1 ? 'tomorrow' : DAYS[idx];
    return { isOpen: false, label: `Closed · Opens ${when} at ${slot.open}` };
  }
  return { isOpen: false, label: 'Closed' };
}
