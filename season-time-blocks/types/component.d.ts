/**
 * Source DOM/observed-state declarations for compatible consumer markup.
 * No runtime JavaScript exports or custom events are implemented.
 */
export interface ChapterSelectors {
  readonly "#a": HTMLInputElement;
  readonly "#b": HTMLInputElement;
  readonly "#c": HTMLInputElement;
  readonly "#d": HTMLInputElement;
  readonly "#blocks": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
}

export type BlockMinutes = 0 | 15 | 30 | 45 | 60 | 75 | 90;
export interface ObservedBlocks { readonly decorate: BlockMinutes; readonly craft: BlockMinutes; readonly tea: BlockMinutes; readonly letters: BlockMinutes; readonly summary: string; }
