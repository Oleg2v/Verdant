export declare const REQUIRED_PRODUCTION_FACTS: readonly string[];
export declare const KNOWN_IN_PRODUCTION: readonly string[];
export declare function getPath(obj: unknown, path: string): unknown;
export declare function isMissing(v: unknown): boolean;
export declare function productionProblems(business: unknown): string[];
export declare function assertProductionReady(business: unknown): void;
export declare const HVAC_WORDS: RegExp;
