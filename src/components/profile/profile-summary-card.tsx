"use client";

import { LogOut, Mail, Phone, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { AccountProfile } from "@/types/account";
import { useAuthStore } from "@/store/auth-store";
import { useCartStore } from "@/store/cart-store";

export function ProfileSummaryCard({ account }: { account: AccountProfile }) {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);
  const resetCartPreview = useCartStore((state) => state.resetCartPreview);

  const name =
    account.profile?.displayName ||
    `${account.user.firstName ?? ""} ${account.user.lastName ?? ""}`.trim();

  function handleLogout() {
    logout();
    resetCartPreview();
    router.push("/");
  }

  return (
    <aside className="h-fit rounded-[34px] bg-[var(--surface)] p-6 lg:sticky lg:top-28">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--yellow)]">
        <UserRound className="h-9 w-9" />
      </div>

      <h2 className="mt-5 text-[38px] font-black leading-[0.9] tracking-[-0.07em]">
        {name || "Customer"}
      </h2>

      <p className="mt-3 text-sm font-bold text-[var(--text-muted)]">
        Customer account
      </p>

      <div className="mt-7 space-y-3">
        <div className="flex items-center gap-3 rounded-[22px] bg-[var(--app-bg-soft)] p-4">
          <Mail className="h-5 w-5 text-[var(--olive-dark)]" />
          <p className="min-w-0 truncate text-sm font-black">
            {account.user.email}
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-[22px] bg-[var(--app-bg-soft)] p-4">
          <Phone className="h-5 w-5 text-[var(--olive-dark)]" />
          <p className="min-w-0 truncate text-sm font-black">
            {account.profile?.defaultPhone || account.user.phone || "No phone"}
          </p>
        </div>
      </div>

      <button
        onClick={handleLogout}
        className="mt-7 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#263020] text-base font-black text-[var(--cream)]"
      >
        <LogOut className="h-5 w-5" />
        Logout
      </button>
    </aside>
  );
}
