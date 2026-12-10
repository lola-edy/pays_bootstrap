import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-5 text-center">
      <h1 className="h2">Page introuvable</h1>
      <p className="text-body-secondary">Ce pays ou cette région n&apos;existe pas.</p>
      <Link href="/" className="btn btn-primary">
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}