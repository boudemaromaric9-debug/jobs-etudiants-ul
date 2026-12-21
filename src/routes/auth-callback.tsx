import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase-config";

export const Route = createFileRoute("/auth-callback")({
  component: AuthCallback,
});

function AuthCallback() {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!isSupabaseConfigured) { setFailed(true); return; }
    let cancelled = false;
    async function finish() {
      try {
        const params = new URLSearchParams(window.location.search);
        const code = params.get("code");
        let { data, error } = await supabase.auth.getSession();
        if (!data.session && code) {
          const result = await supabase.auth.exchangeCodeForSession(code);
          data = result.data;
          error = result.error;
        }
        if (cancelled) return;
        if (error || !data.session) { setFailed(true); return; }
        window.location.replace(params.get("flow") === "signup" ? "/profil" : "/dashboard");
      } catch {
        if (!cancelled) setFailed(true);
      }
    }
    void finish();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6 text-center">
      {failed ? <div><p>La connexion n’a pas pu être confirmée.</p><Link to="/auth" className="mt-4 inline-block text-primary underline">Retour à la connexion</Link></div>
        : <p role="status">Connexion en cours…</p>}
    </div>
  );
}
