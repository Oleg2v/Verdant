/**
 * Build-time data for the booking form (BookingForm.astro). Server-side only: nothing here ships
 * to the client except what the form prints into its markup and data-* attributes.
 *
 *  - machines: the 8 appliance machines, + AC/furnace only when hvacEnabled() (flag + CSLB in prod)
 *  - symptom chips per machine: labels from symptoms.json (so Diagnose's data-symptom={label}
 *    matches a chip exactly), with a small inline fallback map for any machine that has none live
 *  - brands: live brands.json names, luxury first
 *  - zips: ZIP -> area name for the "in our area" hint (live areas only; a hint, never a hard gate)
 */
import { getAreas, getBrands, getSymptoms } from '../../lib/content';
import { hvacEnabled } from '../../lib/facts';
import { APPLIANCE_MACHINES, HVAC_MACHINES, MACHINE_LABEL, MACHINE_TEMP, type MachineId, type Temp } from '../../lib/taxonomy';

export interface Chip {
  id: string;
  label: string;
}

export interface MachineOption {
  id: MachineId;
  label: string;
  temp: Temp;
  hvac: boolean;
  /** "the dryer": used in "What is the dryer doing?" */
  noun: string;
  /** 24x24 line glyph (stroke paths, currentColor). */
  glyph: string;
  chips: Chip[];
  /** Where the model / serial tag usually is (generic, brand-neutral). */
  tag: string;
}

/** Inline fallback chips (keys = shared machine ids). Used only when symptoms.json has none live. */
const FALLBACK_CHIPS: Record<MachineId, string[]> = {
  refrigerator: ['Not cooling', 'Leaking water', 'Ice maker not working', 'Loud or odd noise', 'Error code'],
  'wine-ice': ['Freezer not freezing', 'Wine cooler too warm', 'Ice machine not making ice', 'Leaking water', 'Error code'],
  dishwasher: ['Not draining', 'Not cleaning or smells', 'Leaking', "Won't start", 'Error code'],
  washer: ['Not draining', 'Not spinning', 'Leaking', 'Banging or shaking', "Won't start", 'Error code'],
  dryer: ['Not heating', 'Takes too long to dry', "Won't start", 'Drum not turning', 'Squealing or thumping'],
  oven: ['Not heating', 'Wrong temperature', "Door won't close", 'Fan noise', 'Error code'],
  range: ["Burner won't light", 'Keeps clicking', 'Weak or yellow flame', 'Element not heating', 'Induction not detecting pan'],
  luxury: ['Not cooling', 'Service light or code', 'Ice maker not working', 'Door sagging or not sealing', 'Wine zone too warm'],
  ac: ['Running but not cooling', "Won't turn on", 'Leaking water', 'Frozen or iced up', 'Thermostat blank or blinking'],
  furnace: ['Blowing cold air', "Won't turn on or ignite", 'Turns on and off', 'Banging or squealing', 'Blinking light or code'],
};

const NOUN: Record<MachineId, string> = {
  refrigerator: 'the refrigerator',
  'wine-ice': 'the freezer, wine or ice unit',
  dishwasher: 'the dishwasher',
  washer: 'the washer',
  dryer: 'the dryer',
  oven: 'the oven',
  range: 'the range or cooktop',
  luxury: 'the built-in',
  ac: 'the air conditioner',
  furnace: 'the furnace',
};

/** Generic tag locations (common industry knowledge, no brand claims). */
const TAG: Record<MachineId, string> = {
  refrigerator:
    'Usually on a sticker inside the fresh-food section: on a side wall, on the ceiling, or behind the crisper drawers. Some are on the frame by the door hinge.',
  'wine-ice':
    'Inside on a side wall or the ceiling. Under-counter wine and ice units often have it behind the lower kick plate or just inside the door frame.',
  dishwasher: 'Open the door and look along the edge of the inner door or the tub frame, on the left or right side.',
  washer:
    'Front-loaders: on the frame around the door opening or on the back panel. Top-loaders: under the lid or on the back of the control panel.',
  dryer: 'Inside the door opening, on the door frame, or on the back panel.',
  oven: 'Open the oven door or the storage drawer and look on the frame around the opening.',
  range:
    'On the frame behind the oven door or storage drawer. On a cooktop, it is usually on the underside or on the box below it.',
  luxury:
    'Built-in refrigerators: often behind the top grille or on the inside ceiling. Wall ovens: on the frame with the door open.',
  ac: 'On the data plate on the side of the outdoor unit, and on the indoor air handler or furnace cabinet.',
  furnace: 'Behind the lower access panel (the burner door) or on the side of the cabinet.',
};

/** 24x24 glyphs, drawn on the diagram grid: one stroke weight, square corners. */
const GLYPH: Record<MachineId, string> = {
  refrigerator: 'M7 3h10v18H7zM7 10h10M9.5 5.5v2.5M9.5 12.5v3.5',
  'wine-ice': 'M7 3h10v18H7zM7 7h10M10 10.5h4M10 14h4M10 17.5h4',
  dishwasher: 'M5 3h14v18H5zM5 7.5h14M8 5.25h2M14 5.25h2M8 15h8M12 15v3',
  washer: 'M5 3h14v18H5zM5 7h14M8 5h2M12 10a4 4 0 1 0 0 8a4 4 0 1 0 0-8M10.5 14a1.5 1.5 0 0 0 3 0',
  dryer: 'M5 3h14v18H5zM5 7h14M8 5h2M15 5h1M12 10a4 4 0 1 0 0 8a4 4 0 1 0 0-8M10 13.25h4M10 15h4',
  oven: 'M4 4h16v16H4zM4 8h16M7 6h1M10 6h1M16 6h1M7 11h10v6H7z',
  range: 'M4 4h16v16H4zM8.5 6a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5M15.5 6a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5M8.5 13a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5M15.5 13a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5',
  luxury: 'M4 3h7.5v18H4zM12.5 3H20v18h-7.5zM9.5 9v6M14.5 9v6',
  ac: 'M4 6h16v13H4zM12 8.5a4 4 0 1 0 0 8a4 4 0 1 0 0-8M12 9v7M8.5 12.5h7M6.5 19v2M17.5 19v2',
  furnace: 'M6 3h12v18H6zM6 9h12M12 18.5c-1.9 0-3-1.2-3-2.8 0-1.7 1.7-2.4 2-4.2 1.5 1.1 4 2.4 4 4.2 0 1.6-1.1 2.8-3 2.8z',
};

export async function getBookingData() {
  const hvac = hvacEnabled();
  const ids: MachineId[] = [...APPLIANCE_MACHINES, ...(hvac ? HVAC_MACHINES : [])];
  const [symptoms, brands, areas] = await Promise.all([getSymptoms(), getBrands(), getAreas()]);

  const machines: MachineOption[] = ids.map((id) => {
    const live = symptoms.filter((s) => s.data.machine === id);
    const chips: Chip[] = live.length
      ? live.map((s) => ({ id: s.id, label: s.data.label }))
      : FALLBACK_CHIPS[id].map((label) => ({ id: `${id}-${slug(label)}`, label }));
    return {
      id,
      label: MACHINE_LABEL[id],
      temp: MACHINE_TEMP[id],
      hvac: (HVAC_MACHINES as readonly string[]).includes(id),
      noun: NOUN[id],
      glyph: GLYPH[id],
      chips,
      tag: TAG[id],
    };
  });

  const zips: Record<string, string> = {};
  for (const a of areas) for (const z of a.data.zips) zips[z] ??= a.data.name;

  return { hvac, machines, brands: brands.map((b) => b.data.name), zips };
}

export function slug(s: string): string {
  return s
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
