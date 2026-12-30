import { createFileRoute, useNavigate, Link, redirect } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase-config";
import { translateAuthError } from "@/lib/auth-errors";
import { UlLogo } from "@/components/ul-logo";

const searchSchema = z.object({ mode: z.enum(["signin", "signup"]).optional() });

export const Route = createFileRoute("/auth")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Connexion — JOBS ÉTUDIANTS · Université de Lomé" },
      { name: "description", content: "Connectez-vous ou créez votre compte JOBS ÉTUDIANTS de l’Université de Lomé." },
    ],
  }),
  beforeLoad: async () => {
    if (typeof window === "undefined" || !isSupabaseConfigured) return;
    const { data } = await supabase.auth.getSession();
    if (data.session) throw redirect({ to: "/dashboard" });
  },
  component: AuthPage,
});

type AuthMode = "signin" | "signup";

function AuthPage() {
  const { mode } = Route.useSearch();
  const navigate = useNavigate();
  const tab: AuthMode = mode === "signup" ? "signup" : "signin";
  const [pendingTab, setPendingTab] = useState<AuthMode | null>(null);
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nom, setNom] = useState("");
  const [prenoms, setPrenoms] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const isSignupLayout = (pendingTab ?? tab) === "signup";

  function switchTab(next: AuthMode) {
    if (next === tab || pendingTab) return;
    setNotice("");
    setPendingTab(next);
  }

  function finishWipe() {
    if (!pendingTab) return;
    void navigate({ to: "/auth", search: { mode: pendingTab }, replace: true });
    setPendingTab(null);
  }

  async function handleSignUp(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isSupabaseConfigured) return;
    setLoading(true);
    setNotice("");
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: window.location.origin + "/auth-callback?flow=signup",
          data: { nom, prenoms },
        },
      });
      if (error) { toast.error(translateAuthError(error.message)); return; }
      if (!data.session) {
        setNotice("Vérifiez votre boîte e-mail pour confirmer votre inscription avant de vous connecter.");
        return;
      }
      toast.success("Compte créé !");
      void navigate({ to: "/profil" });
    } catch {
      toast.error("Inscription impossible pour le moment. Réessayez.");
    } finally { setLoading(false); }
  }

  async function handleSignIn(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isSupabaseConfigured) return;
    setLoading(true);
    setNotice("");
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) { toast.error(translateAuthError(error.message)); return; }
      toast.success("Bienvenue !");
      void navigate({ to: "/dashboard" });
    } catch {
      toast.error("Connexion impossible pour le moment. Réessayez.");
    } finally { setLoading(false); }
  }

  async function handleGoogle() {
    if (!isSupabaseConfigured) return;
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: window.location.origin + "/auth-callback",
          queryParams: { prompt: "select_account" },
        },
      });
      if (error) toast.error("Connexion Google impossible : " + error.message);
    } catch {
      toast.error("Connexion Google impossible pour le moment.");
    } finally { setLoading(false); }
  }

  return (
    <main className="auth-page">
      <div className="auth-geometry" aria-hidden="true" />
      <div className={`auth-layout${isSignupLayout ? " is-signup" : ""}`}>
        <section className="auth-editorial" aria-label="Programme JOBS ÉTUDIANTS">
          <Link to="/" className="auth-back"><ArrowLeft size={17} /> Retour à l’accueil</Link>
          <Link to="/" className="auth-brand-link" aria-label="JOBS ÉTUDIANTS, accueil">
            <UlLogo variant="full" showTagline className="auth-brand" />
          </Link>
          <div className="auth-editorial-copy">
            <h1>Le campus avance avec vous.</h1>
            <p className="auth-lead">Plateforme officielle d’insertion et de missions étudiantes sur le campus.</p>
            <p>Postulez aux opportunités de travail, aux missions de soutien et au programme Campus Propre.</p>
          </div>
          <figure className={`auth-photo-card${pendingTab ? " is-wiping" : ""}`}>
            <div className="auth-photo-frame"><img src="/auth-students.jpg" alt="Étudiants de l’Université de Lomé réunis sur le campus" /></div>
            <figcaption>Programme Campus Propre &amp; missions étudiantes</figcaption>
          </figure>
          <p className="auth-editorial-footer">Université de Lomé · Service des Relations avec les Étudiants</p>
        </section>

        <section className="auth-form-side" aria-label="Espace de connexion">
          <svg className="auth-form-geometry" viewBox="0 0 700 760" preserveAspectRatio="none" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M350 0V760M0 380H700M76 0V760M624 0V760M0 95H700M0 665H700" />
              <path d="M0 380C0 222 128 94 286 94H414C572 94 700 222 700 380S572 666 414 666H286C128 666 0 538 0 380Z" />
              <path d="M0 380C76 380 76 285 152 285S228 380 304 380 380 475 456 475 532 380 608 380 624 285 700 285" />
              <circle cx="350" cy="380" r="208" /><circle cx="350" cy="380" r="292" />
              <path d="M76 95L624 665M624 95L76 665" />
            </g>
          </svg>
          <div className="auth-card" aria-busy={Boolean(pendingTab)}>
            <div className="auth-tabs" role="tablist" aria-label="Choisir le formulaire">
              <button role="tab" aria-selected={tab === "signin"} className={tab === "signin" ? "is-active" : ""} onClick={() => switchTab("signin")}>Connexion</button>
              <button role="tab" aria-selected={tab === "signup"} className={tab === "signup" ? "is-active" : ""} onClick={() => switchTab("signup")}>Inscription</button>
            </div>
            <div className="auth-form-content" key={tab}>
              <h2>{tab === "signin" ? "Bon retour" : "Créer un compte"}</h2>
              <p className="auth-subtitle">{tab === "signin" ? "Accédez à votre tableau de bord étudiant." : "Accédez aux missions du campus, dont Campus Propre."}</p>

              {!isSupabaseConfigured && <p role="status" className="auth-notice">La connexion au service de comptes doit être configurée pour utiliser ces formulaires.</p>}
              {notice && <p role="status" className="auth-notice">{notice}</p>}

              <button type="button" className="auth-google" onClick={handleGoogle} disabled={loading || !isSupabaseConfigured}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"/></svg>
                Continuer avec Google
              </button>
              <div className="auth-divider"><span>OU PAR E-MAIL</span></div>

              {tab === "signup" ? (
                <form onSubmit={handleSignUp} className="auth-form">
                  <div className="auth-name-row">
                    <label className="auth-field auth-stagger-1"><span>Nom</span><input autoComplete="family-name" value={nom} onChange={(e) => setNom(e.target.value)} required maxLength={80} /></label>
                    <label className="auth-field auth-stagger-2"><span>Prénoms</span><input autoComplete="given-name" value={prenoms} onChange={(e) => setPrenoms(e.target.value)} required maxLength={120} /></label>
                  </div>
                  <label className="auth-field auth-stagger-3"><span>E-mail</span><input type="email" autoComplete="email" placeholder="votre.email@etu.univ-lome.tg" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
                  <label className="auth-field auth-stagger-4"><span>Mot de passe</span><span className="auth-password-wrap"><input type={showPassword ? "text" : "password"} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} /><button type="button" className="auth-eye" aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={19} /> : <Eye size={19} />}</button></span><small>6 caractères minimum</small></label>
                  <button type="submit" className="auth-submit auth-stagger-5" disabled={loading || !isSupabaseConfigured}>{loading ? "Création…" : "Créer mon compte"}</button>
                </form>
              ) : (
                <form onSubmit={handleSignIn} className="auth-form">
                  <label className="auth-field auth-stagger-1"><span>E-mail</span><input type="email" autoComplete="email" placeholder="votre.email@etu.univ-lome.tg" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
                  <label className="auth-field auth-stagger-2"><span>Mot de passe</span><span className="auth-password-wrap"><input type={showPassword ? "text" : "password"} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required /><button type="button" className="auth-eye" aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={19} /> : <Eye size={19} />}</button></span></label>
                  <Link to="/forgot-password" className="auth-forgot auth-stagger-3">Mot de passe oublié ?</Link>
                  <button type="submit" className="auth-submit auth-stagger-4" disabled={loading || !isSupabaseConfigured}>{loading ? "Connexion…" : "Se connecter"}</button>
                </form>
              )}
              <p className="auth-terms">En continuant, vous accédez aux services étudiants de l’Université de Lomé.</p>
            </div>
            {pendingTab && <div className="auth-liquid" onAnimationEnd={finishWipe} aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0H78C89 0 87 12 93 19C100 28 91 36 96 45C101 54 91 64 96 73C101 83 91 91 85 100H0Z" /></svg></div>}
          </div>
        </section>
      </div>
    </main>
  );
}
