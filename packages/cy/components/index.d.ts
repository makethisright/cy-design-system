// cy components — types as documentation. Global: window.Cy. Requires React 18.

/** Action trigger. Label text is set in display caps automatically. */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = accent fill (one per view); secondary = outlined (default); ghost = no border; danger = alert fill. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  /** 's' tightens padding for toolbars and table rows; 'xs' is for StatusBar. */
  size?: 'm' | 's' | 'xs';
  /** Optional mono marking shown before the label, e.g. "F1" or "04". */
  code?: string;
  children: React.ReactNode;
}

/** Labelled single-line text input with hint and error. */
export interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Field name, rendered as a mono caps marking. Required. */
  label: string;
  /** Optional right-aligned marking: a unit, ID or constraint ("MAX 32"). */
  code?: string;
  /** Help text under the input, in the sans face. */
  hint?: string;
  /** Error message. Turns the field to alert state and is prefixed "ALERT /". */
  error?: string;
  /** Render a textarea instead of an input. */
  multiline?: boolean;
  /** Textarea rows when multiline. Default 4. */
  rows?: number;
}

export interface TabItem { value: string; label: string; }
/** Horizontal tab list (role=tablist) with arrow-key navigation. Renders tabs only; the consumer renders the panel. */
export interface TabsProps {
  items: TabItem[];
  /** Controlled value. Omit to let Tabs manage selection from defaultValue. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Show zero-padded index numbers before labels. Default true. */
  indexed?: boolean;
  /** Accessible name for the tab list. */
  label?: string;
}

/** Content container: surface ground, display title, mono marking code. Pass bar or tone for the flush header-bar layout. */
export interface PanelProps {
  title?: string;
  /** Marking in the header's right corner (or in the header bar when bar/tone is set), e.g. "SEC-04 / LOWER". */
  code?: string;
  /** Replace the box border with corner crop brackets. Do not combine with bar or tone. */
  bracketed?: boolean;
  /** Accent leading edge: the one selected/active panel in a group. */
  active?: boolean;
  /** Flush mono header bar and line-strong border. */
  bar?: boolean;
  /** Header-bar colour tone (implies bar). Non-neutral tones display a status word so colour is never used alone. */
  tone?: 'neutral' | 'accent' | 'info' | 'caution' | 'alert';
  /** Overrides the header-bar status word (defaults to OK / INFO / CAUTION / ALERT for non-neutral tones). */
  status?: string;
  /** Adds a close button (×) to the right of the header bar. */
  onClose?: () => void;
  /** Optional footer slot (e.g. compact action buttons) when using the header-bar layout. */
  footer?: React.ReactNode;
  children?: React.ReactNode;
}

/** Short status marking. Non-neutral tones default to a word so state never relies on colour alone. */
export interface BadgeProps {
  tone?: 'neutral' | 'accent' | 'alert' | 'caution' | 'info';
  /** Leading status dot (the one radius-pill use besides the loader). */
  dot?: boolean;
  /** Text; defaults to ALERT / CAUTION / INFO for those tones. */
  children?: React.ReactNode;
}

/** Labelled numeric readout in tabular mono. */
export interface ReadoutProps {
  label: string;
  /** Pre-formatted, zero-padded value: "0412.88", "00:14:32". */
  value: string;
  unit?: string;
  /** Signed change, e.g. "+12" or "-3.5%". Up = accent-text, down = alert-text, plus an arrow glyph. */
  delta?: string;
}

/** Capsule loader: three stepping accent pills plus a tracked caption. role=status. */
export interface LoaderProps {
  /** Caption; default "Syncing". Pass "" to hide (then give the surrounding region an accessible name). */
  label?: string;
}

