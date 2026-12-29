/**
 * Brand colour switch. The whole product reads its brand colour from the primitives in styles/bds-tokens.css
 * (--bds-brand-50 ... --bds-brand-700 and the --bds-brand-dark-* values). Setting them on the root element recolours buttons,
 * links, tabs, focus rings and tints together; clearing them goes back to the default blue defined in the stylesheet.
 */
export interface BrandPalette {
  /** Light tint: soft backgrounds. */
  50: string;
  /** Secondary tint: selected rows, chips. */
  100: string;
  /** Brand foreground, borders and the focus ring. */
  500: string;
  /** Solid fill: primary buttons, active tabs. Also the brand text colour. */
  600: string;
  /** Solid fill on hover. Also the strong brand text colour. */
  700: string;
  dark: { text: string; strong: string; fg: string; light: string; secondary: string };
}

const HEX = /^#[0-9a-fA-F]{6}$/;

const VARIABLES: Array<[string, (palette: BrandPalette) => string]> = [
  ['--bds-brand-50', (p) => p[50]],
  ['--bds-brand-100', (p) => p[100]],
  ['--bds-brand-500', (p) => p[500]],
  ['--bds-brand-600', (p) => p[600]],
  ['--bds-brand-700', (p) => p[700]],
  ['--bds-brand-dark-text', (p) => p.dark.text],
  ['--bds-brand-dark-strong', (p) => p.dark.strong],
  ['--bds-brand-dark-fg', (p) => p.dark.fg],
  ['--bds-brand-dark-light', (p) => p.dark.light],
  ['--bds-brand-dark-secondary', (p) => p.dark.secondary],
];

function isValid(palette: BrandPalette): boolean {
  return VARIABLES.every(([, pick]) => HEX.test(pick(palette)));
}

/** Applies a brand palette, or restores the default one when called with null. Returns false for an invalid palette. */
export function applyBrandPalette(palette: BrandPalette | null, root: HTMLElement = document.documentElement): boolean {
  if (palette === null) {
    VARIABLES.forEach(([name]) => root.style.removeProperty(name));
    return true;
  }
  if (!isValid(palette)) return false;
  VARIABLES.forEach(([name, pick]) => root.style.setProperty(name, pick(palette)));
  return true;
}
