"use client";

import { useState } from "react";
import {
  ChevronDown,
  CircleHelp,
  Info,
  PackageCheck,
  ShieldAlert,
  Sparkles,
  Truck,
} from "lucide-react";
import { Product } from "@/types/product";
import { cn } from "@/lib/cn";

type SectionId = "description" | "details" | "profile" | "delivery" | "faq";

type DetailRowProps = {
  label: string;
  value?: string | null;
};

function formatLabel(value?: string | null) {
  if (!value) return "Not specified";

  return value
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function DetailRow({ label, value }: DetailRowProps) {
  return (
    <div className="grid gap-2 border-b border-[var(--retail-line)] py-4 last:border-b-0 md:grid-cols-[180px_1fr]">
      <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
        {label}
      </p>

      <p className="text-sm font-black text-[var(--retail-black)]">
        {value || "Not specified"}
      </p>
    </div>
  );
}

export function ProductInformationAccordion({ product }: { product: Product }) {
  const [openSection, setOpenSection] = useState<SectionId>("description");

  const tags = product.tags ?? [];

  function toggleSection(sectionId: SectionId) {
    setOpenSection((current) =>
      current === sectionId ? "description" : sectionId,
    );
  }

  function renderSectionContent(sectionId: SectionId) {
    if (sectionId === "description") {
      return (
        <div className="space-y-5">
          {product.shortDescription ? (
            <p className="text-lg font-black leading-snug text-[var(--retail-black)]">
              {product.shortDescription}
            </p>
          ) : null}

          <p className="max-w-[920px] text-sm font-bold leading-relaxed text-[var(--retail-muted)] md:text-base">
            {product.description ||
              "This product is available from the Leaves N Stuff Medical catalogue. Review the product details, availability and fulfillment options before placing your order."}
          </p>
        </div>
      );
    }

    if (sectionId === "details") {
      return (
        <div className="border-t border-[var(--retail-line)]">
          <DetailRow label="SKU" value={product.sku} />
          <DetailRow
            label="Product type"
            value={formatLabel(product.productType)}
          />
          <DetailRow label="Category" value={product.category?.name} />
          <DetailRow label="Brand" value={product.brand} />
          <DetailRow label="Size" value={product.sizeLabel} />
          <DetailRow label="Strength" value={product.strengthLabel} />
          <DetailRow label="Strain type" value={product.strainType} />
          <DetailRow
            label="Availability"
            value={formatLabel(product.availability)}
          />
        </div>
      );
    }

    if (sectionId === "profile") {
      return (
        <div>
          <p className="max-w-[820px] text-sm font-bold leading-relaxed text-[var(--retail-muted)]">
            These are supplier-provided product profile notes. They describe
            characteristics such as product type, flavour, aroma or general
            profile and are not medical claims.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <article className="border border-[var(--retail-line)] bg-white p-5">
              <Sparkles className="h-5 w-5 text-[var(--retail-gold)]" />

              <p className="mt-5 text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                Strength
              </p>

              <p className="mt-2 text-lg font-black text-[var(--retail-black)]">
                {product.strengthLabel || "Not specified"}
              </p>
            </article>

            <article className="border border-[var(--retail-line)] bg-white p-5">
              <Info className="h-5 w-5 text-[var(--retail-gold)]" />

              <p className="mt-5 text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                Strain type
              </p>

              <p className="mt-2 text-lg font-black text-[var(--retail-black)]">
                {product.strainType || "Not specified"}
              </p>
            </article>

            <article className="border border-[var(--retail-line)] bg-white p-5">
              <PackageCheck className="h-5 w-5 text-[var(--retail-gold)]" />

              <p className="mt-5 text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                Size
              </p>

              <p className="mt-2 text-lg font-black text-[var(--retail-black)]">
                {product.sizeLabel || "Not specified"}
              </p>
            </article>
          </div>

          <div className="mt-6 border-t border-[var(--retail-line)] pt-6">
            <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              Product profile notes
            </p>

            {tags.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[var(--retail-line)] bg-white px-4 py-2 text-[11px] font-black uppercase tracking-[0.12em] text-[var(--retail-black)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm font-bold text-[var(--retail-muted)]">
                No additional product profile notes have been provided.
              </p>
            )}
          </div>
        </div>
      );
    }

    if (sectionId === "delivery") {
      return (
        <div className="grid gap-4 md:grid-cols-2">
          <article className="border border-[var(--retail-line)] bg-white p-5">
            <Truck className="h-6 w-6 text-[var(--retail-gold)]" />

            <p className="mt-6 text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              Delivery
            </p>

            <h3 className="mt-2 text-[28px] font-black leading-none tracking-[-0.06em] text-[var(--retail-black)]">
              {product.isDeliveryAllowed
                ? "Delivery available."
                : "Delivery unavailable."}
            </h3>

            <p className="mt-4 text-sm font-bold leading-relaxed text-[var(--retail-muted)]">
              {product.isDeliveryAllowed
                ? "Add the product to your cart, choose a saved delivery address and confirm your order. Payment can be confirmed at handover using the store’s supported payment method."
                : "This product is currently not available for delivery. Choose pickup where available."}
            </p>
          </article>

          <article className="border border-[var(--retail-line)] bg-white p-5">
            <PackageCheck className="h-6 w-6 text-[var(--retail-gold)]" />

            <p className="mt-6 text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              Pickup
            </p>

            <h3 className="mt-2 text-[28px] font-black leading-none tracking-[-0.06em] text-[var(--retail-black)]">
              {product.isPickupAllowed
                ? "Pickup available."
                : "Pickup unavailable."}
            </h3>

            <p className="mt-4 text-sm font-bold leading-relaxed text-[var(--retail-muted)]">
              {product.isPickupAllowed
                ? "Choose pickup during checkout. The store will prepare the order and update its status when it is ready for collection."
                : "This product is currently not available for store pickup."}
            </p>
          </article>
        </div>
      );
    }

    return (
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-6">
          <article>
            <h3 className="text-lg font-black text-[var(--retail-black)]">
              How does payment work?
            </h3>

            <p className="mt-2 text-sm font-bold leading-relaxed text-[var(--retail-muted)]">
              Complete your order online and use the payment method shown during
              checkout. For tap-on-delivery orders, the driver confirms payment
              when the order is handed over.
            </p>
          </article>

          <article>
            <h3 className="text-lg font-black text-[var(--retail-black)]">
              What happens if the product becomes unavailable?
            </h3>

            <p className="mt-2 text-sm font-bold leading-relaxed text-[var(--retail-muted)]">
              The store may contact you before fulfillment if stock changes or
              an item cannot be supplied.
            </p>
          </article>

          <article>
            <h3 className="text-lg font-black text-[var(--retail-black)]">
              Can I choose delivery or pickup?
            </h3>

            <p className="mt-2 text-sm font-bold leading-relaxed text-[var(--retail-muted)]">
              Fulfillment options depend on the product settings, your address
              and the store’s current delivery rules.
            </p>
          </article>
        </div>

        <aside className="border border-[var(--retail-charcoal)] bg-[var(--retail-charcoal)] p-6 text-white">
          <ShieldAlert className="h-7 w-7 text-[var(--retail-gold)]" />

          <p className="mt-8 text-[10px] font-black uppercase tracking-[0.16em] text-white/50">
            Responsible use
          </p>

          <h3 className="mt-3 text-[36px] font-black leading-[0.88] tracking-[-0.07em]">
            Use responsibly.
          </h3>

          <div className="mt-6 space-y-3 text-sm font-bold leading-relaxed text-white/60">
            <p>This product is intended for adults where legally permitted.</p>

            <p>Keep products securely stored and out of reach of children.</p>

            <p>
              Do not drive, operate machinery or perform unsafe activities while
              impaired.
            </p>

            <p>Product profile information is not medical advice.</p>
          </div>
        </aside>
      </div>
    );
  }

  const sections = [
    {
      id: "description" as const,
      label: "Description",
      icon: Info,
    },
    {
      id: "details" as const,
      label: "Product details",
      icon: PackageCheck,
    },
    {
      id: "profile" as const,
      label: "Product profile",
      icon: Sparkles,
    },
    {
      id: "delivery" as const,
      label: "Delivery & pickup",
      icon: Truck,
    },
    {
      id: "faq" as const,
      label: "FAQs & responsible use",
      icon: CircleHelp,
    },
  ];

  return (
    <section className="mt-12 border-t border-[var(--retail-line)]">
      {sections.map((section) => {
        const Icon = section.icon;
        const open = openSection === section.id;

        return (
          <article
            key={section.id}
            className="border-b border-[var(--retail-line)]"
          >
            <button
              type="button"
              onClick={() => toggleSection(section.id)}
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-5 py-5 text-left"
            >
              <span className="flex items-center gap-4">
                <Icon className="h-5 w-5 text-[var(--retail-gold)]" />

                <span className="text-sm font-black uppercase tracking-[0.12em] text-[var(--retail-black)]">
                  {section.label}
                </span>
              </span>

              <ChevronDown
                className={cn(
                  "h-5 w-5 text-[var(--retail-muted)] transition duration-300",
                  open && "rotate-180 text-[var(--retail-gold)]",
                )}
              />
            </button>

            {open ? (
              <div className="pb-8 pt-2">
                {renderSectionContent(section.id)}
              </div>
            ) : null}
          </article>
        );
      })}
    </section>
  );
}
