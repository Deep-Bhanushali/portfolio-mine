"use client";

import { ReactNode } from "react";
import { CursorTracker } from "./CursorTracker";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <>
      <CursorTracker />
      {children}
    </>
  );
}
