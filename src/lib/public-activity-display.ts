import { Brush, Leaf, TreePine, Trash2, Flower2, Paintbrush, ClipboardList } from "lucide-react";
import type { PublicActivity } from "@/lib/landing-queries";
import { fcfa, formatTime } from "@/lib/format";

const details = {
  nettoyage_amphi: { icon: Brush, tag: "Intérieur" },
  debroussaillage: { icon: Leaf, tag: "Extérieur" },
  balayage: { icon: Paintbrush, tag: "Extérieur" },
  plantation: { icon: TreePine, tag: "Environnement" },
  collecte_dechets: { icon: Trash2, tag: "Environnement" },
  espaces_verts: { icon: Flower2, tag: "Extérieur" },
} as const;
export function activityDisplay(a: PublicActivity) {
  const detail = details[a.type as keyof typeof details] ?? { icon: ClipboardList, tag: "Autre" };
  const pay = a.type_remuneration === "horaire"
    ? (a.montant_par_heure || a.remuneration)
    : (a.montant_par_etudiant || a.remuneration);
  return { ...a, ...detail, pay: fcfa(pay) + (a.type_remuneration === "horaire" ? " / h" : ""),
    schedule: formatTime(a.heure_debut) + " – " + formatTime(a.heure_fin) };
}

