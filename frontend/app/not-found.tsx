import type { Metadata } from "next";
import Link from "next/link";
import Photo from "./components/Photo";

export const metadata: Metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <section className="container not-found">
      <div className="not-found-text">
        <h1 className="display-1">Cette page n’existe pas.</h1>
        <p>L’adresse est peut-être incomplète, ou la page a été retirée.</p>
        <div className="btn-row">
          <Link href="/portfolio" className="btn btn-primary">
            Voir le portfolio
          </Link>
          <Link href="/" className="btn btn-outline">
            Aller à l’accueil
          </Link>
        </div>
      </div>
      <div className="not-found-photo">
        <Photo src="/arbre-solitaire.jpg" alt="" fill sizes="(max-width: 900px) 92vw, 46vw" priority />
      </div>
    </section>
  );
}
