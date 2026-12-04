"use client";

import { MotionConfig } from "motion/react";

/**
 * Landing-page motion defaults: with "reduce motion" turned on in the OS,
 * motion skips transform animations (opacity fades still run, briefly).
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </MotionConfig>
  );
}

/** Elements marked .js-reveal start hidden for their entrance; without JS, show them as-is. */
export function NoScriptReveal() {
  return (
    <noscript>
      <style>{`.js-reveal{opacity:1!important;transform:none!important}`}</style>
    </noscript>
  );
}
