"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export type PremiumSelectOption = {
  label: string;
  value: string;
};

type PremiumSelectProps = {
  name: string;
  label?: string;
  options: PremiumSelectOption[];
  defaultValue?: string;
  value?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  onChange?: (value: string) => void;
};

export function PremiumSelect({
  name,
  label,
  options,
  defaultValue,
  value,
  placeholder = "Select option",
  disabled = false,
  className,
  onChange,
}: PremiumSelectProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue || "");

  const selectedValue = value ?? internalValue;

  const selectedOption = useMemo(() => {
    return options.find((option) => option.value === selectedValue);
  }, [options, selectedValue]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (!wrapperRef.current) return;

      if (!wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  function handleSelect(nextValue: string) {
    if (value === undefined) {
      setInternalValue(nextValue);
    }

    onChange?.(nextValue);
    setOpen(false);
  }

  return (
    <div ref={wrapperRef} className={cn("relative", className)}>
      {label ? (
        <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
          {label}
        </span>
      ) : null}

      <input type="hidden" name={name} value={selectedValue} />

      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((current) => !current)}
        className={cn(
          "flex h-12 w-full items-center justify-between border border-[var(--retail-line)] bg-white px-4 text-left text-sm font-black text-[var(--retail-black)] transition",
          "hover:border-[var(--retail-black)]",
          "focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--retail-gold)]",
          disabled && "cursor-not-allowed opacity-50",
          open && "border-[var(--retail-black)]"
        )}
      >
        <span
          className={cn(
            "truncate",
            !selectedOption && "text-[var(--retail-muted)]"
          )}
        >
          {selectedOption?.label || placeholder}
        </span>

        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-[var(--retail-muted)] transition",
            open && "rotate-180 text-[var(--retail-gold)]"
          )}
        />
      </button>

      {open ? (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-[90] border border-[var(--retail-black)] bg-white shadow-none">
          <div className="max-h-[260px] overflow-y-auto p-1">
            {options.map((option) => {
              const active = option.value === selectedValue;

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleSelect(option.value)}
                  className={cn(
                    "flex min-h-11 w-full items-center justify-between gap-4 px-3 text-left text-sm font-black transition",
                    active
                      ? "bg-[var(--retail-charcoal)] text-white"
                      : "bg-white text-[var(--retail-black)] hover:bg-[#efeeeb]"
                  )}
                >
                  <span>{option.label}</span>

                  {active ? (
                    <Check className="h-4 w-4 text-[var(--retail-gold)]" />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}