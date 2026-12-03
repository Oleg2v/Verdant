/**
 * Client job log (contract §3 `jobs` block, area index gate). Real jobs only: they come from the admin
 * (doc 09), exported to src/content/site/jobs.json. Until that file exists there is no job source, so
 * every lookup returns [] and:
 *   - the `jobs` block renders a dashed placeholder in preview and nothing in production;
 *   - areaIndexable() (src/lib/pages.ts) is false for every city page.
 * Never write a job by hand into this file's source. The shape below is what the admin will export.
 */
import { IS_PREVIEW } from './mode';

export interface Job {
  id: string;
  /** ISO date the job was completed. */
  date: string;
  /** areas.json id (city or neighbourhood). */
  area: string;
  /** Taxonomy machine id. */
  machine: string;
  /** brands.json id, when known. */
  brand?: string | null;
  /** One or two plain sentences written by the technician (no customer names). */
  summary: string;
  /** Part ids from MACHINE_PARTS. */
  parts?: string[];
  status: 'published' | 'review' | 'draft';
}

/** Optional file: Vite resolves an empty map when it does not exist, so the build never breaks. */
const files = import.meta.glob<{ default: Job[] }>('../content/site/jobs.json', { eager: true });
const ALL: Job[] = Object.values(files).flatMap((m) => (Array.isArray(m.default) ? m.default : []));

/** True once the admin has exported a job log at all (even an empty one). */
export const hasJobSource = (): boolean => Object.keys(files).length > 0;

const live = (j: Job) => j.status === 'published' || (IS_PREVIEW && j.status === 'review');

/** Published jobs matching every given filter, newest first. */
export function jobsFor(f: { area?: string | null; machine?: string | null; brand?: string | null } = {}): Job[] {
  return ALL.filter(live)
    .filter((j) => !f.area || j.area === f.area)
    .filter((j) => !f.machine || j.machine === f.machine)
    .filter((j) => !f.brand || j.brand === f.brand)
    .sort((a, b) => b.date.localeCompare(a.date));
}
