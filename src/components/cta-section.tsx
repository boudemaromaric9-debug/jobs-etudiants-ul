import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
<section id="inscription" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-32">
        <div className="landing-cta relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary via-[#183d68] to-[#0a2540] px-6 py-16 text-center sm:px-16 sm:py-24">
          <style>{`
            @keyframes landing-cta-glow {
              0%, 100% { opacity: .5; transform: scale(1); }
              50% { opacity: .8; transform: scale(1.12); }
            }
            .landing-cta .landing-cta-glow { animation: landing-cta-glow 8s ease-in-out infinite; }
            @media (prefers-reduced-motion: reduce) {
              .landing-cta .landing-cta-glow { animation: none; }
            }
          `}</style>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:44px_44px] opacity-[0.06]" />
            <div className="landing-cta-glow absolute -top-40 left-1/3 size-[420px] rounded-full bg-blue-400 blur-[110px]" />
            <div className="absolute -bottom-32 -right-20 size-80 rounded-full bg-amber-400/30 blur-[100px]" />
          </div>
          <h2 className="mx-auto max-w-3xl font-display text-3xl font-extrabold text-balance text-white sm:text-5xl lg:text-6xl">
            Prêt à rejoindre le mouvement ?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">
            Un campus propre commence par vous. Inscrivez-vous et participez à la première mission qui vous correspond.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="rounded-full bg-white px-8 text-primary shadow-xl hover:bg-white/90">
              <Link to="/auth" search={{ mode: "signup" } as never}>Créer mon compte <ArrowRight className="ml-2 size-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="rounded-full px-6 text-white hover:bg-white/10 hover:text-white">
              <Link to="/auth">J’ai déjà un compte</Link>
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/80">
            {["Inscription gratuite", "Paiement Mobile Money", "Attestation officielle"].map((label) => (
              <li key={label} className="inline-flex items-center gap-1.5">
                <Check aria-hidden="true" className="size-4 text-amber-200" /> {label}
              </li>
            ))}
          </ul>
        </div>
      </section>
  );
}

