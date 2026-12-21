import { ArrowRight, MessageCircleQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useLandingContent } from "@/lib/landing-queries";
export function FaqSection() {
  const q = useLandingContent("faq");
  return <section id="faq" className="scroll-mt-24 border-y border-border bg-secondary/40 py-24 sm:py-32">
    <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
      <div><div className="landing-eyebrow">FAQ</div>
        <h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">Questions fréquentes.</h2>
        <div className="mt-8 rounded-3xl border border-border bg-card p-6">
          <MessageCircleQuestion className="size-6 text-primary" /><p className="mt-3 font-semibold">Une autre question ?</p>
          <Button asChild variant="outline" className="mt-5 rounded-full"><a href="mailto:jobs@univ-lome.tg">Contacter le bureau <ArrowRight className="ml-2 size-4" /></a></Button>
        </div>
      </div>
      {q.data?.length ? <Accordion type="single" collapsible className="space-y-3">
        {q.data.map(item => <AccordionItem key={item.id} value={item.id} className="rounded-2xl border border-border bg-card px-6">
          <AccordionTrigger className="py-5 text-base font-semibold">{item.title}</AccordionTrigger>
          <AccordionContent className="whitespace-pre-wrap leading-relaxed text-muted-foreground">{item.body}</AccordionContent>
        </AccordionItem>)}
      </Accordion> : <p className="text-muted-foreground">{q.isError ? "Questions momentanément indisponibles." : q.isLoading && q.fetchStatus === "fetching" ? "Chargement…" : "Les réponses seront publiées par le bureau du programme."}</p>}
    </div>
  </section>;
}

