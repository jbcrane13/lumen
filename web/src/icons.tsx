import type { SVGProps } from "react";

/** Small stroke icons Lumen needs internally. For app icons use an icon set such as lucide-react. */
function base(props: SVGProps<SVGSVGElement>) {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
    className: "lm-icon",
    ...props,
  };
}

export const ChevronRight = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base({ className: "lm-icon lm-icon--sm", ...p })}><path d="m9 6 6 6-6 6" /></svg>
);
export const Search = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base({ className: "lm-icon lm-icon--sm", ...p })}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>
);
export const XCircle = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base({ className: "lm-icon lm-icon--sm", ...p })}><circle cx="12" cy="12" r="9" /><path d="m9 9 6 6M15 9l-6 6" /></svg>
);
export const CheckCircle = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base({ className: "lm-icon lm-icon--sm", ...p })}><circle cx="12" cy="12" r="9" /><path d="m8 12.5 2.7 2.7L16.5 9.5" /></svg>
);
export const Warning = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base({ className: "lm-icon lm-icon--sm", ...p })}><path d="M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4.5M12 17h.01" /></svg>
);
export const XOctagon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base({ className: "lm-icon lm-icon--sm", ...p })}><path d="M8.2 2.5h7.6l5.7 5.7v7.6l-5.7 5.7H8.2l-5.7-5.7V8.2Z" /><path d="m9 9 6 6M15 9l-6 6" /></svg>
);
