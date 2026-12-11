import { siteConfig } from '../config';
import type { Lang } from '../i18n/ui';

export function formatPrice(value: number, lang: Lang): string {
  const locale = lang === 'pt' ? 'pt-PT' : 'en-IE';
  const hasCents = !Number.isInteger(value);
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: siteConfig.currency,
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  }).format(value);
}

export function formatPriceRange(
  minimum: number,
  maximum: number,
  lang: Lang,
): string {
  if (minimum === maximum) {
    return formatPrice(minimum, lang);
  }
  return `${formatPrice(minimum, lang)} – ${formatPrice(maximum, lang)}`;
}
