/**
 * Source DOM/observed-state declarations for compatible consumer markup.
 * No runtime JavaScript exports or custom events are implemented.
 */
export interface ChapterSelectors {
  readonly "#shade": HTMLSelectElement;
  readonly "#stamp": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#flowers": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
}

export type BlossomShade = 'Pink' | 'White' | 'Peach';
export interface ObservedBlossoms { readonly shades: readonly BlossomShade[]; readonly count: number; readonly canUndo: boolean; }
