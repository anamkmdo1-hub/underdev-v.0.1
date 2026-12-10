import { useTwilight } from '@salla.sa/twilight-theme-engine/providers';
import { Link } from '@salla.sa/twilight-theme-engine/common';

const HEX = /^#[0-9a-f]{3,8}$/i;
const color = (v: unknown, fallback: string) => (typeof v === 'string' && HEX.test(v) ? v : fallback);

/** Thin promo strip above the header, driven by the `layan_announce_*` settings. */
export function AnnouncementBar() {
  const { theme } = useTwilight();
  const s = (theme?.settings ?? {}) as Record<string, unknown>;
  const text = typeof s.layan_announce_text === 'string' ? s.layan_announce_text.trim() : '';
  if (s.layan_announce_enabled !== true || !text) return null;

  const url = typeof s.layan_announce_url === 'string' ? s.layan_announce_url.trim() : '';
  const style = {
    backgroundColor: color(s.layan_announce_bg, '#7c5cff'),
    color: color(s.layan_announce_color, '#ffffff'),
  };

  return (
    <div className="layan-announce" style={style} role="region" aria-label={text}>
      {url ? (
        <Link to={url} className="layan-announce__text layan-announce__text--link">
          {text}
        </Link>
      ) : (
        <span className="layan-announce__text">{text}</span>
      )}
    </div>
  );
}
