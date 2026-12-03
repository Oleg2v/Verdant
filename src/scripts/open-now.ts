/**
 * "Open now" line (doc 06 §8.5), ≈0.5 KB gz. Rewrites every [data-open-now] element with the live
 * phone state in America/Los_Angeles, then again at each new minute. The attribute holds the week,
 * Sun..Sat, as [day, opens, closes] in minutes ([day] when closed), precomputed from business.hours
 * by src/components/forms/OpenNow.astro, so this file only compares numbers.
 * Call openNow() again after inserting a new [data-open-now] element (the booking sheet does).
 */
type Week = [string, number?, number?][];

/** minutes -> "7:42 PM" */
const clock = (x: number) => `${(x / 60) % 12 | 0 || 12}:${x % 60 < 10 ? 0 : ''}${x % 60} ${x < 720 ? 'AM' : 'PM'}`;

export function openNow(): void {
  // "Thu 19:42": en-US, 24 h, San Diego time (DST included).
  const [, w, h, m] = /(\w+) (\d+):(\d+)/.exec(
    new Date().toLocaleString('en-US', {
      timeZone: 'America/Los_Angeles',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23',
    }),
  )!;
  const now = +h! * 60 + +m!;
  for (const el of document.querySelectorAll<HTMLElement>('[data-open-now]')) {
    const week = JSON.parse(el.dataset.openNow!) as Week;
    const d = week.findIndex((x) => x[0] == w);
    let [n, o, c] = week[d]!;
    let i = 0;
    let s = `Now ${clock(now)} in San Diego. Phones `;
    if (now >= o! && now < c!) s += `are open until ${clock(c!)}.`;
    else {
      // Opens later today, else the next day with hours (at worst the same day next week).
      if (!(now < o!)) while (++i < 8 && !([n, o] = week[(d + i) % 7]!)[1]);
      s += `reopen ${i > 1 ? n : i ? 'tomorrow' : 'today'} at ${clock(o!)}.`;
    }
    el.textContent = s;
  }
}

const tick = () => {
  openNow();
  setTimeout(tick, 6e4 - (Date.now() % 6e4));
};
tick();
// A prerendered page (speculation rules) ran the line early: refresh it when it is shown.
document.addEventListener('prerenderingchange', openNow);
