import type { HTMLAttributes, MouseEventHandler, ReactNode } from "react";
import { cx } from "../util";
import { Search } from "../icons";

/* ---------- Tab bar ---------- */

export interface TabItem<T extends string> {
  value: T;
  label: string;
  icon: ReactNode;
  /** Optional link; otherwise the tab is a button calling onChange. */
  href?: string;
}

export interface TabBarProps<T extends string> {
  tabs: ReadonlyArray<TabItem<T>>;
  value: T;
  onChange?: (value: T) => void;
  /** Adds the separate glass search disc to the right of the bar. */
  onSearch?: MouseEventHandler<HTMLButtonElement>;
  /** Render in the flow instead of fixed to the bottom of the viewport. */
  inline?: boolean;
  /** Show at every width. By default the tab bar hides from 768px, where a Sidebar takes over. */
  alwaysVisible?: boolean;
  "aria-label"?: string;
}

/** The floating glass tab bar for compact (phone-width) layouts. Use a Sidebar on wide screens. */
export function TabBar<T extends string>({ tabs, value, onChange, onSearch, inline, alwaysVisible, "aria-label": label = "Main" }: TabBarProps<T>) {
  return (
    <nav aria-label={label} className={cx("lm-tabbar-wrap", inline && "lm-tabbar-wrap--static", !alwaysVisible && "lm-tabbar-wrap--compact-only")}>
      <div className="lm-tabbar lm-glass">
        {tabs.map((t) => {
          const current = t.value === value ? ("page" as const) : undefined;
          return t.href ? (
            <a key={t.value} href={t.href} className="lm-tab" aria-current={current}>
              {t.icon}
              {t.label}
            </a>
          ) : (
            <button key={t.value} type="button" className="lm-tab" aria-current={current} onClick={() => onChange?.(t.value)}>
              {t.icon}
              {t.label}
            </button>
          );
        })}
      </div>
      {onSearch && (
        <button type="button" className="lm-tab-search lm-glass" aria-label="Search" onClick={onSearch}>
          <Search className="lm-icon" />
        </button>
      )}
    </nav>
  );
}

/* ---------- Toolbar ---------- */

export interface ToolbarProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  leading?: ReactNode;
  title?: ReactNode;
  trailing?: ReactNode;
}

/** A sticky top bar: leading controls, an inline title, trailing controls. Groups float on glass; the bar itself has no background. */
export function Toolbar({ leading, title, trailing, className, ...rest }: ToolbarProps) {
  return (
    <header className={cx("lm-toolbar", className)} {...rest}>
      <div>{leading}</div>
      {title && <div className="lm-toolbar-title">{title}</div>}
      <div>{trailing}</div>
    </header>
  );
}

/** Neighbouring toolbar items sharing one glass capsule. */
export function ToolbarGroup({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("lm-toolbar-group lm-glass", className)} {...rest} />;
}

export interface ToolbarItemProps {
  label: string;
  icon: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  tinted?: boolean;
}

/** An icon button inside a ToolbarGroup. `label` is its accessible name and tooltip. */
export function ToolbarItem({ label, icon, onClick, tinted }: ToolbarItemProps) {
  return (
    <button type="button" className={cx("lm-toolbar-item", tinted && "lm-toolbar-item--tinted")} aria-label={label} title={label} onClick={onClick}>
      {icon}
    </button>
  );
}

/** The large navigation title under a toolbar. */
export function LargeTitle({ children }: { children: ReactNode }) {
  return <h1 className="lm-large-title-bar">{children}</h1>;
}

/* ---------- Sidebar / split view ---------- */

/** Sidebar + detail layout on bg-window. Stacks below 768px. */
export function SplitView({ sidebar, children }: { sidebar: ReactNode; children: ReactNode }) {
  return (
    <div className="lm-split">
      {sidebar}
      <main className="lm-detail">{children}</main>
    </div>
  );
}

/** The floating thick-glass sidebar. Hidden below 768px unless alwaysVisible (pair it with a TabBar there). */
export function Sidebar({ children, alwaysVisible, "aria-label": label = "Sidebar" }: { children: ReactNode; alwaysVisible?: boolean; "aria-label"?: string }) {
  return (
    <nav aria-label={label} className={cx("lm-sidebar lm-glass lm-glass--thick", !alwaysVisible && "lm-sidebar--regular-only")}>
      {children}
    </nav>
  );
}

export function SidebarSection({ title, children }: { title?: ReactNode; children: ReactNode }) {
  return (
    <div>
      {title && <h2 className="lm-sidebar-head">{title}</h2>}
      <ul className="lm-sidebar-list">{children}</ul>
    </div>
  );
}

export interface SidebarItemProps {
  label: ReactNode;
  icon?: ReactNode;
  count?: number;
  selected?: boolean;
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

export function SidebarItem({ label, icon, count, selected, href, onClick }: SidebarItemProps) {
  const current = selected ? ("page" as const) : undefined;
  const body = (
    <>
      {icon}
      <span>{label}</span>
      {count != null && <span className="lm-sidebar-count">{count}</span>}
    </>
  );
  return (
    <li>
      {href ? (
        <a href={href} className="lm-sidebar-item" aria-current={current}>
          {body}
        </a>
      ) : (
        <button type="button" className="lm-sidebar-item" aria-current={current} onClick={onClick}>
          {body}
        </button>
      )}
    </li>
  );
}
