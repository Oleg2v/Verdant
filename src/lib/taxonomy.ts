/**
 * Shared taxonomy: the SHARED CONTRACT between parallel builders, in code.
 * Machine ids, temperature semantics and diagram part ids. Do not rename; add only.
 */

export const APPLIANCE_MACHINES = [
  'refrigerator',
  'wine-ice', // freezer / wine column / ice maker
  'dishwasher',
  'washer',
  'dryer',
  'oven',
  'range', // range / cooktop / rangetop
  'luxury', // built-in column pair
] as const;

/** Feature-gated (business.features.hvac + CSLB C-20). */
export const HVAC_MACHINES = ['ac', 'furnace'] as const;

export const MACHINE_IDS = [...APPLIANCE_MACHINES, ...HVAC_MACHINES] as const;
export type MachineId = (typeof MACHINE_IDS)[number];

export type Temp = 'cold' | 'heat' | 'neutral';

/** data-temp semantics (doc 06 Direction A): cold moves heat out, heat makes heat. */
export const MACHINE_TEMP: Record<MachineId, Temp> = {
  refrigerator: 'cold',
  'wine-ice': 'cold',
  ac: 'cold',
  oven: 'heat',
  range: 'heat',
  dryer: 'heat',
  furnace: 'heat',
  washer: 'neutral',
  dishwasher: 'neutral',
  luxury: 'neutral',
};

/** Human labels for machine pickers (Diagnose, booking). */
export const MACHINE_LABEL: Record<MachineId, string> = {
  refrigerator: 'Refrigerator',
  'wine-ice': 'Freezer, wine or ice',
  dishwasher: 'Dishwasher',
  washer: 'Washer',
  dryer: 'Dryer',
  oven: 'Oven',
  range: 'Range or cooktop',
  luxury: 'Built-in / luxury',
  ac: 'Air conditioner',
  furnace: 'Furnace',
};

/** Diagram component file name per machine: src/components/diagrams/<Name>.astro */
export const MACHINE_COMPONENT: Record<MachineId, string> = {
  refrigerator: 'Refrigerator',
  'wine-ice': 'WineIce',
  dishwasher: 'Dishwasher',
  washer: 'Washer',
  dryer: 'Dryer',
  oven: 'Oven',
  range: 'Range',
  luxury: 'Luxury',
  ac: 'Ac',
  furnace: 'Furnace',
};

/** Part ids per machine. Every diagram part is <g data-part="<id>">, every callout <text data-callout="<id>">. */
export const MACHINE_PARTS = {
  refrigerator: [
    'door-gasket', 'evaporator-fan', 'evaporator-coil', 'defrost-heater', 'defrost-thermostat', 'condenser-coil',
    'condenser-fan', 'compressor', 'start-relay', 'control-board', 'water-valve', 'ice-maker', 'thermistor',
  ],
  'wine-ice': [
    'compressor', 'evaporator', 'condenser-fan', 'door-gasket', 'ice-maker', 'water-valve', 'drain-pump', 'thermistor',
    'control-board',
  ],
  dishwasher: [
    'spray-arm', 'filter', 'drain-pump', 'circulation-pump', 'heating-element', 'inlet-valve', 'door-latch',
    'float-switch', 'control-board', 'door-gasket',
  ],
  washer: [
    'drum', 'door-boot', 'drain-pump', 'drive-motor', 'shock-absorber', 'lid-lock', 'inlet-valve', 'pressure-sensor',
    'control-board', 'bearing',
  ],
  dryer: [
    'drum', 'belt', 'idler-pulley', 'heating-element', 'thermal-fuse', 'high-limit-thermostat', 'gas-valve-coils',
    'igniter', 'drum-rollers', 'door-switch', 'lint-duct', 'control-board',
  ],
  oven: [
    'bake-element', 'broil-element', 'convection-fan', 'temp-sensor', 'igniter', 'door-hinge', 'door-gasket',
    'control-board', 'cooling-fan',
  ],
  range: [
    'burner-cap', 'igniter', 'spark-module', 'gas-valve', 'induction-coil', 'surface-element', 'control-knob',
    'infinite-switch', 'oven-cavity',
  ],
  luxury: [
    'column-fridge', 'column-freezer', 'panel-door', 'sealed-system', 'ice-maker', 'wine-zone', 'control-board',
    'door-hinge',
  ],
  ac: [
    'condenser-coil', 'condenser-fan-motor', 'compressor', 'capacitor', 'contactor', 'refrigerant-lines',
    'evaporator-coil', 'blower-motor', 'air-filter', 'condensate-drain', 'thermostat',
  ],
  furnace: [
    'burners', 'igniter', 'flame-sensor', 'heat-exchanger', 'inducer-motor', 'pressure-switch', 'blower-motor',
    'limit-switch', 'gas-valve', 'control-board', 'air-filter',
  ],
} as const satisfies Record<MachineId, readonly string[]>;

export type PartId<M extends MachineId = MachineId> = (typeof MACHINE_PARTS)[M][number];

/** "evaporator-fan" -> "Evaporator fan" (callout labels can use their own copy). */
export function partLabel(id: string): string {
  const s = id.replace(/-/g, ' ');
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function isHvacMachine(m: MachineId): m is (typeof HVAC_MACHINES)[number] {
  return (HVAC_MACHINES as readonly string[]).includes(m);
}
