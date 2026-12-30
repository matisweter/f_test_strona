export const DEFAULT_COLOR = '#f97316'; // kolor zapasowy (hex)

export const safeColor = (value: string | null | undefined): string =>
  value && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value) ? value : DEFAULT_COLOR;

// Zwraca 6-cyfrowy hex z zerowym kryciem (dla gradientu od przezroczystości)
export const transparentOf = (hex: string): string => {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  return `#${full}00`;
};