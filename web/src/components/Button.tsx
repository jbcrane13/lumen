import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../util";

export type ButtonVariant = "prominent" | "glass" | "bordered" | "plain";

interface CommonProps {
  /** prominent: the one primary action (accent glass). glass: secondary over content. bordered: secondary on opaque surfaces. plain: tertiary / link. */
  variant?: ButtonVariant;
  /** large: full-width 50px bottom-pinned action. compact: 28px desktop toolbar size. */
  size?: "regular" | "large" | "compact";
  destructive?: boolean;
  /** Leading icon. With iconOnly, the only content: pass aria-label too. */
  icon?: ReactNode;
  iconOnly?: boolean;
  children?: ReactNode;
}

export type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>;
export type LinkButtonProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

function classes({ variant = "glass", size = "regular", destructive, iconOnly }: CommonProps, extra?: string) {
  return cx(
    "lm-btn",
    `lm-btn--${variant}`,
    variant === "glass" && "lm-glass",
    size !== "regular" && `lm-btn--${size}`,
    destructive && "lm-btn--destructive",
    iconOnly && "lm-btn--icon",
    extra,
  );
}

/** A capsule button. Use one `prominent` per screen. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant, size, destructive, icon, iconOnly, children, className, type = "button", ...rest },
  ref,
) {
  return (
    <button ref={ref} type={type} className={classes({ variant, size, destructive, iconOnly }, className)} {...rest}>
      {icon}
      {!iconOnly && children}
    </button>
  );
});

/** A Lumen button that navigates: same looks as Button, rendered as <a>. */
export const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(function LinkButton(
  { variant, size, destructive, icon, iconOnly, children, className, ...rest },
  ref,
) {
  return (
    <a ref={ref} className={classes({ variant, size, destructive, iconOnly }, className)} {...rest}>
      {icon}
      {!iconOnly && children}
    </a>
  );
});
