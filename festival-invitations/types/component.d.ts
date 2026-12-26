/**
 * Source DOM/observed-state declarations for compatible consumer markup.
 * No runtime JavaScript exports or custom events are implemented.
 */
export interface ChapterSelectors {
  readonly "#name": HTMLInputElement;
  readonly "#season": HTMLSelectElement;
  readonly "#reply": HTMLSelectElement;
  readonly "#save": HTMLButtonElement;
  readonly "#view": HTMLSelectElement;
  readonly "#invites": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
}

export type InvitationSeason = 'Spring' | 'Summer' | 'Autumn' | 'Winter';
export type InvitationReply = 'Accepted' | 'Pending';
export interface ObservedInvitation { readonly name: string; readonly season: InvitationSeason; readonly reply: InvitationReply; }
