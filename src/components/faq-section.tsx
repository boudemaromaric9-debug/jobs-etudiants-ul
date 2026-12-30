import { ArrowRight, MessageCircleQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useLandingContent } from "@/lib/landing-queries";

const defaultFaq = [
  { id: "eligibility", title: "Qui peut participer au programme ?", body: "Le programme s’adresse aux étudiantes et étudiants inscrits à l’Université de Lomé. Un compte étudiant et la validation du profil sont nécessaires avant de rejoindre une mission." },
  { id: "documents", title: "Quelles pièces faut-il fournir ?", body: "Préparez vos informations d’étudiant et les justificatifs demandés dans votre espace. Le bureau du programme précisera les pièces nécessaires à la validation de votre dossier." },
  { id: "schedule", title: "Les missions sont-elles compatibles avec les cours ?", body: "Les offres sont publiées avec leur lieu, leurs horaires et le nombre de places. Choisissez un créneau compatible avec votre emploi du temps et vérifiez les détails avant de postuler." },
  { id: "payment", title: "Comment se déroule le paiement Mobile Money ?", body: "La rémunération et ses conditions sont affichées pour chaque mission. Après validation de la présence, le paiement est traité selon les modalités annoncées par le programme." },
];

export function FaqSection() {
  const q = useLandingContent("faq");
  const items = q.data?.length ? q.data.map(item => ({ id: item.id, title: item.title, body: item.body })) : defaultFaq;
  return <section id="faq" className="scroll-mt-24 border-y border-border bg-secondary/35 py-20 sm:py-28">
    <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
      <div>
        <h2 className="font-display text-3xl font-bold md:text-5xl">Questions fréquentes.</h2>
        <p className="mt-4 max-w-md text-muted-foreground">Les repères utiles avant de rejoindre une mission sur le campus.</p>
        <div className="mt-7 rounded-xl border border-border bg-card p-5 shadow-card">
          <MessageCircleQuestion className="size-6 text-primary" /><p className="mt-3 font-semibold">Une autre question ?</p>
          <p className="mt-1 text-sm text-muted-foreground">Le bureau du programme vous accompagne dans vos démarches.</p>
          <Button asChild variant="outline" className="mt-4"><a href="mailto:jobs@univ-lome.tg">Contacter le bureau <ArrowRight className="ml-2 size-4" /></a></Button>
        </div>
      </div>
      <Accordion type="single" collapsible className="space-y-3">
        {items.map(item => <AccordionItem key={item.id} value={item.id} className="rounded-xl border border-border bg-card px-5 shadow-card">
          <AccordionTrigger className="py-5 text-left text-base font-semibold">{item.title}</AccordionTrigger>
          <AccordionContent className="whitespace-pre-wrap leading-relaxed text-muted-foreground">{item.body}</AccordionContent>
        </AccordionItem>)}
      </Accordion>
    </div>
  </section>;
}
