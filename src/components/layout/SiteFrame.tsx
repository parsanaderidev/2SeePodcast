import type { ReactNode } from "react";

export function SiteFrame({ children }: { children: ReactNode }) {
  return <div className="site-frame">{children}</div>;
}
