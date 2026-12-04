import { ViewTransition, type ReactNode } from "react";

/**
 * Route-level transition: the outgoing page dissolves and the incoming one
 * settles in (see `.page` in globals.css). Must wrap content in each page —
 * layouts persist across navigations, so enter/exit never fire there.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
