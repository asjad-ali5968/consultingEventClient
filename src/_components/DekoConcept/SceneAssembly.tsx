import { scroll } from "framer-motion";
import styles from "./studio.module.css";

type Balloon = readonly [x: number, y: number, diameter: number, shade: "rose" | "ivory" | "champagne" | "blush"];
type Flower = readonly [specimen: string, x: number, y: number, width: number, height: number, tilt: number];

// Resting positions on the 800 × 600 stage, painted from back to front.
const balloons: readonly Balloon[] = [
  [301, 127, 62, "rose"], [368, 81, 52, "rose"], [489, 101, 43, "rose"],
  [443, 123, 34, "champagne"], [418, 128, 26, "champagne"], [371, 158, 31, "champagne"],
  [351, 155, 35, "rose"], [254, 198, 33, "champagne"], [262, 234, 49, "ivory"],
  [258, 340, 35, "rose"], [266, 353, 39, "blush"], [365, 328, 37, "champagne"],
  [275, 384, 19, "blush"], [272, 406, 50, "rose"], [302, 439, 39, "champagne"],
  [338, 466, 51, "champagne"], [363, 477, 21, "blush"], [407, 475, 31, "ivory"],
  [429, 455, 45, "rose"], [412, 423, 28, "blush"], [387, 408, 36, "blush"],

  [289, 177, 78, "champagne"], [352, 198, 59, "blush"], [331, 244, 58, "champagne"],
  [345, 283, 27, "ivory"], [347, 302, 30, "blush"], [282, 282, 107, "rose"],
  [347, 351, 40, "blush"], [346, 406, 80, "champagne"], [397, 441, 52, "ivory"],
  [257, 377, 28, "blush"], [300, 359, 63, "ivory"], [384, 132, 60, "rose"],
  [330, 96, 46, "ivory"], [445, 89, 69, "champagne"], [500, 132, 30, "blush"],

  [327, 129, 31, "blush"], [366, 101, 22, "blush"], [385, 91, 24, "blush"],
  [403, 80, 20, "blush"], [405, 99, 24, "ivory"], [420, 114, 23, "blush"],
  [486, 109, 23, "blush"], [471, 128, 29, "ivory"], [355, 122, 44, "ivory"],
  [346, 158, 26, "blush"], [329, 146, 18, "blush"], [332, 164, 25, "blush"],
  [272, 202, 25, "ivory"], [291, 213, 19, "blush"], [318, 208, 39, "rose"],
  [296, 223, 18, "blush"], [277, 215, 24, "ivory"], [352, 323, 23, "blush"],
  [329, 320, 34, "blush"], [295, 403, 21, "blush"], [311, 397, 21, "rose"],
  [292, 426, 20, "rose"], [309, 417, 21, "blush"], [360, 454, 26, "blush"],
  [381, 473, 31, "rose"],
];

// Paint the foliage and hydrangeas first so the focal roses sit in front.
const flowers: readonly Flower[] = [
  ["silver-dollar", 412, 425, 80, 108, -20],
  ["seeded-eucalyptus", 562, 462, 105, 81, 38],
  ["ruscus", 651, 482, 107, 39, 6],
  ["waxflower", 481, 435, 67, 80, 16],
  ["pink-hydrangea", 385, 444, 72, 57, -29],
  ["pink-hydrangea", 562, 478, 81, 64, 9],
  ["ivory-hydrangea", 515, 464, 83, 68, -8],
  ["apricot-rosebud", 430, 418, 27, 43, 16],
  ["ivory-garden-rose", 372, 411, 46, 43, 24],
  ["dusty-ranunculus", 375, 390, 28, 27, -23],
  ["pink-garden-rose", 425, 444, 61, 54, -12],
  ["dusty-ranunculus", 461, 454, 44, 43, 12],
  ["mauve-rose", 421, 472, 42, 40, -15],
  ["cream-spray-rose", 491, 438, 40, 39, 27],
  ["ivory-garden-rose", 473, 481, 62, 59, -6],
  ["pink-garden-rose", 568, 452, 51, 46, 25],
  ["blush-ranunculus", 599, 474, 40, 39, 9],
  ["mauve-rose", 619, 462, 32, 32, 23],
  ["cream-spray-rose", 632, 483, 30, 30, -15],
  ["lisianthus-bud", 531, 487, 21, 30, 24],
  ["peach-bud", 665, 486, 23, 25, 33],
  ["wild-rose", 393, 464, 27, 25, -12],
];

