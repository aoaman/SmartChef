"use client";

import Link from "next/link";
import { mockRecipes } from "@/data/mockRecipes";
import { rankMatchingRecipes } from "@/lib/matching";
import { useKitchen } from "@/components/KitchenProvider";
import { RecipeCard } from "@/components/RecipeCard";

export function RecipeGrid() {
  const { pantryIngredients, availableEquipment } = useKitchen();
  const recipeMatches = rankMatchingRecipes(
    mockRecipes,
    pantryIngredients,
    availableEquipment
  );

  if (recipeMatches.length === 0) {
    return (
      <section className="rounded-lg border border-steel-200 bg-white p-6 text-center shadow-soft">
        <h2 className="text-xl font-semibold text-steel-900">No equipment matches yet</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-steel-500">
          Add more kitchen tools to see recipes that your setup can support.
        </p>
        <Link
          href="/equipment"
          className="mt-5 inline-flex rounded-md bg-basil-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-basil-900"
        >
          Update equipment
        </Link>
      </section>
    );
  }

  return (
    <section>
      <div className="mb-4 flex flex-col gap-2 rounded-lg border border-steel-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-steel-500">
          Showing {recipeMatches.length} recipe
          {recipeMatches.length === 1 ? "" : "s"} your equipment can make.
        </p>
        <p className="text-sm font-semibold text-basil-700">
          Ranked by pantry match
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {recipeMatches.map((match) => (
          <RecipeCard key={match.recipe.id} match={match} />
        ))}
      </div>
    </section>
  );
}
