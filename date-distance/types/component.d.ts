/**
 * Source DOM/observed-state declarations for compatible consumer markup.
 * No runtime JavaScript exports or custom events are implemented.
 */
export interface ChapterSelectors {
  readonly "#start": HTMLInputElement;
  readonly "#end": HTMLInputElement;
  readonly "#distance": HTMLParagraphElement;
}

export type DistanceDisplay = `${number} days` | 'Choose end on or after start';
export interface ObservedDistance { readonly start: string; readonly end: string; readonly distance: DistanceDisplay; }
