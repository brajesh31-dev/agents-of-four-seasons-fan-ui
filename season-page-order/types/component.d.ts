/**
 * Source DOM/observed-state declarations for compatible consumer markup.
 * No runtime JavaScript exports or custom events are implemented.
 */
export interface ChapterSelectors {
  readonly "#pages": HTMLDivElement;
  readonly "#check": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#summary": HTMLSpanElement;
}

export type PaperSeason = 'Spring' | 'Summer' | 'Autumn' | 'Winter';
export type OrderResult = '' | 'TRY AGAIN' | 'MATCHED CYCLE';
export interface ObservedOrder { readonly pages: readonly PaperSeason[]; readonly result: OrderResult; }
