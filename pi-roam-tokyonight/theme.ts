// Tokyo Night (Night) as values for Pi Roam's colour tokens. Hex values are folke/tokyonight.nvim's palette.
// Tokens that only point at another token (icons, checkboxes, sliders) are left out: they follow by themselves.

const c = {
	bg: "#1a1b26",
	bgDark: "#16161e",
	bgHighlight: "#292e42",
	fg: "#c0caf5",
	fgDark: "#a9b1d6",
	fgMuted: "#9aa5ce",
	gutter: "#3b4261",
	comment: "#565f89",
	dark5: "#737aa2",
	blue: "#7aa2f7",
	blue0: "#3d59a1",
	blue1: "#2ac3de",
	blue5: "#89ddff",
	cyan: "#7dcfff",
	green: "#9ece6a",
	green1: "#73daca",
	green2: "#41a6b5",
	magenta: "#bb9af7",
	purple: "#9d7cd8",
	orange: "#ff9e64",
	red: "#f7768e",
	red1: "#db4b4b",
	yellow: "#e0af68",
} as const;

/** `color` at `percent` over the background, as tokyonight's own `blend_bg`. */
const blend = (color: string, percent: number) => `color-mix(in srgb, ${color} ${percent}%, ${c.bg})`;
/** `color` moved `percent` towards white, for hover and press on bright fills. */
const lift = (color: string, percent: number) => `color-mix(in srgb, white ${percent}%, ${color})`;
const alpha = (color: string, percent: number) => `color-mix(in srgb, ${color} ${percent}%, transparent)`;

const states = (name: string, rest: string | undefined, hover: string, active: string) => ({
	...(rest === undefined ? {} : { [name]: rest }),
	[`${name}-hover`]: hover,
	[`${name}-active`]: active,
});
const bright = (name: string, color: string) => states(name, color, lift(color, 12), lift(color, 24));
const ghost = (name: string, color: string) => states(name, undefined, alpha(color, 8), alpha(color, 14));
const tint = (name: string, color: string, percent: number) =>
	states(name, blend(color, percent), blend(color, percent + 8), blend(color, percent + 16));

/** Token names without their `--semantic-color-` prefix. */
export const TOKENS: Readonly<Record<string, string>> = {
	"background-canvas": c.bg,
	"background-surface": c.bgDark,
	"background-activity": alpha(c.fg, 4),
	"background-skeleton": c.bgHighlight,
	"background-switch": c.dark5,
	"background-switch-knob": c.bgDark,

	...ghost("background-fill-ghost", c.blue),
	...ghost("background-fill-ghost-information", c.blue),
	...ghost("background-fill-ghost-negative", c.red),
	...ghost("background-fill-ghost-neutral", c.fg),
	...ghost("background-fill-ghost-positive", c.green),
	...ghost("background-fill-ghost-warning", c.yellow),

	...bright("background-fill-primary", c.blue),
	...bright("background-fill-primary-information", c.blue),
	...bright("background-fill-primary-negative", c.red),
	...bright("background-fill-primary-neutral", c.fgMuted),
	...bright("background-fill-primary-positive", c.green),
	...bright("background-fill-primary-warning", c.yellow),
	...bright("background-fill-selected", c.blue),
	...states("background-fill-inverse", c.fg, lift(c.fg, 25), c.fgDark),

	...states("background-fill-secondary", c.bgHighlight, "#323850", c.gutter),
	// bg_visual, diff.delete and diff.add, as in nvim.
	...tint("background-fill-secondary-information", c.blue0, 40),
	...tint("background-fill-secondary-negative", c.red1, 25),
	...tint("background-fill-secondary-positive", c.green2, 25),
	...tint("background-fill-secondary-warning", c.yellow, 18),

	"background-fill-data-viz-100": c.blue,
	"background-fill-data-viz-200": c.orange,
	"background-fill-data-viz-300": c.red,
	"background-fill-data-viz-400": c.green1,
	"background-fill-data-viz-500": c.green,
	"background-fill-data-viz-600": c.yellow,
	"background-fill-data-viz-700": c.magenta,
	"background-fill-data-viz-800": c.cyan,
	"background-fill-data-viz-900": c.purple,
	"background-fill-data-viz-1000": c.fgDark,

	"border-edge": alpha(c.fg, 12),
	"border-primary": c.dark5,
	"border-secondary": c.gutter,
	"border-information": c.blue,
	"border-negative": c.red,
	"border-positive": c.green,
	"border-warning": c.yellow,

	"focus-halo": alpha(c.blue, 50),
	"focus-halo-negative": alpha(c.red, 50),
	"focus-ring": c.blue,
	"focus-ring-negative": c.red,
	"focus-ring-positive": c.green,
	"focus-ring-warning": c.yellow,

	"icon-on-selected-fill": c.bgDark,
	"logo-earendil": c.fg,
	"logo-monochrome": c.fg,
	"logo-wordmark": c.fg,
	"logo-symbol-1": c.blue,
	"logo-symbol-2": c.red,
	"logo-symbol-3": c.yellow,
	"logo-symbol-4": c.cyan,

	"text-primary": c.fg,
	"text-secondary": c.fgMuted,
	"text-information": c.blue,
	"text-link": c.blue,
	"text-negative": c.red,
	"text-positive": c.green,
	"text-warning": c.yellow,
	"text-on-inverse-fill": c.bgDark,
	"text-on-primary-fill": c.bgDark,
	"text-on-secondary-fill": c.fg,
	"text-on-secondary-fill-information": c.cyan,
	"text-on-secondary-fill-negative": c.red,
	"text-on-secondary-fill-positive": c.green,
	"text-on-secondary-fill-warning": c.yellow,
	"text-message-sender-1": c.blue,
	"text-message-sender-2": c.red,
	"text-message-sender-3": c.green,
	"text-message-sender-4": c.magenta,
	"text-message-sender-5": c.cyan,
	"text-message-sender-6": c.yellow,

	"text-code": c.fg,
	"text-code-comment": c.comment,
	"text-code-function": c.blue,
	"text-code-keyword": c.magenta,
	"text-code-number": c.orange,
	"text-code-punctuation": c.blue5,
	"text-code-string": c.green,
	"text-code-type": c.blue1,
	"text-code-variable": c.fg,
};

/** Every theme but an explicit Light: System is dark here whatever the device says. */
const SCOPE = `:root:not([data-color-scheme="light"])`;

export const CSS = `${SCOPE} {
	color-scheme: dark;
${Object.entries(TOKENS)
	.map(([name, value]) => `	--semantic-color-${name}: ${value};`)
	.join("\n")}
	--semantic-shadow-popup: 2px 4px 16px 0px rgb(0 0 0 / 0.5);
	--semantic-shadow-sticky: 0px 4px 8px 0px rgb(0 0 0 / 0.15);
}
${SCOPE} ::selection {
	background-color: ${blend(c.blue0, 40)};
}`;

/** An adopted sheet comes after every linked one, so it wins over the brand's tokens of the same specificity. */
export const HEAD_SCRIPT = `(() => {
	const sheet = new CSSStyleSheet();
	sheet.replaceSync(${JSON.stringify(CSS)});
	document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
})();`;
