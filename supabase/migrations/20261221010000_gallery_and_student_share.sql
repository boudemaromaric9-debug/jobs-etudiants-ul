-- Store the student share as a fraction, as expected by the admin form.
ALTER TABLE public.activities ALTER COLUMN split_etudiant DROP DEFAULT;
ALTER TABLE public.activities ALTER COLUMN split_etudiant TYPE numeric(6,4)
  USING (CASE WHEN split_etudiant > 1 THEN split_etudiant::numeric / 100 ELSE split_etudiant::numeric END);
ALTER TABLE public.activities ALTER COLUMN split_etudiant SET DEFAULT 0.75;

-- Signed gallery URLs must also be available to signed-in users.
DROP POLICY IF EXISTS "Authenticated gallery read" ON storage.objects;
CREATE POLICY "Authenticated gallery read" ON storage.objects
  FOR SELECT TO authenticated USING (bucket_id = 'gallery');
NOTIFY pgrst, 'reload schema';

