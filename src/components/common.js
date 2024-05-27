export const MAIN_BG = "bg-zinc-900";
export const EDITOR_BG = "bg-zinc-800";

export const HOVER_BG_ZINC_800 = "hover:bg-zinc-800";
export const HOVER_BG_ZINC_900 = "hover:bg-zinc-900";
export const BG_ZINC_600 = "bg-zinc-600";
export const BG_ZINC_700 = "bg-zinc-700";

export const TEXT_ACCENT_COLOR = "text-purple-400";
export const HOVER_TEXT_PURPLE_400 = "hover:text-purple-400";
export const HOVER_TEXT_PURPLE_600 = "hover:text-purple-600";
export const HOVER_TEXT_RED_600 = "hover:text-red-600";
export const HOVER_ACCENT_COLOR = "bg-purple-400";
export const BG_ACCENT_COLOR_1 = "bg-purple-500";
export const HOVER_BG_PURPLE_700 = "hover:bg-purple-700";
export const BG_ACCENT_COLOR_2 = "bg-purple-300";

export const BG_ACCENT_COLOR_1_HEX = "#A855F7";

export const MAIN_TXT_COLOR = "text-zinc-300";

export const BTN_CLS = "border rounded px-2 py-1 w-full";

export const MAIN_BORDER_COLOR = "border-zinc-700";

export const ROUND_BORDER_COLOR = `rounded border ${MAIN_BORDER_COLOR}`;

/* Accent colors */
// text-red-400

/* Font Sizes Schemes */
/* used in studio.grapes.js : 14px, 12.25px*/
export const TEXT_XS = "text-xs"; //12.5px
export const TEXT_S = "text-sm"; //14px
export const TEXT_BASE = "text-base"; //16px

export const TEXT_XS_REM = "0.781rem"; //12.5px
export const TEXT_S_REM = "0.875rem"; //14px
export const TEXT_BASE_REM = "1rem"; //16px

/**
 * Combines multiple input values into a single string, separated by a space.
 * @param {...any} inputs - The input values to be combined.
 * @returns {string} - The combined string.
 */
export function cx(...inputs) {
  const inp = Array.isArray(inputs[0]) ? inputs[0] : [...inputs];
  return inp.filter(Boolean).join(" ");
}
