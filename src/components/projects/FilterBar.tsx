"use client";

import { cn } from "@/lib/utils";
import { services, type ServiceTag } from "@/data/services";

const filters = services.map((s) => ({ label: s.title, tag: s.tag }));

interface Props {
  active: ServiceTag | null;
  onChange: (tag: ServiceTag | null) => void;
}

export default function FilterBar({ active, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      <button
        onClick={() => onChange(null)}
        aria-pressed={active === null}
        className={cn(
          "font-body text-[11px] tracking-[1.5px] uppercase px-5 py-2.5 border transition-all duration-300",
          active === null
            ? "bg-brown text-white border-brown"
            : "bg-transparent text-brown/60 border-brown/20 hover:border-brown/50"
        )}
      >
        All
      </button>
      {filters.map((f) => (
        <button
          key={f.tag}
          onClick={() => onChange(active === f.tag ? null : f.tag)}
          aria-pressed={active === f.tag}
          className={cn(
            "font-body text-[11px] tracking-[1.5px] uppercase px-5 py-2.5 border transition-all duration-300",
            active === f.tag
              ? "bg-brown text-white border-brown"
              : "bg-transparent text-brown/60 border-brown/20 hover:border-brown/50"
          )}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