/** Pixel-glyph loader: a 17×17 mirrored cell glyph that morphs from mask to mask with an outward wave, flashing accent as the wavefront passes. */
export interface GlyphLoaderProps {
  /** Caption; default "Syncing". Pass "" to hide (then give the surrounding region an accessible name). */
  label?: string;
  /** Cell pitch in px; default 6. The canvas is 25 cells square: the 17-cell grid plus a 4-cell halo for strays. */
  pitch?: number;
  /** Masks to cycle through in order, each 17 strings of 17 chars ("#" on, "." off), mirror-symmetric. Default: the three built-in glyphs. See the README's authoring rule. */
  masks?: string[][];
  className?: string;
}

/** 3×3 grid loader: cells grow into place one by one, flash together, then switch off in the same order. role=status. */
export interface GridLoaderProps {
  /** Caption; default "Syncing". Pass "" to hide (then give the surrounding region an accessible name). */
  label?: string;
  /** Cell size in px; default 10. The gap is 0.4 of it, so the default grid is 38px square. */
  cell?: number;
  className?: string;
}

/** One turn in a conversation. Assistant name is marked in brand-text; user turns sit in a surface box. */
export interface MessageProps {
  role?: 'user' | 'assistant';
  /** Display name; defaults to "You" / "Assistant". Rendered as a mono caps marking. */
  name?: string;
  /** Timestamp text, e.g. "14:02". */
  time?: string;
  /** Extra marking, e.g. a model or run ID. */
  meta?: string;
  /** Rendered markdown: paragraphs, lists, inline <code>, links, and CodeBlock / ToolCall / Thinking children. */
  children: React.ReactNode;
}

/** Collapsible reasoning trace (<details>). Closed by default; dashed border marks it as secondary. */
export interface ThinkingProps {
  /** While true, label reads "Thinking" with stepping pills; otherwise "Thought". */
  streaming?: boolean;
  /** Elapsed time marking, e.g. "12S". */
  duration?: string;
  defaultOpen?: boolean;
  children?: React.ReactNode;
}

/** One tool invocation: name, one-line summary, status word, expandable input/output. */
export interface ToolCallProps {
  /** Tool identifier, shown as-is in mono (not uppercased). */
  name: string;
  /** One-line human summary of the arguments, e.g. a path or query. Truncates. */
  summary?: string;
  status?: 'running' | 'ok' | 'error';
  duration?: string;
  /** Arguments; objects are pretty-printed as JSON. */
  input?: unknown;
  /** Result or error text; objects are pretty-printed as JSON. */
  output?: unknown;
  defaultOpen?: boolean;
}

/** Fenced code with language label, optional filename, copy button and light built-in highlighting. */
export interface CodeBlockProps {
  code: string;
  /** Language label; also picks comment syntax for the highlighter. "text" disables highlighting. */
  language?: string;
  filename?: string;
  /** Default: on when the block has more than 3 lines. */
  lineNumbers?: boolean;
  /** 1-based line numbers to mark with an accent-text leading edge. */
  highlightLines?: number[];
  /** Default true. */
  copyable?: boolean;
}

/** Chat input: auto-growing textarea, tool slot, send/stop. Enter sends, Shift+Enter adds a line. */
export interface ComposerProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Called with the text on Enter or Send. Uncontrolled composers clear themselves afterwards. */
  onSubmit?: (value: string) => void;
  placeholder?: string;
  /** Accessible name; default "Message". */
  label?: string;
  /** Left side of the bottom bar: attach buttons, a model Menu, etc. */
  tools?: React.ReactNode;
  /** While a reply is generating: shows Stop instead of Send. */
  busy?: boolean;
  onStop?: () => void;
  /** Shows a character counter in place of the key hint; over the limit blocks sending. */
  maxLength?: number;
  submitLabel?: string;
  disabled?: boolean;
}

/** One status-bar reading: label, optional meter bar, value. */
export interface MetricProps {
  label: string;
  value: string;
  /** 0–100; draws a 48px meter between label and value. */
  percent?: number;
  tone?: 'accent' | 'alert' | 'caution';
}

