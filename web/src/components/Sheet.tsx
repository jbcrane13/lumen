import { useEffect, useId, useRef, type ReactNode } from "react";
import { cx } from "../util";

export interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  /** Leading header action, usually a plain "Cancel" Button. */
  leading?: ReactNode;
  /** Trailing header action, usually a plain "Done" Button. */
  trailing?: ReactNode;
  /** glass: a partial-height sheet over content (thick glass). Default: opaque surface. */
  glass?: boolean;
  children: ReactNode;
  className?: string;
}

/**
 * A modal sheet built on the native <dialog>: focus is trapped, Escape and a
 * click on the scrim close it, and focus returns to the opener afterwards.
 * Bottom-attached on phones, centred from 768px.
 */
export function Sheet({ open, onClose, title, leading, trailing, glass, children, className }: SheetProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className={cx("lm-sheet", glass && "lm-sheet--glass", className)}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        // A click on the ::backdrop targets the dialog itself but lands outside its box.
        if (e.target !== e.currentTarget) return;
        const r = e.currentTarget.getBoundingClientRect();
        const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        if (!inside) onClose();
      }}
    >
      <div className="lm-grabber" aria-hidden />
      <div className="lm-sheet-head">
        <div>{leading}</div>
        <h2 id={titleId} className="lm-sheet-title">
          {title}
        </h2>
        <div>{trailing}</div>
      </div>
      {children}
    </dialog>
  );
}
