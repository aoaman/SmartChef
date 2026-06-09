import { PantryManager } from "@/components/PantryManager";
import { PageIntro } from "@/components/PageIntro";

export default function PantryPage() {
  return (
    <>
      <PageIntro
        eyebrow="Pantry"
        title="Track ingredients you already have."
        description="Add ingredients from your kitchen, remove what you run out of, and SmartChef will use this list to rank recipe matches."
      />
      <PantryManager />
    </>
  );
}