/** Thin bar of segments split by hairlines; left and right groups. Left segments that don't fit collapse into a "+N" popover. */
export interface StatusBarProps {
  /** Readings, in priority order: when space runs out, segments drop from the END into a "+N" overflow popover. */
  left?: React.ReactNode[];
  /** Controls. Never collapse; keep them few. */
  right?: React.ReactNode[];
  label?: string;
  /** Where the "+N" popover opens: 'top' (default, for bars at the bottom of a view) or 'bottom'. */
  overflowPlacement?: 'top' | 'bottom';
}

export interface MenuItem { value?: string; label?: string; code?: string; danger?: boolean; disabled?: boolean; divider?: boolean; }
/** Button-triggered dropdown (role=menu). Pass value to make it a single-choice picker with a check mark. */
export interface MenuProps {
  items: MenuItem[];
  /** Trigger text. Defaults to the selected item's label when value is set. */
  label?: string;
  value?: string;
  onSelect?: (value: string) => void;
  /** Open upward (status bars, composers at the bottom of the screen). */
  placement?: 'bottom' | 'top';
  align?: 'left' | 'right';
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'm' | 's' | 'xs';
  code?: string;
  defaultOpen?: boolean;
}

/** Joins inputs, addons, buttons and menus edge to edge into one control. */
export interface InputGroupProps { label?: string; children: React.ReactNode; }
/** Bare input with the Field frame and no label; for use inside InputGroup (label the group or use aria-label). */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}
/** Static mono prefix/suffix inside an InputGroup: units, protocols, currency. */
export interface AddonProps { children: React.ReactNode; }

/** Flips a region to an accent ground with on-accent ink by remapping colour tokens locally. One hero moment per screen. */
export interface AccentGroundProps { as?: string; className?: string; style?: React.CSSProperties; children?: React.ReactNode; }
/** Stacked heavy rules; with notch the middle third of each bar drops half a pitch. Decorative. */
export interface RuleStackProps { bars?: number; thickness?: number; gap?: number; notch?: boolean; }
/** Four plus-shaped corner marks around a focal element. Decorative frame. */
export interface RegistrationProps { inset?: string | number; children?: React.ReactNode; }
/** Ruler tick strip with optional heavy blocks. Decorative. */
export interface TickStripProps { count?: number; height?: number; heavy?: number[]; }
export interface SequenceLine { label: string; status?: 'ok' | 'fail' | 'wait' | null; value?: string; sub?: boolean; }
/** Terminal-style LABEL . . . STATUS log with tag and footer. */
export interface SequenceLogProps { lines: SequenceLine[]; tag?: string; footer?: string; }
/** Colon-coded display-caps header with boxed chips. */
export interface SlugProps { segments: string[]; chips?: (string | { text: string; solid?: boolean })[]; }

/** Square checkbox with label and hint. onChange receives the new checked state. */
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label?: string;
  hint?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface SelectOption { value: string; label: string; code?: string; disabled?: boolean; }
/** Form dropdown (combobox + listbox). With label it uses the Field frame. */
export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  label?: string;
  code?: string;
  hint?: string;
  error?: string;
  placeholder?: string;
  placement?: 'bottom' | 'top';
  disabled?: boolean;
  /** Stretch to container width. Default true. */
  block?: boolean;
  /** Required when there is no label. */
  'aria-label'?: string;
}

export interface ComboValue { option?: string; text?: string; checked?: boolean; }
/** Scope Select + text input + optional Checkbox flag + optional action, as one labelled control. */
export interface ComboInputProps {
  options: SelectOption[];
  value?: ComboValue;
  defaultValue?: ComboValue;
  onChange?: (value: ComboValue) => void;
  onSubmit?: (value: ComboValue) => void;
  label?: string;
  code?: string;
  placeholder?: string;
  /** Checkbox label; omit for no checkbox. */
  checkbox?: string;
  actionLabel?: string;
  actionVariant?: 'primary' | 'secondary';
  hint?: string;
  error?: string;
  selectLabel?: string;
  selectPlaceholder?: string;
}

