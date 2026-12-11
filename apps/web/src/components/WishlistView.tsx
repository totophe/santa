import { useEffect, useState } from 'react';
import { api, type WishlistItem, type WishlistView as View } from '../api';
import { useI18n } from '../i18n';

/** Only http(s) links are clickable: the API stores the URL as free text. */
export function safeUrl(url: string | null): string | null {
  if (!url) return null;
  const u = url.trim();
  return /^https?:\/\//i.test(u) ? u : null;
}

export function WishlistItems({ items }: { items: WishlistItem[] }) {
  return (
    <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
      {items.map((it) => {
        const href = safeUrl(it.url);
        return (
          <li key={it.id} style={{ borderBottom: '1px solid var(--line)', paddingBottom: 6, overflowWrap: 'anywhere' }}>
            <div>
              {href ? <a href={href} target="_blank" rel="noopener noreferrer">{it.text}</a> : it.text}
              {it.price ? <span className="muted"> · {it.price}</span> : null}
            </div>
            {it.note && <div className="muted" style={{ fontSize: 13 }}>{it.note}</div>}
            {!href && it.url && <div className="muted" style={{ fontSize: 13 }}>{it.url}</div>}
          </li>
        );
      })}
    </ul>
  );
}

/** Someone else's list, as the API shows it. */
export function WishlistDisplay({ view }: { view: View }) {
  const { t } = useI18n();
  if (view.state === 'surprise') return <p className="muted">✨ {t('wishlist.their_surprise')}</p>;
  if (view.state !== 'published') return <p className="muted">{t('wishlist.their_not_yet')}</p>;
  if (!view.items.length) return <p className="muted">{t('wishlist.their_empty')}</p>;
  return <WishlistItems items={view.items} />;
}

/** Another participant's list, fetched on mount (Lists tab). */
export function WishlistView({ editionId, participantId }: { editionId: string; participantId: string }) {
  const { t } = useI18n();
  const [view, setView] = useState<View | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    setView(null);
    setFailed(false);
    api.wishlistOf(editionId, participantId).then(
      (v) => { if (live) setView(v); },
      () => { if (live) setFailed(true); },
    );
    return () => { live = false; };
  }, [editionId, participantId]);

  if (failed) return <p className="error">{t('wishlist.load_failed')}</p>;
  if (!view) return <p className="muted">{t('web.loading')}</p>;
  return <WishlistDisplay view={view} />;
}
