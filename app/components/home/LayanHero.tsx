import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';

export interface LayanHeroProps {
  data: {
    image?: string;
    title?: string;
    description?: string;
    btn_label?: string;
    btn_url?: string;
    align?: unknown;
    height?: unknown;
    overlay_color?: string;
    overlay_strength?: number | string;
    in_container?: boolean;
    [key: string]: unknown;
  };
}

/** Dropdown settings arrive as a string or as `[{ value }]`. */
function pick<T extends string>(raw: unknown, allowed: readonly T[], fallback: T): T {
  const first = Array.isArray(raw) ? raw[0] : raw;
  const value =
    typeof first === 'string' ? first : (first as { value?: string } | undefined)?.value;
  return (allowed as readonly string[]).includes(value ?? '') ? (value as T) : fallback;
}

const HEX = /^#[0-9a-f]{3,8}$/i;

/** Layan hero: a full-width image with an adjustable colour overlay, text and one button. */
export const LayanHero = memo(function LayanHero({ data }: LayanHeroProps) {
  const align = pick(data.align, ['start', 'center', 'end'] as const, 'start');
  const height = pick(data.height, ['sm', 'md', 'lg'] as const, 'md');
  const overlay = HEX.test(data.overlay_color ?? '') ? (data.overlay_color as string) : '#1c1240';
  const strength = Math.min(90, Math.max(0, Number(data.overlay_strength ?? 45) || 0));

  if (!data.image && !data.title) return null;

  const body = (
    <section
      className={`layan-hero layan-hero--${align} layan-hero--${height}${data.in_container ? ' layan-hero--boxed' : ''}`}
      style={data.image ? { backgroundImage: `url(${data.image})` } : undefined}
    >
      <div
        className="layan-hero__overlay"
        style={{ backgroundColor: overlay, opacity: strength / 100 }}
        aria-hidden="true"
      />
      <div className="layan-hero__content">
        {data.title && <h2 className="layan-hero__title">{data.title}</h2>}
        {data.description && <p className="layan-hero__desc">{data.description}</p>}
        {data.btn_label && data.btn_url && (
          <Link to={data.btn_url} className="layan-hero__btn">
            {data.btn_label}
          </Link>
        )}
      </div>
    </section>
  );

  return data.in_container ? <div className="container">{body}</div> : body;
});
