import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import type { LandingContent } from "@/lib/landing-queries";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const empty = { kind: "faq" as LandingContent["kind"], title: "", body: "", published: false, sort_order: 0 };
export function AdminLandingContent() {
  const qc = useQueryClient();
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const q = useQuery({ queryKey: ["admin-landing-content"], queryFn: async () => {
    const { data, error } = await supabase.from("landing_content" as never).select("*").order("sort_order");
    if (error) throw error;
    return (data ?? []) as unknown as LandingContent[];
  } });
  function refresh() {
    void qc.invalidateQueries({ queryKey: ["admin-landing-content"] });
    void qc.invalidateQueries({ queryKey: ["landing-content"] });
  }
  async function save(e: React.FormEvent) {
    e.preventDefault(); setBusy(true);
    try {
      const table = supabase.from("landing_content" as never);
      const { error } = editing ? await table.update(form as never).eq("id", editing) : await table.insert(form as never);
      if (error) { toast.error(error.message); return; }
      setForm(empty); setEditing(null); refresh(); toast.success("Contenu enregistré");
    } finally { setBusy(false); }
  }
  async function remove(id: string) {
    if (!window.confirm("Supprimer ce contenu ?")) return;
    const { error } = await supabase.from("landing_content" as never).delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    if (editing === id) { setEditing(null); setForm(empty); }
    refresh();
  }
  return <section className="mt-10 space-y-4 rounded-2xl border border-border p-5">
    <h2 className="font-display text-xl font-bold">Contenu public de l’accueil</h2>
    <p className="text-sm text-muted-foreground">Publiez les réponses et les témoignages après validation.</p>
    <form onSubmit={save} className="space-y-3">
      <label className="block text-sm">Type
        <select className="mt-1 block rounded-md border border-input bg-background p-2" value={form.kind}
          onChange={e => setForm({ ...form, kind: e.target.value as LandingContent["kind"] })}>
          <option value="faq">Question fréquente</option><option value="testimonial">Témoignage</option>
        </select>
      </label>
      <label className="block text-sm">Question ou attribution du témoignage
        <Input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></label>
      <label className="block text-sm">Réponse ou témoignage
        <Textarea required value={form.body} onChange={e => setForm({ ...form, body: e.target.value })} /></label>
      <label className="block text-sm">Ordre d’affichage
        <Input type="number" value={form.sort_order} onChange={e => setForm({ ...form, sort_order: Number(e.target.value) })} /></label>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.published} onChange={e => setForm({ ...form, published: e.target.checked })} /> Publier sur l’accueil</label>
      <Button type="submit" disabled={busy}>Enregistrer</Button>
      {editing && <Button type="button" variant="ghost" onClick={() => { setEditing(null); setForm(empty); }}>Annuler</Button>}
    </form>
    {q.isError && <p className="text-destructive">Impossible de charger les contenus.</p>}
    {q.data?.map(item => <div key={item.id} className="flex flex-wrap items-center gap-2 border-t border-border pt-3">
      <span className="flex-1">{item.title} · {item.published ? "Publié" : "Brouillon"}</span>
      <Button variant="outline" onClick={() => { setEditing(item.id); setForm({ kind: item.kind, title: item.title, body: item.body, published: item.published, sort_order: item.sort_order }); }}>Modifier</Button>
      <Button variant="ghost" onClick={() => remove(item.id)}>Supprimer</Button>
    </div>)}
  </section>;
}

