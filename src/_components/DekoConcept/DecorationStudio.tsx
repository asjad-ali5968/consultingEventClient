"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { copy, palettes } from "./content";
import { LanguageSwitch, useSiteLanguage } from "../SiteLanguage";
import {
  decorDesigns,
  DesignerPreview,
  designThumbnail,
} from "./DesignerPreview";
import {
  animateAssembly,
  BalloonArch,
  FlowerArrangement,
} from "./SceneAssembly";
import { useDesignerSelection } from "./useDesignerSelection";
import styles from "./studio.module.css";

function SectionLabel({ title }: { title: string }) {
  return (
    <div className={styles.labelRow}>
      <p className={styles.eyebrow}>{title}</p>
      <LanguageSwitch className={styles.languages} />
    </div>
  );
}

function Experience() {
  const { language } = useSiteLanguage();
  const section = useRef<HTMLElement>(null);
  const [beat, setBeat] = useState(0);
  const t = copy[language];

  useEffect(() => {
    const node = section.current;
    if (!node) return;
    const media = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (min-height: 440px)",
    );
    let stop: (() => void) | undefined;
    function update() {
      stop?.();
      if (media.matches && node) stop = animateAssembly(node, setBeat);
    }
    update();
    media.addEventListener("change", update);
    return () => {
      media.removeEventListener("change", update);
      stop?.();
    };
  }, []);

  return (
    <section
      id="erlebnis"
      ref={section}
      lang={language}
      className={`${styles.studio} ${styles.experience}`}
      aria-labelledby="deko-experience-title"
    >
      <div className={styles.pin}>
        <div className={styles.experienceInner}>
          <div className={styles.experienceCopy}>
            <SectionLabel title={t.experienceTag} />
            <h2 id="deko-experience-title" className={styles.title}>
              {t.experience[0]} <em>{t.experience[1]}</em>
            </h2>
            <p className={styles.beat} key={beat}>
              {t.beats[beat]}
            </p>
          </div>
          <div className={styles.stageColumn}>
            <figure
              className={styles.stage}
              role="img"
              aria-label={t.sceneLabel}
            >
              <Image src="/deko/display.svg" alt="" fill unoptimized />
              <BalloonArch />
              <span
                className={styles.stageLetter}
                data-sign=""
                aria-hidden="true"
              >
                {t.lettering}
              </span>
              <span className={styles.stageLed} data-sign="" aria-hidden="true">
                30
              </span>
              <FlowerArrangement />
            </figure>
            <p className={styles.imageNote}>{t.imageNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CelebrationDesigner() {
  const { language } = useSiteLanguage();
  const t = copy[language];
  const { style, palette, selectDesign } = useDesignerSelection();
  const [event, setEvent] = useState(0);
  const [lights, setLights] = useState(0);
  const occasion = t.occasions[event];
  const selectedPalette = palettes[palette];
  const styleLabel = `Option ${style + 1} · ${t.styles[style]}`;
  const brief = [
    `${t.eventField} · ${occasion}`,
    `${t.paletteField} · ${selectedPalette.name}`,
    `${t.styleField} · ${styleLabel}`,
    `${t.lights} · ${t.lightOptions[lights]}`,
  ];

  return (
    <section
      id="designer"
      lang={language}
      className={`${styles.studio} ${styles.designer}`}
      aria-labelledby="deko-designer-title"
    >
      <div className={styles.designerInner}>
        <div className={styles.designerHeading}>
          <SectionLabel title={t.designerTag} />
          <h2 id="deko-designer-title" className={styles.title}>
            {t.designer[0]} <em>{t.designer[1]}</em>
          </h2>
          <p className={styles.intro}>{t.intro}</p>
        </div>
        <div className={styles.preview}>
          <DesignerPreview
            design={decorDesigns[style]}
            palette={selectedPalette.id}
            occasion={occasion}
            led={["", t.lightSample, "30"][lights]}
            label={[t.previewLabel, ...brief].join(" · ")}
          />
          <p className={styles.imageNote}>{t.imageNote}</p>
        </div>
        <div className={styles.controls}>
          <fieldset>
            <legend>{t.eventField}</legend>
            <div className={styles.choices}>
              {t.occasions.map((name, i) => (
                <button
                  type="button"
                  key={i}
                  aria-pressed={event === i}
                  onClick={() => setEvent(i)}
                >
                  {name}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>
              {t.paletteField} <span>· {selectedPalette.name}</span>
            </legend>
            <div className={styles.swatches}>
              {palettes.map((choice, i) => (
                <button
                  type="button"
                  key={choice.id}
                  aria-label={choice.name}
                  title={choice.name}
                  aria-pressed={palette === i}
                  onClick={() => selectDesign(style, i)}
                >
                  <span>
                    {choice.colors.map((color) => (
                      <i key={color} style={{ backgroundColor: color }} />
                    ))}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>
              {t.styleField} <span>· {t.styles[style]}</span>
            </legend>
            <div className={styles.styleChoices}>
              {decorDesigns.map((design, i) => (
                <button
                  type="button"
                  key={design.id}
                  aria-label={`Option ${i + 1} · ${t.styles[i]}`}
                  aria-pressed={style === i}
                  onClick={() => selectDesign(i, palette)}
                >
                  <Image
                    src={designThumbnail(design, selectedPalette.id)}
                    width={58}
                    height={44}
                    alt=""
                    draggable={false}
                  />
                  Option {i + 1}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>{t.lights}</legend>
            <div className={styles.choices}>
              {t.lightOptions.map((name, i) => (
                <button
                  type="button"
                  key={i}
                  aria-pressed={lights === i}
                  onClick={() => setLights(i)}
                >
                  {name}
                </button>
              ))}
            </div>
          </fieldset>
          <Link
            className={styles.quote}
            href={{
              pathname: "/contact",
              hash: "contact-form",
              query: {
                subject: `${t.quoteSubject} – ${occasion}`,
                message: brief.join("\n"),
              },
            }}
          >
            {t.quote}
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function DecorationStudio({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <Experience />
      {children}
      <CelebrationDesigner />
    </>
  );
}
