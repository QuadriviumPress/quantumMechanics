/**
 * Palette shared with `scripts/figures/figstyle.py`, so a live animation and
 * its static-figure fallback read as the same figure family.
 *
 * @type {Object<string, string>}
 */
export const COLORS = {
  blue: '#1769aa',
  red: '#b33a3a',
  green: '#2e7d5b',
  purple: '#6a4c93',
  orange: '#d97706',
  gray: '#555555',
  light: '#c9d6e0'
};

/** @type {Array<string>} Series color order, matching `figstyle.CYCLE`. */
export const CYCLE = [ COLORS.blue, COLORS.red, COLORS.green, COLORS.purple, COLORS.orange ];

export const ROLES = { primary: COLORS.blue };
export const WIDTH = { primary: 1.8, guide: 0.6 };