/** Blocking dialog with focus trap, Esc/scrim close and focus return. */
export interface ModalProps {
  open: boolean;
  onClose?: () => void;
  title: string;
  code?: string;
  footer?: React.ReactNode;
  size?: 's' | 'm' | 'l';
  tone?: 'default' | 'danger';
  /** Esc, scrim click and the close button. Default true. */
  dismissible?: boolean;
  /** Corner crop marks. Default true. */
  marks?: boolean;
  /** Render into document.body. Default true. */
  portal?: boolean;
  children?: React.ReactNode;
}

/** Styles plain HTML children: headings, lists, links, code, quotes, tables. Takes any HTML attribute, so rendered markdown can come in through dangerouslySetInnerHTML. */
export interface ProseProps extends React.HTMLAttributes<HTMLElement> {
  /** Element to render. Default 'div'. */
  as?: 'div' | 'article' | 'section' | 'main';
}

/** Section heading, directly inside Prose. */
export interface HeadingProps {
  /** Default 2. */
  level?: 2 | 3;
  /** Anchor id. Adds a permalink that shows on hover and focus. */
  id?: string;
  children: React.ReactNode;
}

export interface PageLink { label: string; href: string; }

/** Page title with breadcrumbs, lead and metadata. */
export interface PageHeadProps {
  title: string;
  crumbs?: { label: string; href?: string }[];
  /** One or two sentences under the title. */
  lead?: React.ReactNode;
  meta?: { label: string; value: React.ReactNode }[];
  /** Set the block on the accent ground. */
  accent?: boolean;
  /** 'article' sets a larger title. Default 'docs'. */
  size?: 'docs' | 'article';
  className?: string;
}

/** Aside that interrupts the text. */
export interface NoticeProps {
  /** Sets the rule and the word together. Default 'note'. */
  tone?: 'note' | 'info' | 'caution' | 'alert' | 'hazard';
  /** Replaces the tone's word. */
  label?: string;
  /** One or two sentences. */
  children: React.ReactNode;
  className?: string;
}

export interface TableColumn { key: string; label: string; width?: string; /** Set the cells in mono. */ code?: boolean; }
/** Reference table. The first column is the row header. */
export interface TableProps {
  columns: TableColumn[];
  rows: Record<string, React.ReactNode>[];
  /** Accessible name. */
  label?: string;
  className?: string;
}

export interface Param { name: string; type?: string; description: React.ReactNode; required?: boolean; default?: string; }
/** Parameters, props or flags with a description each. */
export interface ParamListProps { items: Param[]; className?: string; }

/** Framed picture, diagram or example with a caption. */
export interface FigureProps {
  /** Marking before the caption, e.g. "FIG-01". */
  code?: string;
  caption?: React.ReactNode;
  /** Optional single-hue media treatment: 'duotone' maps tones onto the theme's brand/accent hue; 'dither' adds an ordered 3px dot-matrix overlay. */
  treatment?: 'duotone' | 'dither';
  children: React.ReactNode;
  className?: string;
}

/** Note marker and its note, placed inline after the sentence it belongs to. */
export interface SidenoteProps {
  /** Number shown in the marker. */
  n: number;
  /** Default 'note-<n>'. */
  id?: string;
  /** Inline content only: the note sits inside a paragraph. */
  children: React.ReactNode;
}

/** Previous and next page. */
export interface PagerProps { prev?: PageLink; next?: PageLink; label?: string; className?: string; }

/** Site navigation in labelled groups. */
export interface NavTreeProps {
  groups: { label: string; items: PageLink[] }[];
  /** href of the current page. */
  current?: string;
  id?: string;
  label?: string;
  className?: string;
}

/** Sections of the current page. */
export interface PageTocProps {
  items: (PageLink & { /** Third-level heading. */ sub?: boolean })[];
  /** href of the section in view. */
  current?: string;
  label?: string;
  className?: string;
}

/** Decorative strip at the page edge: the name, the name as bars, and the page's place in its section. */
export interface EdgeRailProps {
  name: string;
  /** This page's place, counted from 1. */
  index?: number;
  /** Pages in the section. Omit for no cells. */
  count?: number;
  className?: string;
}

