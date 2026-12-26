/**
 * Source DOM/observed-state declarations for compatible consumer markup.
 * No runtime JavaScript exports or custom events are implemented.
 */
export interface ChapterSelectors {
  readonly "#motif": HTMLSelectElement;
  readonly "#plots": HTMLDivElement;
  readonly "#clear": HTMLButtonElement;
  readonly "#summary": HTMLSpanElement;
}

export type PaperMotif = 'Cherry' | 'Hydrangea' | 'Maple' | 'Snow' | 'Empty';
export type PaperPlotRow = readonly [PaperMotif, PaperMotif, PaperMotif, PaperMotif, PaperMotif, PaperMotif];
export interface ObservedGarden { readonly plots: PaperPlotRow; readonly filled: number; }
