/**
 * Source DOM/observed-state declarations for compatible consumer markup.
 * No runtime JavaScript exports or custom events are implemented.
 */
export interface ChapterSelectors {
  readonly "#date": HTMLInputElement;
  readonly "#apply": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#seasons": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#seasonName": HTMLHeadingElement;
  readonly "#months": HTMLParagraphElement;
  readonly "#dateReadout": HTMLParagraphElement;
  readonly "#scene": HTMLDivElement;
  readonly "#folio": HTMLElement;
  readonly "#status": HTMLParagraphElement;
}

export type SeasonIndex = 0 | 1 | 2 | 3;
export interface ObservedAlmanac { readonly date: string; readonly summary: string; readonly canUndo: boolean; }
