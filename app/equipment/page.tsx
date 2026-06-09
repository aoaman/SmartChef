import { EquipmentManager } from "@/components/EquipmentManager";
import { PageIntro } from "@/components/PageIntro";

export default function EquipmentPage() {
  return (
    <>
      <PageIntro
        eyebrow="Equipment"
        title="Select the tools your kitchen can use."
        description="SmartChef filters out recipes that require equipment you do not currently own or want to cook with."
      />
      <EquipmentManager />
    </>
  );
}
