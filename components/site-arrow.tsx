import type { SVGProps } from "react";

type SiteArrowProps = Omit<SVGProps<SVGSVGElement>, "direction"> & {
  direction?: "right" | "down";
  size?: number;
};

export function SiteArrow({ direction = "right", size = 16, ...props }: SiteArrowProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"
      aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M5 4 L21 12 L5 20 Z" transform={direction === "down" ? "rotate(90 12 12)" : undefined}/>
    </svg>
  );
}
