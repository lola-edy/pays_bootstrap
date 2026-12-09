// Affiché pendant le chargement d'une page de ville (frontière <Suspense> automatique)
export default function Loading() {
  return (
    <div role="status" className="d-flex align-items-center gap-2 py-5">
      <span className="spinner-border spinner-border-sm" aria-hidden="true"></span>
      <span>Chargement de la météo…</span>
    </div>
  );
}