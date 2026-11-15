import type { HTMLAttributes, MouseEventHandler, ReactNode } from "react";
import { cx } from "../util";
import { ChevronRight } from "../icons";

/** A stack of inset-grouped sections with section spacing between them. */
export function List({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("lm-list", className)} {...rest} />;
}

export interface ListSectionProps {
  /** Small uppercase header (sentence case text; CSS uppercases it). */
  title?: ReactNode;
  /** A large prose heading instead of the small header. */
  heading?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** One opaque `surface` section with radius-l corners. Children should be ListRow. */
export function ListSection({ title, heading, footer, children, className }: ListSectionProps) {
  return (
    <section className={className}>
      {heading ? (
        <h2 className="lm-section-title lm-section-title--prose">{heading}</h2>
      ) : title ? (
        <h3 className="lm-section-title">{title}</h3>
      ) : null}
      <ul className="lm-section-body">{children}</ul>
      {footer && <p className="lm-section-footer">{footer}</p>}
    </section>
  );
}

export interface ListRowProps {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Trailing value in label-secondary ("On", "2 GB"). */
  value?: ReactNode;
  /** Leading icon, usually a SettingsIcon. */
  icon?: ReactNode;
  /** Trailing control (a Toggle). Replaces value and chevron. */
  accessory?: ReactNode;
  /** Makes the row a link with a chevron. */
  href?: string;
  /** Makes the row a button with a chevron. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Hide the chevron on a tappable row (actions such as "Sign Out"). */
  chevron?: boolean;
  destructive?: boolean;
  className?: string;
}

/** A 44px+ list row: title, optional subtitle, value, icon, or a trailing control. */
export function ListRow({ title, subtitle, value, icon, accessory, href, onClick, chevron, destructive, className }: ListRowProps) {
  const tappable = href != null || onClick != null;
  const showChevron = chevron ?? (tappable && !destructive);
  const classes = cx("lm-row", icon != null && "has-icon", destructive && "lm-row--destructive", className);
  const body = (
    <>
      {icon}
      <span className="lm-row-text">
        <span className="lm-row-title">{title}</span>
        {subtitle && <span className="lm-row-sub">{subtitle}</span>}
      </span>
      {accessory ?? (
        <>
          {value != null && <span className="lm-row-value">{value}</span>}
          {showChevron && <ChevronRight className="lm-icon lm-icon--sm lm-row-chev" />}
        </>
      )}
    </>
  );

  return (
    <li>
      {href != null ? (
        <a href={href} className={classes}>
          {body}
        </a>
      ) : onClick ? (
        <button type="button" onClick={onClick} className={classes}>
          {body}
        </button>
      ) : (
        <div className={classes}>{body}</div>
      )}
    </li>
  );
}
