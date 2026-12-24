import type { Metadata } from "next";
import { siteSettings } from "@/lib/server/site-content";

export const metadata: Metadata = {
  alternates: { canonical: "/confidentialite" },
  title: "Confidentialité",
  description: "Ce que devient ce que vous écrivez à Epsigate Photography, et comment le faire corriger ou supprimer.",
};

export default async function PrivacyPage() {
  const { studioName, address, email, phone } = await siteSettings();

  return (
    <>
      <section className="container page-intro">
        <h1 className="display-1">Confidentialité</h1>
        <p>Ce que devient ce que vous nous écrivez, et comment le faire corriger ou supprimer.</p>
      </section>

      <div className="container legal-text">
        <section>
          <h2>Qui est responsable</h2>
          <p>
            {studioName}, {address}. Pour toute question : <a href={`mailto:${email}`}>{email}</a> ou {phone}.
          </p>
        </section>

        <section>
          <h2>Ce que vous nous envoyez</h2>
          <p>
            Le formulaire de contact nous transmet votre nom, votre email, votre téléphone, le service qui vous
            intéresse, la date et l’heure souhaitées si vous les indiquez, et votre message.
          </p>
          <p>
            Ces informations servent uniquement à vous répondre, à établir un devis et à organiser votre séance. Elles ne
            sont ni vendues, ni utilisées pour de la publicité.
          </p>
        </section>

        <section>
          <h2>Où elles sont conservées</h2>
          <p>
            Votre demande est enregistrée dans la base de données du site et envoyée à la boîte mail du studio. Vous
            recevez aussi un email de confirmation. Seul le studio y a accès, avec les prestataires techniques qui font
            fonctionner le site : Vercel (hébergement), Neon (base de données) et Google (emails). Leurs serveurs peuvent
            se trouver hors du Togo.
          </p>
          <p>Votre demande est conservée jusqu’à ce que le studio la supprime, de lui-même ou parce que vous le demandez.</p>
        </section>

        <section>
          <h2>Pendant votre visite</h2>
          <p>
            Le site n’utilise ni publicité, ni mesure d’audience. Votre navigateur retient seulement votre choix entre le
            thème clair et le thème sombre. Pour bloquer les envois abusifs, l’adresse IP de la personne qui envoie le
            formulaire est aussi enregistrée.
          </p>
          <p>
            La carte de la page Contact est fournie par Google Maps, qui peut déposer ses propres cookies. Les liens
            WhatsApp, Facebook et Instagram mènent à des services qui ont leurs propres règles.
          </p>
        </section>

        <section>
          <h2>Vos droits</h2>
          <p>
            Vous pouvez demander à voir, corriger ou supprimer vos informations. Si vous apparaissez sur une photo du
            site et souhaitez qu’elle soit retirée, écrivez-nous également à <a href={`mailto:${email}`}>{email}</a>.
          </p>
          <p>
            Au Togo, la loi n° 2019-014 du 29 octobre 2019 protège vos données personnelles. L’Instance de protection des
            données à caractère personnel (IPDCP) veille à son application.
          </p>
        </section>
      </div>
    </>
  );
}
