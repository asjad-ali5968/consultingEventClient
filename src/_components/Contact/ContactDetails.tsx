import { useRef, useState, type FormEvent } from "react";
import { ArrowDown, ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { useSiteLanguage } from "@/_components/SiteLanguage";
import { instagramUrl } from "@/helper/dekoBrand";
import type { ContactDetailsData } from "@/types/contact";
import styles from "@/app/contact/contact.module.css";

type ContactDetailsProps = {
  data: ContactDetailsData;
  subject?: string;
  message?: string;
};

export default function ContactDetails({ data, subject, message }: ContactDetailsProps) {
  const { t } = useSiteLanguage();
  const [copyStatus, setCopyStatus] = useState("");
  const draftRef = useRef<HTMLTextAreaElement>(null);
  const fields = [
    { name: "name", type: "text", label: t("Name", "Name"), autoComplete: "name" },
    { name: "email", type: "email", label: t("Email", "E-Mail"), autoComplete: "email" },
    { name: "phone", type: "tel", label: t("Phone", "Telefon"), autoComplete: "tel" },
    { name: "subject", type: "text", label: t("Subject", "Betreff"), defaultValue: subject },
  ];
  const messageLabel = t("Message", "Nachricht");

  async function copyEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const draft = [...fields, { name: "message", label: messageLabel }]
      .map(({ name, label }) => [label, String(values.get(name) ?? "").trim()])
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`)
      .join("\n\n");

    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus(t("Copied. Open Instagram and paste your enquiry into a message to Anna.", "Kopiert. Öffne Instagram und füge deine Anfrage in eine Nachricht an Anna ein."));
    } catch {
      const preview = draftRef.current;
      if (preview) {
        preview.hidden = false;
        preview.value = draft;
        preview.focus();
        preview.select();
      }
      setCopyStatus(t("Copy the selected text, then paste it into a message to Anna on Instagram.", "Kopiere den markierten Text und füge ihn in eine Nachricht an Anna auf Instagram ein."));
    }
  }

  const { instagram, address } = data.left.items;

  return (
    <section className={styles.enquiry} aria-labelledby="enquiry-title">
      <div className={styles.details}>
        <h2 id="enquiry-title">{t("Tell us what you’re planning.", "Was hast du vor?")}</h2>
        <p className={styles.intro}>{data.right.description}</p>
        <a className={styles.detailRow} href={instagramUrl} target="_blank" rel="noreferrer">
          <MessageCircle aria-hidden="true" size={19} />
          <span><small>{instagram.label}</small>{instagram.value}</span>
          <ArrowUpRight aria-hidden="true" size={17} />
        </a>
        <a className={styles.detailRow} href="#studio-location">
          <MapPin aria-hidden="true" size={19} />
          <span><small>{address.label}</small>{address.lines.join(", ")}</span>
          <ArrowDown aria-hidden="true" size={17} />
        </a>
      </div>
      <form id="contact-form" className={styles.form} onSubmit={copyEnquiry} aria-labelledby="form-title">
        <h2 id="form-title">{t("Your enquiry", "Deine Anfrage")}</h2>
        <div className={styles.fields}>
          {fields.map(({ label, name, ...input }) => (
            <label key={name}>
              {label}{name === "phone" && <span> {t("(optional)", "(optional)")}</span>}
              <input name={name} required={name !== "phone"} {...input} />
            </label>
          ))}
        </div>
        <label>
          {messageLabel}
          <textarea name="message" defaultValue={message} rows={4} required />
        </label>
        <p className={styles.formHint}>
          {t("Copy your enquiry and send it to Anna on Instagram.", "Kopiere deine Anfrage und sende sie Anna auf Instagram.")}
        </p>
        <div className={styles.actions}>
          <button type="submit">{t("Copy enquiry", "Anfrage kopieren")}</button>
          <a href={instagramUrl} target="_blank" rel="noreferrer">
            {t("Open Instagram", "Instagram öffnen")} <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
        <p role="status" className={styles.status}>{copyStatus}</p>
        <textarea ref={draftRef} aria-label={t("Enquiry draft", "Anfrageentwurf")} rows={5} readOnly hidden />
      </form>
    </section>
  );
}
