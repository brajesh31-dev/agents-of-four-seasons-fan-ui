/**
 * Source DOM/observed-state declarations for compatible consumer markup.
 * No runtime JavaScript exports or custom events are implemented.
 */
export interface ChapterSelectors {
  readonly "#title": HTMLInputElement;
  readonly "#motif": HTMLSelectElement;
  readonly "#add": HTMLButtonElement;
  readonly "#pages": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
}

export type ScrapbookMotif = 'Cherry print' | 'Fern print' | 'Maple print' | 'Snow print';
export interface ObservedScrapbookPage { readonly title: string; readonly motif: ScrapbookMotif; }
export interface ObservedScrapbook { readonly pages: readonly ObservedScrapbookPage[]; readonly count: number; }
