import Image from "next/image";
import thumbnails from "./design-thumbnails.json";
import styles from "./studio.module.css";

// Sign positions are measured on the same 1000 × 750 canvas as the artwork.
export const decorDesigns = [
  { id: "arch", x: 550, y: 316, ledY: 423, fontSize: 76 },
  { id: "bow", x: 648, y: 239, ledY: 289, fontSize: 44 },
  { id: "canopy", x: 497, y: 353, ledY: 408, fontSize: 55 },
  { id: "rainbow", x: 495, y: 377, ledY: 418, fontSize: 41 },
] as const;

type DecorDesign = (typeof decorDesigns)[number];
type Palette = keyof typeof thumbnails.arch;

export function designThumbnail(design: DecorDesign, palette: Palette) {
  return `data:image/webp;base64,${thumbnails[design.id][palette]}` as const;
}

export function DesignerPreview({ design, palette, occasion, led, label }: {
  design: DecorDesign;
  palette: Palette;
  occasion: string;
  led: string;
  label: string;
}) {
  const { x, y, ledY, fontSize } = design;
  const artwork = `/deko/designs/${design.id}/${palette}.webp`;
  const thumbnail = designThumbnail(design, palette);
  return (
    <figure className={styles.artwork} role="img" aria-label={label}>
      <Image
        key={artwork} src={artwork} width={1440} height={1080} alt="" unoptimized loading="eager"
        placeholder={thumbnail} style={{ objectFit: "contain" }}
        onError={({ currentTarget }) => {
          if (currentTarget.src !== thumbnail) currentTarget.src = thumbnail;
        }}
      />
      <svg viewBox="0 0 1000 750" aria-hidden="true" focusable="false">
        <g textAnchor="middle" dominantBaseline="central">
          <text className={styles.occasionLabel} x={x} y={led ? y - fontSize * .24 : y} fontSize={fontSize}>{occasion}</text>
          {led && <text className={styles.ledLabel} x={x} y={ledY} fontSize={fontSize * (led === "30" ? .86 : .55)}>{led}</text>}
        </g>
      </svg>
    </figure>
  );
}
