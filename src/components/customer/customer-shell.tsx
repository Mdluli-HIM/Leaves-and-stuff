"use client";

import { ReactNode } from "react";
import { CustomerNav } from "@/components/customer/customer-nav";

export function CustomerShell({ children }: { children: ReactNode }) {
  return (
    <main className="premium-page pb-24 lg:pb-0">
      <div className="premium-container">
        <CustomerNav />
        {children}
      </div>
    </main>
  );
}
