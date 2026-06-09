"use client";

import { FormEvent, useState } from "react";
import { Plus, X } from "lucide-react";
import { useKitchen } from "@/components/KitchenProvider";

const suggestions = [
  "chicken thighs",
  "rice",
  "salmon",
  "banana",
  "yogurt",
  "lentils",
  "carrot",
  "onion",
  "cheddar"
];

export function PantryManager() {
  const [ingredient, setIngredient] = useState("");
  const { pantryIngredients, addIngredient, removeIngredient } = useKitchen();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    addIngredient(ingredient);
    setIngredient("");
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
      <section className="rounded-lg border border-steel-200 bg-white p-5 shadow-soft">
        <h2 className="text-lg font-semibold text-steel-900">Add ingredient</h2>
        <form className="mt-4 flex gap-2" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="ingredient">
            Ingredient
          </label>
          <input
            id="ingredient"
            value={ingredient}
            onChange={(event) => setIngredient(event.target.value)}
            placeholder="e.g. tomato"
            className="min-w-0 flex-1 rounded-md border border-steel-200 px-3 py-3 text-sm outline-none transition focus:border-basil-500 focus:ring-2 focus:ring-basil-100"
          />
          <button
            type="submit"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-basil-700 text-white transition hover:bg-basil-900"
            title="Add ingredient"
          >
            <Plus size={20} aria-hidden="true" />
            <span className="sr-only">Add ingredient</span>
          </button>
        </form>
        <div className="mt-5 flex flex-wrap gap-2">
          {suggestions.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => addIngredient(item)}
              className="rounded-md border border-steel-200 px-3 py-2 text-sm text-steel-700 transition hover:border-basil-500 hover:text-basil-700"
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-steel-200 bg-white p-5 shadow-soft">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-steel-900">Your pantry</h2>
          <span className="rounded-md bg-steel-100 px-2.5 py-1 text-sm font-semibold text-steel-700">
            {pantryIngredients.length}
          </span>
        </div>
        {pantryIngredients.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            {pantryIngredients.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 rounded-md border border-steel-200 bg-steel-50 px-3 py-2 text-sm font-medium text-steel-700"
              >
                {item}
                <button
                  type="button"
                  onClick={() => removeIngredient(item)}
                  className="rounded text-steel-500 transition hover:text-tomato-700"
                  title={`Remove ${item}`}
                >
                  <X size={16} aria-hidden="true" />
                  <span className="sr-only">Remove {item}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 rounded-md bg-steel-50 p-4 text-sm text-steel-500">
            Your pantry is empty. Add a few ingredients to start matching recipes.
          </p>
        )}
      </section>
    </div>
  );
}
