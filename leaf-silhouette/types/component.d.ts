/**
 * Source DOM/observed-state declarations for compatible consumer markup.
 * No runtime JavaScript exports or custom events are implemented.
 */
export interface ChapterSelectors {
  readonly "#width": HTMLInputElement;
  readonly "#height": HTMLInputElement;
  readonly "#leaf": SVGSVGElement;
  readonly "#summary": HTMLSpanElement;
}

export interface LeafParameters { readonly widthParameter: number; readonly heightParameter: number; }
export type LeafSummary = `${number} × ${number} MOCK UNITS`;
