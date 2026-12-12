import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  // Delay in steps of 90ms, for staggering items in a row.
  step?: number;
};

// Fades its content up the first time it scrolls into view. The observing is done by the small script in the root layout,
// which starts as soon as the HTML is parsed, so content never waits on React to load before it can appear.
export function Reveal({ children, className = "", step = 0 }: RevealProps) {
  return (
    // The layout script adds data-shown before React hydrates; suppressHydrationWarning tells React to keep it.
    <div
      className={`reveal ${className}`}
      style={step ? { transitionDelay: `${step * 90}ms` } : undefined}
      suppressHydrationWarning
    >
      {children}
    </div>
  );
}
