export type EquipmentId =
  | "oven"
  | "air-fryer"
  | "microwave"
  | "stove"
  | "blender"
  | "rice-cooker"
  | "slow-cooker"
  | "cast-iron-skillet"
  | "stainless-steel-skillet"
  | "dutch-oven";

export interface Ingredient {
  id: string;
  name: string;
}

export interface Equipment {
  id: EquipmentId;
  name: string;
  description: string;
}

export interface RecipeIngredient {
  name: string;
  amount: string;
  optional?: boolean;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  prepMinutes: number;
  cookMinutes: number;
  servings: number;
  difficulty: "Easy" | "Medium" | "Hard";
  requiredEquipment: EquipmentId[];
  ingredients: RecipeIngredient[];
  steps: string[];
  tags: string[];
}

export interface RecipeMatch {
  recipe: Recipe;
  ingredientMatchPercentage: number;
  matchedIngredients: string[];
  missingIngredients: string[];
}
