import { PageIntro } from "@/components/PageIntro";
import { RecipeGrid } from "@/components/RecipeGrid";

export default function RecipesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Recipes"
        title="Matched recipes, ranked by pantry fit."
        description="Only recipes compatible with your selected equipment appear here. Ingredient matches are calculated from required ingredients, while optional ingredients stay optional."
      />
      <RecipeGrid />
    </>
  );
}
