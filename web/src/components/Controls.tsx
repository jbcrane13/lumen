import {
  forwardRef,
  useId,
  useRef,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cx } from "../util";
import { Search, XCircle } from "../icons";

/* ---------- Toggle ---------- */

export interface ToggleProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Visible label. Without one, pass aria-label. */
  label?: ReactNode;
  /** Stretch to the row's width with the switch trailing (use inside ListRow-like layouts). */
  block?: boolean;
}

/** An on/off switch (role="switch"). Space and Enter toggle it. */
export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(function Toggle(
  { checked, onChange, label, block, className, disabled, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      className={cx("lm-toggle", block && "lm-toggle--block", className)}
      onClick={() => onChange(!checked)}
      {...rest}
    >
      {label != null && <span>{label}</span>}
      <span className="lm-switch" aria-hidden />
    </button>
  );
});

/* ---------- Segmented control ---------- */

export interface SegmentedOption<T extends string> {
  value: T;
  label: ReactNode;
}

export interface SegmentedControlProps<T extends string> {
  options: ReadonlyArray<SegmentedOption<T>>;
  value: T;
  onChange: (value: T) => void;
  /** Accessible name for the group, e.g. "Range". */
  "aria-label": string;
  block?: boolean;
  className?: string;
}

/** 2–5 mutually exclusive options (role="radiogroup"); arrow keys move the selection. */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  block,
  className,
  "aria-label": ariaLabel,
}: SegmentedControlProps<T>) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const index = Math.max(0, options.findIndex((o) => o.value === value));

  function onKeyDown(e: KeyboardEvent) {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  }

  return (
    <div role="radiogroup" aria-label={ariaLabel} className={cx("lm-seg", block && "lm-seg--block", className)} onKeyDown={onKeyDown}>
      {options.map((o, i) => (
        <button
          key={o.value}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          role="radio"
          aria-checked={i === index}
          tabIndex={i === index ? 0 : -1}
          className="lm-seg-item"
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/* ---------- Search field ---------- */

export interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "type"> {
  value: string;
  onChange: (value: string) => void;
  /** glass: floating over content (toolbars, tab bars). fill: inside opaque content. */
  appearance?: "glass" | "fill";
  /** Accessible label; defaults to the placeholder. */
  label?: string;
}

/** A capsule search input with a clear button. */
export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  { value, onChange, appearance = "glass", label, placeholder = "Search", className, ...rest },
  ref,
) {
  const id = useId();
  return (
    <div className={cx("lm-search", appearance === "glass" ? "lm-glass" : "lm-search--fill", className)}>
      <Search />
      <label htmlFor={id} className="lm-visually-hidden">
        {label ?? placeholder}
      </label>
      <input
        ref={ref}
        id={id}
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        {...rest}
      />
      {value && (
        <button type="button" className="lm-search-clear" aria-label="Clear search" onClick={() => onChange("")}>
          <XCircle />
        </button>
      )}
    </div>
  );
});
