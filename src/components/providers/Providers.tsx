"use client";

import { DemoModalProvider } from "./DemoModalProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return <DemoModalProvider>{children}</DemoModalProvider>;
}
