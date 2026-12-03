/**
 * 32-unit line icons per machine, drawn in the diagram hand (1.25 stroke, round joins, viewBox 0 0 32 32).
 * Used by Diagnose (picker tiles) and the home Services index. Render with stroke="currentColor", fill="none".
 */
import type { MachineId } from './taxonomy';

export const MACHINE_ICONS: Record<MachineId, string> = {
  refrigerator: 'M9 3.5h14v25H9zM9 12.5h14M12.5 6.5v3M12.5 15.5v5',
  'wine-ice': 'M8 6.5h16v21H8zM8 11h16M11 8.75h3M16 15.5v8M12.5 17.5l7 4M19.5 17.5l-7 4',
  dishwasher: 'M6 5.5h20v22H6zM6 10.5h20M12 8h8M10.5 22.5h11M16 22.5V19M11 15.5v1M16 14.5v1M21 15.5v1',
  washer: 'M6 4.5h20v23H6zM6 9.5h20M9 7h2M21.5 7h1.5M22 18.5a6 6 0 1 1-12 0 6 6 0 0 1 12 0zM12.5 18.5c1.2-1.2 2.3 1.2 3.5 0s2.3 1.2 3.5 0',
  dryer: 'M6 4.5h20v23H6zM6 9.5h20M9 7h2M21.5 7h1.5M22 18.5a6 6 0 1 1-12 0 6 6 0 0 1 12 0zM14 21c-1-1.5 1-2 0-3.5s1-2 0-3M18 21c-1-1.5 1-2 0-3.5s1-2 0-3',
  oven: 'M6 5.5h20v22H6zM6 11h20M9.5 8.25h1M13.5 8.25h1M21 8.25h1.5M10 15h12v8.5H10zM12.5 13h7',
  range: 'M5 13.5h22v14H5zM5 18h22M9 15.75h1M13 15.75h1M18 15.75h1M22 15.75h1M9.5 21.5h13v3h-13zM8 10.5c0-1.7 1.3-3 3-3s3 1.3 3 3M18 10.5c0-1.7 1.3-3 3-3s3 1.3 3 3M5 10.5h22',
  luxury: 'M4.5 3.5h11v25h-11zM16.5 3.5h11v25h-11zM13 11v7M19 11v7M4.5 24.5h11M16.5 24.5h11',
  ac: 'M5 9.5h22v17H5zM7 26.5v2M25 26.5v2M21.5 18a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0zM16 18v-5.5M16 18l4.75 2.75M16 18l-4.75 2.75M5 6.5h22',
  furnace: 'M9 3.5h14v25H9zM9 10.5h14M12.5 7h7M16 25c-2.2 0-3.7-1.4-3.7-3.3 0-2.2 1.9-3.1 2.5-5.4 2.5 1.2 4.9 3.3 4.9 5.7 0 1.8-1.5 3-3.7 3z',
};
