import { Clock, CookingPot, Users } from "lucide-react";
import { equipmentOptions } from "@/data/equipment";
import type { RecipeMatch } from "@/types";

const equipmentNameById = new Map(
  equipmentOptions.map((equipment) => [equipment.id, equipment.name])
);

export function RecipeCard({ match }: { match: RecipeMatch }) {
  const { recipe, ingredientMatchPercentage, matchedIngredients, missingIngredients } =
    match;
  const totalMinutes = recipe.prepMinutes + recipe.cookMinutes;

  return (
    <article className="flex h-full flex-col rounded-lg border border-steel-200 bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-basil-700">
            {ingredientMatchPercentage}% pantry match
          </p>
          <h2 className="mt-1 text-xl font-semibold text-steel-900">
            {recipe.title}
          </h2>
        </div>
        <span className="rounded-md bg-tomato-100 px-2.5 py-1 text-xs font-semibold text-tomato-700">
          {recipe.difficulty}
        </span>
      </div>

      <p className="mt-3 text-sm leading-6 text-steel-500">{recipe.description}</p>

      <div className="mt-4 grid grid-cols-3 gap-2 text-sm text-steel-500">
        <span className="flex items-center gap-1.5">
          <Clock size={16} aria-hidden="true" />
          {totalMinutes}m
        </span>
        <span className="flex items-center gap-1.5">
          <Users size={16} aria-hidden="true" />
          {recipe.servings}
        </span>
        <span className="flex items-center gap-1.5">
          <CookingPot size={16} aria-hidden="true" />
          {recipe.requiredEquipment.length}
        </span>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-steel-100">
        <div
          className="h-full rounded-full bg-basil-700"
          style={{ width: `${ingredientMatchPercentage}%` }}
        />
      </div>

      <div className="mt-4 grid gap-3 text-sm">
        <div>
          <h3 className="font-semibold text-steel-900">Equipment</h3>
          <p className="mt-1 text-steel-500">
            {recipe.requiredEquipment
              .map((equipment) => equipmentNameById.get(equipment))
              .join(", ")}
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-steel-900">Matched</h3>
          <p className="mt-1 text-steel-500">
            {matchedIngredients.length > 0
              ? matchedIngredients.join(", ")
              : "No required ingredients yet"}
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-steel-900">Missing</h3>
          <p className="mt-1 text-steel-500">
            {missingIngredients.length > 0
              ? missingIngredients.join(", ")
              : "Ready to cook"}
          </p>
        </div>
      </div>

      <div className="mt-auto pt-4">
        <div className="flex flex-wrap gap-2">
          {recipe.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-steel-100 px-2 py-1 text-xs font-medium text-steel-500"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
