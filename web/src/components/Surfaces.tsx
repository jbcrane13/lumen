import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../util";
import { CheckCircle, Warning, XOctagon } from "../icons";

export interface GlassProps extends HTMLAttributes<HTMLDivElement> {
  /** regular: bars, floating controls. thick: panels that hold text. */
  thickness?: "regular" | "thick";
}

/** The Liquid Glass stand-in for custom floating chrome. Never put it on content. */
export function Glass({ thickness = "regular", className, ...rest }: GlassProps) {
  return <div className={cx("lm-glass", thickness === "thick" && "lm-glass--thick", className)} {...rest} />;
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Lift slightly on hover (desktop, clickable cards only). */
  hover?: boolean;
}

/** An opaque `surface` card with radius-l corners and space-4 padding. */
export function Card({ hover, className, ...rest }: CardProps) {
  return <div className={cx("lm-card", hover && "lm-card--hover", className)} {...rest} />;
}

export type Status = "success" | "warning" | "danger";
const STATUS_ICON = { success: CheckCircle, warning: Warning, danger: XOctagon };

/** Status text that always carries its symbol, so colour is never the only signal. */
export function StatusLabel({ status, children, className }: { status: Status; children: ReactNode; className?: string }) {
  const Icon = STATUS_ICON[status];
  return (
    <span className={cx("lm-status", `lm-status--${status}`, className)}>
      <Icon />
      {children}
    </span>
  );
}

/** An accent tile for a list row's leading icon. Pass a 18px icon as children. */
export function SettingsIcon({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cx("lm-tile", className)} aria-hidden>
      {children}
    </span>
  );
}
