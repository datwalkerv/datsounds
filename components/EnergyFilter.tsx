"use client";

import { EnergyLevel } from "@/types/track";
import { cn, energyLabel } from "@/lib/utils";

const ENERGY_LEVELS: EnergyLevel[] = ["low", "medium", "variable", "high"];

interface EnergyFilterProps {
  value: EnergyLevel | "all";
  onChange: (value: EnergyLevel | "all") => void;
}

export function EnergyFilter({ value, onChange }: EnergyFilterProps) {
  const options: Array<{ label: string; value: EnergyLevel | "all" }> = [
    { label: "All", value: "all" },
    ...ENERGY_LEVELS.map((l) => ({ label: energyLabel(l), value: l })),
  ];

  return (
    <div className="flex items-center gap-2 px-6 py-3 border-b">
      <span className="text-xs text-muted-foreground mr-1">Energy</span>
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={cn(
            "px-3 py-1 text-xs rounded-full border transition-colors",
            value === opt.value
              ? "bg-primary text-primary-foreground border-transparent shadow-card"
              : "text-muted-foreground hover:border-foreground/15 hover:text-foreground"
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
