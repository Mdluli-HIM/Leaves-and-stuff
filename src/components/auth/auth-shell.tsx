import Link from "next/link";
import { ReactNode } from "react";
import { Leaf, ShieldCheck, ShoppingBag, Truck } from "lucide-react";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[var(--app-bg-soft)]">
      <div className="grid min-h-screen lg:grid-cols-[minmax(0,1.1fr)_minmax(460px,0.8fr)]">
        <section className="hidden min-h-screen flex-col justify-between overflow-hidden bg-[var(--app-bg)] px-12 py-10 lg:flex xl:px-16 2xl:px-20">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-full bg-[var(--surface)] px-4 py-3 text-sm font-black text-[var(--text-main)] shadow-sm"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--yellow)]">
                <Leaf className="h-5 w-5" strokeWidth={2.6} />
              </span>
              Leaves N Stuff Medical
            </Link>

            <p className="rounded-full bg-[#263020] px-5 py-3 text-xs font-black uppercase tracking-[0.14em] text-[var(--cream)]">
              Johannesburg
            </p>
          </div>

          <div className="relative z-10 max-w-[760px]">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--cream)]/80">
              Mobile-first cannabis commerce
            </p>

            <h1 className="mt-5 max-w-[760px] text-[72px] font-black leading-[0.86] tracking-[-0.08em] text-[var(--cream)] xl:text-[92px] 2xl:text-[112px]">
              Premium cannabis, delivered with ease.
            </h1>

            <p className="mt-7 max-w-[560px] text-lg font-bold leading-snug text-[var(--cream)]/75 xl:text-xl">
              Shop available products, save your delivery address, and pay when
              your driver arrives with the tap machine.
            </p>

            <div className="mt-10 grid max-w-[760px] grid-cols-3 gap-4">
              <div className="rounded-[28px] bg-[var(--surface)] p-5">
                <Truck className="h-7 w-7 text-[var(--olive-dark)]" />
                <p className="mt-4 text-lg font-black leading-none tracking-[-0.04em]">
                  Same-day delivery
                </p>
              </div>

              <div className="rounded-[28px] bg-[var(--surface)] p-5">
                <ShoppingBag className="h-7 w-7 text-[var(--olive-dark)]" />
                <p className="mt-4 text-lg font-black leading-none tracking-[-0.04em]">
                  Live store stock
                </p>
              </div>

              <div className="rounded-[28px] bg-[var(--surface)] p-5">
                <ShieldCheck className="h-7 w-7 text-[var(--olive-dark)]" />
                <p className="mt-4 text-lg font-black leading-none tracking-[-0.04em]">
                  Tap on delivery
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -bottom-28 -right-28 h-80 w-80 rounded-full bg-[var(--yellow)]/40 blur-2xl" />
            <p className="relative text-sm font-black uppercase tracking-[0.14em] text-[var(--cream)]/70">
              Built for fast mobile checkout
            </p>
          </div>
        </section>

        <section className="flex min-h-screen items-center justify-center px-5 py-8 md:px-8 lg:px-12 xl:px-16">
          <div className="w-full max-w-[520px] rounded-[34px] bg-[var(--surface)] p-6 shadow-2xl md:p-8 lg:max-w-[620px] lg:rounded-[40px] lg:p-10">
            <Link
              href="/"
              className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--yellow)] text-[var(--text-main)] lg:hidden"
            >
              <Leaf className="h-7 w-7" strokeWidth={2.6} />
            </Link>

            <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--olive-dark)]">
              Leaves N Stuff Medical
            </p>

            <h1 className="mt-2 text-[48px] font-black leading-[0.9] tracking-[-0.08em] text-[var(--text-main)] md:text-[64px] lg:text-[76px]">
              {title}
            </h1>

            <p className="mt-4 max-w-[460px] text-sm font-bold leading-snug text-[var(--text-muted)] md:text-base">
              {subtitle}
            </p>

            <div className="mt-8">{children}</div>

            <div className="mt-7 text-center text-sm font-bold text-[var(--text-muted)]">
              {footer}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
