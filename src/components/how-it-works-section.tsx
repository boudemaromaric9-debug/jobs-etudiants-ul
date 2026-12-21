import { UserPlus, BadgeCheck, CalendarCheck, Wallet } from "lucide-react";

export function HowItWorksSection() {
  const steps = [
    { icon: UserPlus, title: "Inscription", description: "Créez votre compte et renseignez vos informations étudiantes." },
    { icon: BadgeCheck, title: "Validation", description: "L’administration vérifie et valide votre profil." },
    { icon: CalendarCheck, title: "Participation", description: "Inscrivez-vous aux activités ouvertes et faites valider votre présence." },
    { icon: Wallet, title: "Rémunération", description: "Retrouvez le suivi de vos rémunérations dans votre espace." },
  ];

  return (
    <section id="fonctionnement" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="landing-eyebrow">Fonctionnement</div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">Comment ça marche.</h2>
          <p className="mt-4 text-muted-foreground">Quatre étapes pour rejoindre le programme et suivre vos missions.</p>
        </div>
        <div className="relative mt-14">
          <div aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-gradient-to-r from-primary via-primary to-accent lg:block" />
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map(({ icon: Icon, title, description }, index) => (
              <li key={title} className="group relative flex flex-col items-center text-center">
                <div className="relative">
                  <span className="relative z-10 grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lg ring-8 ring-background transition-transform duration-300 motion-safe:group-hover:-translate-y-1">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <span className="absolute -right-2 -top-2 z-20 grid size-6 place-items-center rounded-full bg-accent text-xs font-bold text-accent-foreground ring-4 ring-background">{index + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold">{title}</h3>
                <p className="mt-2 max-w-[240px] text-sm leading-relaxed text-muted-foreground">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}


