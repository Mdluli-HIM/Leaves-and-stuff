"use client";

import { FormEvent } from "react";
import { Save, UserRound } from "lucide-react";
import { PremiumSelect } from "@/components/ui/premium-select";
import { useUpdateAccountProfile } from "@/hooks/use-account";
import { AccountUser, CustomerProfile } from "@/types/account";

type ProfileFormProps = {
  account: {
    user: AccountUser;
    profile: CustomerProfile | null;
  };
};

export function ProfileForm({ account }: ProfileFormProps) {
  const updateProfile = useUpdateAccountProfile();

  const fullName = `${account.user.firstName ?? ""} ${
    account.user.lastName ?? ""
  }`.trim();

  const initialDisplayName = account.profile?.displayName || fullName;
  const initialPhone =
    account.profile?.defaultPhone || account.user.phone || "";
  const initialContactMethod =
    account.profile?.preferredContactMethod || "WHATSAPP";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    await updateProfile.mutateAsync({
      displayName: String(formData.get("displayName") || "").trim(),
      defaultPhone: String(formData.get("defaultPhone") || "").trim(),
      marketingOptIn: formData.get("marketingOptIn") === "on",
      preferredContactMethod: String(
        formData.get("preferredContactMethod") || "WHATSAPP",
      ),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="premium-card p-5 md:p-7">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[var(--retail-line)] bg-[#efeeeb]">
          <UserRound className="h-6 w-6 text-[var(--retail-gold)]" />
        </div>

        <div>
          <p className="premium-eyebrow">Personal details</p>

          <h2 className="mt-3 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
            Account identity.
          </h2>

          <p className="mt-4 max-w-[620px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
            Keep your contact details accurate so delivery and order updates
            reach you.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-4">
        <label>
          <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
            Display name
          </span>

          <input
            name="displayName"
            defaultValue={initialDisplayName}
            className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
            required
          />
        </label>

        <label>
          <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
            Phone
          </span>

          <input
            name="defaultPhone"
            defaultValue={initialPhone}
            className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
            required
          />
        </label>

        <label>
          <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
            Preferred contact method
          </span>

          <PremiumSelect
            name="preferredContactMethod"
            defaultValue={initialContactMethod}
            options={[
              { label: "WhatsApp", value: "WHATSAPP" },
              { label: "SMS", value: "SMS" },
              { label: "Email", value: "EMAIL" },
            ]}
          />
        </label>

        <label className="flex items-center justify-between gap-4 border border-[var(--retail-line)] p-4">
          <div>
            <p className="text-sm font-black">Marketing opt-in</p>
            <p className="mt-1 text-xs font-bold text-[var(--retail-muted)]">
              Receive product drops, deals and store updates.
            </p>
          </div>

          <input
            name="marketingOptIn"
            type="checkbox"
            defaultChecked={account.profile?.marketingOptIn ?? false}
            className="h-5 w-5 accent-[var(--retail-gold)]"
          />
        </label>
      </div>

      {updateProfile.isSuccess ? (
        <p className="mt-4 border border-green-200 bg-green-50 px-4 py-3 text-sm font-bold text-green-700">
          Profile updated.
        </p>
      ) : null}

      {updateProfile.isError ? (
        <p className="mt-4 border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
          Profile could not be updated.
        </p>
      ) : null}

      <button
        disabled={updateProfile.isPending}
        className="premium-button-dark mt-5 flex h-14 items-center gap-2 px-6 text-sm disabled:opacity-50"
      >
        <Save className="h-4 w-4" />
        {updateProfile.isPending ? "Saving..." : "Save profile"}
      </button>
    </form>
  );
}
