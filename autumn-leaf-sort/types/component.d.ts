/**
 * Source DOM/observed-state declarations for compatible consumer markup.
 * No runtime JavaScript exports or custom events are implemented.
 */
export interface ChapterSelectors {
  readonly "#color": HTMLSelectElement;
  readonly "#sort": HTMLSelectElement;
  readonly "#leaves": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
}

export type LeafPrintedColor = 'Amber' | 'Red' | 'Gold';
export type LeafFilter = 'All' | LeafPrintedColor;
export type LeafSort = 'Name' | 'Number';
export interface ObservedPrint { readonly name: string; readonly color: LeafPrintedColor; readonly printedNumber: number; }
