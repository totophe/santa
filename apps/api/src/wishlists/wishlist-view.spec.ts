import { toItemDto, toWishlistView, type ItemDto } from './wishlist-view';

// The shared view of a list is what other participants (and the giver, through
// the reveal response) receive: it must carry exactly these keys and nothing else.

const updatedAt = new Date('2026-12-01T10:00:00Z');
const item: ItemDto = {
  id: 'item-1',
  text: 'Scarf',
  url: 'https://example.test/scarf',
  price: '20 €',
  note: 'Blue',
  addedAt: updatedAt,
};

describe('toWishlistView', () => {
  it('shows nothing of a missing list', () => {
    expect(toWishlistView(null, [])).toEqual({ state: 'not_yet' });
  });

  it('shows nothing of a draft, even with items', () => {
    const view = toWishlistView({ state: 'draft', updatedAt }, [item]);
    expect(view).toEqual({ state: 'not_yet' });
  });

  it('shows no items for "Surprise me!"', () => {
    const view = toWishlistView({ state: 'surprise', updatedAt }, [item]);
    expect(view).toEqual({ state: 'surprise' });
  });

  it('shows a published list with exactly state, updatedAt and items', () => {
    const view = toWishlistView({ state: 'published', updatedAt }, [item]);
    expect(Object.keys(view).sort()).toEqual(['items', 'state', 'updatedAt']);
    expect(view).toEqual({ state: 'published', updatedAt, items: [item] });
  });
});

describe('toItemDto', () => {
  it('keeps only the public item fields', () => {
    const row = {
      ...item,
      createdAt: updatedAt,
      wishlistId: 'wl-1',
      position: 3,
      participantId: 'p-1',
    } as unknown as Parameters<typeof toItemDto>[0];
    expect(Object.keys(toItemDto(row)).sort()).toEqual(['addedAt', 'id', 'note', 'price', 'text', 'url']);
  });
});