export function BalloonArch() {
  return (
    <svg className={styles.flightLayer} viewBox="0 0 800 600" aria-hidden="true" focusable="false">
      {balloons.map(([x, y, diameter, shade]) => {
        // The four cutouts include transparent padding for their soft contact shadows.
        const width = diameter * 1.15;
        return (
          <g data-balloon="" key={x + "-" + y}>
            <image href={"/deko/balloon-" + shade + ".webp"} x={x - width / 2} y={y - width * .52}
              width={width} height={width * 1.09} preserveAspectRatio="none" />
          </g>
        );
      })}
    </svg>
  );
}

export function FlowerArrangement() {
  return (
    <svg className={`${styles.flightLayer} ${styles.flowers}`} viewBox="0 0 800 600" aria-hidden="true" focusable="false">
      {flowers.map(([specimen, x, y, width, height, tilt]) => (
        <g data-flower="" key={x + "-" + y}>
          <image href={`/deko/flowers/${specimen}.webp`} x={x - width / 2} y={y - height / 2}
            width={width} height={height} transform={`rotate(${tilt} ${x} ${y})`} />
        </g>
      ))}
    </svg>
  );
}

const directions = [[-145, 118], [115, 75], [-98, -59], [160, -40], [-55, 130]] as const;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function animateAssembly(section: HTMLElement, onBeat: (index: number) => void) {
  const tracks: Animation[] = [];
  let length = 0;
  function track(element: Element, frames: Keyframe[], at: number, duration: number) {
    const animation = element.animate(frames, { delay: at * 1000, duration: duration * 1000, fill: "both", easing: "ease-in-out" });
    animation.pause();
    animation.currentTime = 0;
    tracks.push(animation);
    length = Math.max(length, at + duration);
  }
  function fly(element: Element, x: number, y: number, at: number, duration: number) {
    const turn = Math.sign(x) * 9;
    track(element, [
      { opacity: 0, transform: `translate(${x}px, ${y}px) rotate(${turn}deg) scale(.94)` },
      { opacity: 1, offset: .2 },
      { transform: `translate(${x * .55}px, ${y * .30 - 3}px) rotate(${turn * .4}deg) scale(.98)`, offset: .5 },
      { opacity: 1, transform: "none" },
    ], at, duration);
  }

  const elements = section.querySelectorAll<SVGGElement>("[data-balloon]");
  // Assemble from the foot to the tip, independently of which balloons overlap in front.
  const arrivals = balloons.map(([x, y, diameter], i) => ({ x, y, diameter, element: elements[i], order: x * .55 - y }))
    .sort((a, b) => a.order - b.order);

  arrivals.forEach(({ x, y, diameter, element }, index) => {
    const [dx, dy] = directions[index % directions.length];
    const reach = .45 + diameter / 120;
    const margin = diameter * .7 + 8;
    const startX = clamp(x + dx * reach, margin, 800 - margin) - x;
    const startY = clamp(y + dy * reach, margin, 600 - margin) - y;
    fly(element, startX, startY, .10 + 1.86 * index / (arrivals.length - 1), .43 + diameter / 410);
  });

  const stems = section.querySelectorAll<SVGGElement>("[data-flower]");
  const firstStem = 2.64;
  const stagger = .12;
  flowers.forEach(([, x, , width, height], index) => {
    const margin = Math.hypot(width, height) / 2 + 4;
    const drift = (index % 2 ? 1 : -1) * (64 + (index % 3) * 20);
    const startX = clamp(x + drift, margin, 800 - margin) - x;
    fly(stems[index], startX, -64 - (index % 4) * 15, firstStem + index * stagger, .34 + width / 750);
  });
  section.querySelectorAll("[data-sign]").forEach((sign, i) => {
    track(sign, [{ opacity: 0 }, { opacity: 1 }], 2.46 + i * .27, .42);
  });

  const beats = [.85, 2.55, firstStem + (flowers.length - 1) * stagger];
  let lastBeat = -1;
  section.dataset.animated = "true";
  const stop = scroll((progress: number) => {
    const time = progress * length;
    for (const animation of tracks) animation.currentTime = time * 1000;
    const beat = beats.filter((start) => time >= start).length;
    if (beat !== lastBeat) {
      lastBeat = beat;
      onBeat(beat);
    }
  }, { target: section, offset: ["start start", "end end"] });

  return () => {
    stop();
    for (const animation of tracks) animation.cancel();
    delete section.dataset.animated;
  };
}
