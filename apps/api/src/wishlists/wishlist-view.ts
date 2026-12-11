// The shared view of a list: what other participants see, and what the giver gets
// with the reveal response. Kept free of model imports so it can be unit-tested.

export interface ItemDto {
  id: string;
  text: string;
  url: string | null;
  price: string | null;
  note: string | null;
  addedAt: Date;
}

/** What other participants may see of someone's list: its state, and items only once published. */
export type WishlistView =
  | { state: 'not_yet' }
  | { state: 'surprise' }
  | { state: 'published'; updatedAt: Date; items: ItemDto[] };

export function toItemDto(i: {
  id: string;
  text: string;
  url: string | null;
  price: string | null;
  note: string | null;
  createdAt: Date;
}): ItemDto {
  return { id: i.id, text: i.text, url: i.url, price: i.price, note: i.note, addedAt: i.createdAt };
}

export function toWishlistView(
  wl: { state: 'draft' | 'published' | 'surprise'; updatedAt: Date } | null,
  items: ItemDto[],
): WishlistView {
  if (!wl || wl.state === 'draft') return { state: 'not_yet' };
  if (wl.state === 'surprise') return { state: 'surprise' };
  return { state: 'published', updatedAt: wl.updatedAt, items };
}
