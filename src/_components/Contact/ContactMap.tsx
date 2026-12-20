import type { ContactMapData } from "@/types/contact";
import styles from "@/app/contact/contact.module.css";

type ContactMapProps = {
  data: ContactMapData;
};

export default function ContactMap({ data }: ContactMapProps) {
  return (
    <section id="studio-location" className={styles.location} aria-label={data.iframeTitle}>
          <iframe
            title={data.iframeTitle}
            src={data.src}
            loading={data.loading}
            referrerPolicy="no-referrer-when-downgrade"
            className={styles.map}
          />
    </section>
  );
}
