"use client";

import { Check, Circle } from "lucide-react";
import { equipmentOptions } from "@/data/equipment";
import { useKitchen } from "@/components/KitchenProvider";

export function EquipmentManager() {
  const { availableEquipment, toggleEquipment } = useKitchen();

  return (
    <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {equipmentOptions.map((equipment) => {
        const selected = availableEquipment.includes(equipment.id);

        return (
          <button
            key={equipment.id}
            type="button"
            onClick={() => toggleEquipment(equipment.id)}
            className="flex min-h-32 items-start gap-3 rounded-lg border border-steel-200 bg-white p-4 text-left shadow-soft transition hover:border-basil-500"
            aria-pressed={selected}
          >
            <span
              className={
                selected
                  ? "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-basil-700 text-white"
                  : "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-steel-100 text-steel-500"
              }
            >
              {selected ? <Check size={18} /> : <Circle size={18} />}
            </span>
            <span>
              <span className="block text-base font-semibold text-steel-900">
                {equipment.name}
              </span>
              <span className="mt-1 block text-sm leading-6 text-steel-500">
                {equipment.description}
              </span>
            </span>
          </button>
        );
      })}
    </section>
  );
}
