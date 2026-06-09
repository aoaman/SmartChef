import type { Recipe } from "@/types";

export const mockRecipes: Recipe[] = [
  {
    id: "garlic-tomato-pasta",
    title: "Garlic Tomato Pasta",
    description: "A bright weeknight pasta with pantry staples and a quick skillet sauce.",
    prepMinutes: 10,
    cookMinutes: 18,
    servings: 2,
    difficulty: "Easy",
    requiredEquipment: ["stove"],
    ingredients: [
      { name: "pasta", amount: "8 oz" },
      { name: "tomato", amount: "2 cups diced" },
      { name: "garlic", amount: "3 cloves" },
      { name: "olive oil", amount: "2 tbsp" },
      { name: "parmesan", amount: "1/4 cup", optional: true }
    ],
    steps: [
      "Boil pasta until al dente.",
      "Saute garlic in olive oil, then add tomatoes.",
      "Toss pasta with sauce and finish with parmesan if available."
    ],
    tags: ["vegetarian", "quick", "pasta"]
  },
  {
    id: "air-fryer-salmon-bowl",
    title: "Air Fryer Salmon Bowl",
    description: "Crisp-edged salmon over rice with a simple soy-lime finish.",
    prepMinutes: 12,
    cookMinutes: 14,
    servings: 2,
    difficulty: "Easy",
    requiredEquipment: ["air-fryer", "rice-cooker"],
    ingredients: [
      { name: "salmon", amount: "2 fillets" },
      { name: "rice", amount: "1 cup" },
      { name: "soy sauce", amount: "2 tbsp" },
      { name: "lime", amount: "1" },
      { name: "cucumber", amount: "1/2 cup", optional: true }
    ],
    steps: [
      "Cook rice in the rice cooker.",
      "Season salmon with soy sauce and lime.",
      "Air fry salmon, then serve over rice with cucumber if available."
    ],
    tags: ["high protein", "bowl", "fish"]
  },
  {
    id: "blender-green-smoothie",
    title: "Blender Green Smoothie",
    description: "A cold, creamy smoothie built from fruit, greens, and yogurt.",
    prepMinutes: 8,
    cookMinutes: 0,
    servings: 1,
    difficulty: "Easy",
    requiredEquipment: ["blender"],
    ingredients: [
      { name: "spinach", amount: "1 cup" },
      { name: "banana", amount: "1" },
      { name: "yogurt", amount: "1/2 cup" },
      { name: "milk", amount: "1/2 cup" },
      { name: "honey", amount: "1 tsp", optional: true }
    ],
    steps: [
      "Add all ingredients to the blender.",
      "Blend until smooth and adjust thickness with milk."
    ],
    tags: ["breakfast", "vegetarian", "no cook"]
  },
  {
    id: "sheet-pan-chicken",
    title: "Sheet Pan Chicken and Vegetables",
    description: "Roasted chicken thighs with potatoes and carrots on one pan.",
    prepMinutes: 15,
    cookMinutes: 35,
    servings: 4,
    difficulty: "Medium",
    requiredEquipment: ["oven"],
    ingredients: [
      { name: "chicken thighs", amount: "4" },
      { name: "potato", amount: "3 medium" },
      { name: "carrot", amount: "3" },
      { name: "olive oil", amount: "2 tbsp" },
      { name: "garlic", amount: "2 cloves" }
    ],
    steps: [
      "Heat oven and arrange chicken and vegetables on a sheet pan.",
      "Coat with olive oil, garlic, salt, and pepper.",
      "Roast until chicken is cooked through and vegetables are tender."
    ],
    tags: ["dinner", "one pan", "meal prep"]
  },
  {
    id: "microwave-mug-omelet",
    title: "Microwave Mug Omelet",
    description: "A fast protein breakfast with eggs, cheese, and chopped vegetables.",
    prepMinutes: 5,
    cookMinutes: 3,
    servings: 1,
    difficulty: "Easy",
    requiredEquipment: ["microwave"],
    ingredients: [
      { name: "egg", amount: "2" },
      { name: "cheddar", amount: "2 tbsp" },
      { name: "spinach", amount: "1/4 cup" },
      { name: "bell pepper", amount: "2 tbsp", optional: true }
    ],
    steps: [
      "Whisk eggs in a microwave-safe mug.",
      "Stir in cheese and vegetables.",
      "Microwave in short bursts until just set."
    ],
    tags: ["breakfast", "quick", "vegetarian"]
  },
  {
    id: "slow-cooker-lentil-soup",
    title: "Slow Cooker Lentil Soup",
    description: "A hearty hands-off soup with lentils, vegetables, and warm spices.",
    prepMinutes: 15,
    cookMinutes: 240,
    servings: 6,
    difficulty: "Easy",
    requiredEquipment: ["slow-cooker"],
    ingredients: [
      { name: "lentils", amount: "1 1/2 cups" },
      { name: "carrot", amount: "2" },
      { name: "onion", amount: "1" },
      { name: "celery", amount: "2 ribs" },
      { name: "vegetable broth", amount: "6 cups" }
    ],
    steps: [
      "Add lentils, vegetables, broth, and seasoning to the slow cooker.",
      "Cook on low until lentils are tender.",
      "Taste and adjust seasoning before serving."
    ],
    tags: ["soup", "vegetarian", "meal prep"]
  }
];
