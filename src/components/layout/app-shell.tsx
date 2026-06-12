import { ReactNode } from "react";
import { BottomNav } from "./bottom-nav";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-[var(--app-bg-soft)] text-[var(--text-main)]">
      <div className="min-h-screen w-full bg-[var(--app-bg-soft)]">
        <div className="pb-28 md:pb-12">{children}</div>
      </div>

      <BottomNav />
    </main>
  );
}
