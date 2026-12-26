/**
 * Source DOM/observed-state declarations for compatible consumer markup.
 * No runtime JavaScript exports or custom events are implemented.
 */
export interface ChapterSelectors {
  readonly "#spokes": HTMLInputElement;
  readonly "#length": HTMLInputElement;
  readonly "#flake": SVGSVGElement;
  readonly "#summary": HTMLSpanElement;
}

export interface SnowflakeParameters { readonly spokes: number; readonly branchOffset: number; }
export type SnowflakeSummary = `${number} SPOKES · ${number} BRANCH`;
