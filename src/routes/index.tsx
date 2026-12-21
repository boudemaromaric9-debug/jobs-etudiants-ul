import { createFileRoute } from "@tanstack/react-router";
import MainLayout from "@/layouts/main-layout";
import HomePage from "@/pages/home-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JOBS ÉTUDIANTS — Université de Lomé" },
      { name: "description", content: "Étudier, servir son campus et gagner dignement un revenu. La plateforme officielle de jobs étudiants d'assainissement de l'Université de Lomé." },
      { property: "og:title", content: "JOBS ÉTUDIANTS — Université de Lomé" },
      { property: "og:description", content: "Un campus propre, des étudiants actifs, un avenir responsable." },
    ],
  }),
  component: () => <MainLayout><HomePage /></MainLayout>,
});
