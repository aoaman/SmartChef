"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState
} from "react";
import type { ReactNode } from "react";
import type { EquipmentId } from "@/types";

interface KitchenContextValue {
  pantryIngredients: string[];
  availableEquipment: EquipmentId[];
  addIngredient: (ingredient: string) => void;
  removeIngredient: (ingredient: string) => void;
  toggleEquipment: (equipment: EquipmentId) => void;
}

const KitchenContext = createContext<KitchenContextValue | null>(null);

const defaultPantry = ["pasta", "tomato", "garlic", "olive oil", "egg", "spinach"];
const defaultEquipment: EquipmentId[] = ["stove", "microwave", "blender"];

const normalize = (value: string) => value.trim().toLowerCase();

export function KitchenProvider({ children }: { children: ReactNode }) {
  const [pantryIngredients, setPantryIngredients] = useState(defaultPantry);
  const [availableEquipment, setAvailableEquipment] = useState(defaultEquipment);

  const addIngredient = useCallback((ingredient: string) => {
    const nextIngredient = normalize(ingredient);

    if (!nextIngredient) {
      return;
    }

    setPantryIngredients((current) =>
      current.some((item) => normalize(item) === nextIngredient)
        ? current
        : [...current, nextIngredient]
    );
  }, []);

  const removeIngredient = useCallback((ingredient: string) => {
    setPantryIngredients((current) =>
      current.filter((item) => normalize(item) !== normalize(ingredient))
    );
  }, []);

  const toggleEquipment = useCallback((equipment: EquipmentId) => {
    setAvailableEquipment((current) =>
      current.includes(equipment)
        ? current.filter((item) => item !== equipment)
        : [...current, equipment]
    );
  }, []);

  const value = useMemo(
    () => ({
      pantryIngredients,
      availableEquipment,
      addIngredient,
      removeIngredient,
      toggleEquipment
    }),
    [
      pantryIngredients,
      availableEquipment,
      addIngredient,
      removeIngredient,
      toggleEquipment
    ]
  );

  return (
    <KitchenContext.Provider value={value}>{children}</KitchenContext.Provider>
  );
}

export function useKitchen() {
  const context = useContext(KitchenContext);

  if (!context) {
    throw new Error("useKitchen must be used inside KitchenProvider");
  }

  return context;
}
