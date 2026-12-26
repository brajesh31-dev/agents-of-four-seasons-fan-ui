/**
 * Source DOM/observed-state declarations for compatible consumer markup.
 * No runtime JavaScript exports or custom events are implemented.
 */
export interface ChapterSelectors {
  readonly "#season": HTMLSelectElement;
  readonly "#text": HTMLTextAreaElement;
  readonly "#export": HTMLButtonElement;
  readonly "#paper": HTMLDivElement;
  readonly "#heading": HTMLHeadingElement;
  readonly "#message": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
}

export type GreetingSeason = 'Winter' | 'Spring' | 'Summer' | 'Autumn';
export interface ObservedGreeting { readonly season: GreetingSeason; readonly text: string; readonly codeUnitCount: number; }
export type GreetingDownloadName = 'greeting.txt';
