import type { EquipmentId, Recipe, RecipeMatch } from "@/types";

const normalize = (value: string) => value.trim().toLowerCase();

const requiredRecipeIngredients = (recipe: Recipe) =>
  recipe.ingredients.filter((ingredient) => !ingredient.optional);

export function recipeHasAvailableEquipment(
  recipe: Recipe,
  availableEquipment: EquipmentId[]
) {
  const available = new Set(availableEquipment);
  return recipe.requiredEquipment.every((equipment) => available.has(equipment));
}

export function getRecipeMatch(
  recipe: Recipe,
  pantryIngredients: string[]
): RecipeMatch {
  const pantry = new Set(pantryIngredients.map(normalize));
  const requiredIngredients = requiredRecipeIngredients(recipe);
  const matchedIngredients = requiredIngredients
    .filter((ingredient) => pantry.has(normalize(ingredient.name)))
    .map((ingredient) => ingredient.name);
  const missingIngredients = requiredIngredients
    .filter((ingredient) => !pantry.has(normalize(ingredient.name)))
    .map((ingredient) => ingredient.name);
  const ingredientMatchPercentage =
    requiredIngredients.length === 0
      ? 100
      : Math.round((matchedIngredients.length / requiredIngredients.length) * 100);

  return {
    recipe,
    ingredientMatchPercentage,
    matchedIngredients,
    missingIngredients
  };
}

export function rankMatchingRecipes(
  recipes: Recipe[],
  pantryIngredients: string[],
  availableEquipment: EquipmentId[]
) {
  return recipes
    .filter((recipe) => recipeHasAvailableEquipment(recipe, availableEquipment))
    .map((recipe) => getRecipeMatch(recipe, pantryIngredients))
    .sort((a, b) => {
      if (b.ingredientMatchPercentage !== a.ingredientMatchPercentage) {
        return b.ingredientMatchPercentage - a.ingredientMatchPercentage;
      }

      const aTotalMinutes = a.recipe.cookMinutes + a.recipe.prepMinutes;
      const bTotalMinutes = b.recipe.cookMinutes + b.recipe.prepMinutes;

      return aTotalMinutes - bTotalMinutes;
    });
}
