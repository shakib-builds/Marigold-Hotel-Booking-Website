import type { ReactNode } from "react";

/** Re-mounts on every navigation, so each page fades in gently (off when the user prefers reduced motion). */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-in">{children}</div>;
}