/** Page footer in the style of a boot screen. Always dark. */
export interface SiteFootProps {
  /** Left half, usually a TextMark. */
  mark?: React.ReactNode;
  /** Right half: a SequenceLog and closing lines. */
  children?: React.ReactNode;
  className?: string;
}

/** An SVG drawn in characters, spelling out the phrases. */
export interface TextMarkProps {
  /** URL of the SVG, same origin or a data: URI. It needs a width and a height. Only its shape counts, not its colours. */
  src: string;
  /** Typed one after another through the shape, over and over. Letters and digits only; the rest is dropped. */
  phrases: string[];
  /** Accessible name. */
  label: string;
  /** Characters per line. Default 52. The number of lines follows from the SVG's proportions. */
  columns?: number;
  className?: string;
}

export type IconName =
  | 'arrow-right' | 'arrow-left' | 'arrow-up' | 'arrow-down'
  | 'chevron-right' | 'chevron-down' | 'plus' | 'close' | 'check'
  | 'search' | 'copy' | 'external' | 'folder' | 'grid' | 'layers'
  | 'lock' | 'unlock' | 'settings' | 'eye' | 'clock' | 'shield'
  | 'terminal' | 'trash' | 'alert' | 'caution' | 'info' | 'crosshair';
export const ICONS: IconName[];
/** Geometric 24×24 stroke icon with 45° chamfered corners and sharp status frames. */
export interface IconProps {
  name: IconName;
  /** Rendered width and height in px. Default 16. */
  size?: number;
  /** Accessible name. Omit when decorative (sets aria-hidden). */
  label?: string;
  className?: string;
}

/** Square-cornered two-state switch (role=switch). */
export interface ToggleProps {
  label?: string;
  code?: string;
  hint?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean, event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  /** Vertical tile mode with mono label above a solid indicator block. */
  compact?: boolean;
  onLabel?: string;
  offLabel?: string;
  id?: string;
  className?: string;
}

export interface RadioOption { value: string; label: string; code?: string; hint?: string; disabled?: boolean; }
/** Single-choice radio group in list or compact tile layout. */
export interface RadioGroupProps {
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  label?: string;
  code?: string;
  hint?: string;
  error?: string;
  variant?: 'list' | 'tiles';
  name?: string;
  disabled?: boolean;
  className?: string;
}

export interface MeterSegment { label: string; value: number; series?: 1 | 2 | 3 | 4; }
/** Quantitative meter (role=meter): single horizontal bar, multi-series chart bar, or vertical column. */
export interface MeterProps {
  label?: string;
  value?: number;
  max?: number;
  display?: string;
  tone?: 'neutral' | 'accent' | 'info' | 'caution' | 'alert';
  threshold?: number;
  segments?: MeterSegment[];
  orientation?: 'horizontal' | 'vertical';
  /** Column height in px when orientation is 'vertical'. Default 120. */
  height?: number;
  className?: string;
}

/** Resource/category tile with top code bar, centered content, and bottom label/count. */
export interface SlotProps {
  label?: string;
  code?: string;
  count?: string | number;
  tone?: 'neutral' | 'accent' | 'info' | 'caution' | 'alert';
  selected?: boolean;
  /** Render a bare + crosshair placeholder instead of a framed tile. */
  empty?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
  className?: string;
}
/** Grid of Slot tiles with optional trailing empty + crosshair placeholders. */
export interface SlotGridProps {
  columns?: number;
  /** Minimum column width in px when columns is omitted. Default 128. */
  minWidth?: number;
  /** Number of trailing empty + crosshair slots. */
  empty?: number;
  label?: string;
  children?: React.ReactNode;
  className?: string;
}

export interface StepItem { id?: string; code?: string; label: string; meta?: string; status?: 'done' | 'active' | 'pending'; }
/** Connected square-node progression track. */
export interface StepperProps {
  steps: StepItem[];
  active?: number;
  onSelect?: (index: number) => void;
  label?: string;
  className?: string;
}
