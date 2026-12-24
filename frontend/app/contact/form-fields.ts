import type { SelectOption } from "../components/fields/Select";

export const PURPOSE_OPTIONS: SelectOption[] = [
  { value: "devis", label: "Demande de devis personnalisé" },
  { value: "reservation", label: "Réservation de séance photo" },
  { value: "infos", label: "Informations générales" },
  { value: "partenariat", label: "Partenariat & Presse" },
];

/** Codes of the older messages; the form now sends the title of the service. */
export const SERVICE_OPTIONS: SelectOption[] = [
  { value: "studio", label: "Séance photo / Model" },
  { value: "mariage", label: "Mariage" },
  { value: "mode", label: "Soirée de la mode" },
  { value: "portrait", label: "Photo professionnelle" },
  { value: "evenementiel", label: "Événements" },
  { value: "commercial", label: "Publicité" },
  { value: "retouche", label: "Retouche" },
  { value: "autre", label: "Autre projet" },
];

const FIRST_HOUR = 6;
const LAST_HOUR = 23;

/** Every half hour from 06:00 to 23:30, after an empty choice. */
export const TIME_OPTIONS: SelectOption[] = [
  { value: "", label: "À définir ensemble" },
  ...Array.from({ length: (LAST_HOUR - FIRST_HOUR + 1) * 2 }, (_, index) => {
    const hour = String(FIRST_HOUR + Math.floor(index / 2)).padStart(2, "0");
    const minutes = index % 2 ? "30" : "00";
    return { value: `${hour}:${minutes}`, label: `${hour} h ${minutes}` };
  }),
];

const MISSING: Record<string, string> = {
  name: "Indiquez votre nom.",
  email: "Indiquez votre adresse email.",
  phone: "Indiquez votre numéro de téléphone.",
  message: "Décrivez votre projet en quelques mots.",
};

const MALFORMED: Record<string, string> = {
  email: "Cette adresse email semble incomplète. Exemple : koffi@exemple.tg",
  phone: "Utilisez seulement des chiffres, des espaces et + ( ) - . (6 caractères minimum).",
};

/** Message to show under each field the browser considers invalid, in page order. */
export function invalidFields(form: HTMLFormElement): Record<string, string> {
  const fields = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input[id], textarea[id]"));
  return Object.fromEntries(
    fields
      .filter((field) => !field.validity.valid)
      .map((field) => [
        field.id,
        (field.validity.valueMissing ? MISSING : MALFORMED)[field.id] ?? "Vérifiez ce champ.",
      ])
  );
}
