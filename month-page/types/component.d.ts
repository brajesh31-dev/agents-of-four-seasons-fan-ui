/**
 * Source DOM/observed-state declarations for compatible consumer markup.
 * No runtime JavaScript exports or custom events are implemented.
 */
export interface ChapterSelectors {
  readonly "#month": HTMLInputElement;
  readonly "#prev": HTMLButtonElement;
  readonly "#next": HTMLButtonElement;
  readonly "#calendar": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#selected": HTMLParagraphElement;
}

export interface ObservedMonth { readonly month: string; readonly selected: string; readonly days: number; }
