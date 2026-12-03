/**
 * Diagnose view-model: symptoms.json (through the publish + HVAC gates) shaped per machine.
 * Shared by Diagnose.astro, DiagnosePanel.astro and the lazy fragment endpoint
 * (src/pages/diagnose/[machine].json.ts), so all three always agree on ids.
 */
import { getServices, getSymptoms } from '../../lib/content';
import { routes, versioned } from '../../lib/site';
import { MACHINE_IDS, MACHINE_LABEL, MACHINE_PARTS, MACHINE_TEMP, type MachineId, type Temp } from '../../lib/taxonomy';

export interface DxCause {
  part: string;
  why: string;
}
export interface DxSymptom {
  /** DOM id and #hash: "<uid>-<machine>-<slug>". */
  id: string;
  slug: string;
  label: string;
  title: string;
  summary: string | undefined;
  causes: DxCause[];
  checks: string[];
  tryFirst: string[];
  stopIf: string[];
  /** /guides/<slug>/, only when the symptom is marked `guidePublished: true`. */
  guide: string | null;
}
export interface DxPanel {
  m: MachineId;
  /** "01".."10": position in the picker. */
  n: string;
  temp: Temp;
  label: string;
  symptoms: DxSymptom[];
  /** Live service page for this machine, if any. */
  service: { href: string; name: string } | null;
}

/** Where the lazy fragment for one machine lives (lite mode). */
export const fragmentUrl = (m: MachineId): string => versioned(`/diagnose/${m}.json`);

export async function getPanels(uid = 'dx', machines?: MachineId[]): Promise<DxPanel[]> {
  const [all, services] = await Promise.all([getSymptoms(), getServices()]);
  const live = MACHINE_IDS.filter((m) => (!machines || machines.includes(m)) && all.some((s) => s.data.machine === m));
  return live.map((m, i) => {
    const valid = MACHINE_PARTS[m] as readonly string[];
    const symptoms = all
      .filter((s) => s.data.machine === m)
      .map((s): DxSymptom => {
        const d = s.data as typeof s.data & { slug?: string; causes?: DxCause[]; guideSlug?: string; guidePublished?: boolean };
        const slug = d.slug ?? s.id.replace(`${m}-`, '');
        const causes = d.causes ?? d.parts.map((part) => ({ part, why: '' }));
        for (const c of causes) {
          if (!valid.includes(c.part)) throw new Error(`symptoms.json: "${s.id}" names unknown part "${c.part}" for ${m}`);
        }
        return {
          id: `${uid}-${m}-${slug}`,
          slug,
          label: d.label,
          title: d.title ?? d.label,
          summary: d.summary,
          causes,
          checks: d.checks,
          tryFirst: d.tryFirst,
          stopIf: d.stopIf,
          guide: d.guidePublished === true ? routes.guide(d.guide ?? d.guideSlug ?? `${m}-${slug}`) : null,
        };
      });
    const service = services.find((s) => s.data.machine === m);
    return {
      m,
      n: String(i + 1).padStart(2, '0'),
      temp: MACHINE_TEMP[m],
      label: MACHINE_LABEL[m],
      symptoms,
      service: service ? { href: routes.service(service.id), name: service.data.name } : null,
    };
  });
}
