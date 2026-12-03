import { useSyncExternalStore } from "react";
import { palettes } from "./content";
import { decorDesigns } from "./DesignerPreview";

const storageKey = "deko-designer";
const changes = new EventTarget();
let selection = "";

function subscribe(notify: () => void) {
  changes.addEventListener("change", notify);
  return () => changes.removeEventListener("change", notify);
}

function readSelection() {
  if (selection) return selection;
  try {
    return sessionStorage.getItem(storageKey) ?? "";
  } catch {
    return "";
  }
}

function selectDesign(style: number, palette: number) {
  selection = `${decorDesigns[style].id}/${palettes[palette].id}`;
  try {
    sessionStorage.setItem(storageKey, selection);
  } catch {
    // Private browsing can restrict storage. The current selection stays in memory.
  }
  changes.dispatchEvent(new Event("change"));
}

export function useDesignerSelection() {
  const saved = useSyncExternalStore(subscribe, readSelection, () => "");
  const [designId, paletteId] = saved.split("/");
  const style = Math.max(0, decorDesigns.findIndex((item) => item.id === designId));
  const palette = Math.max(0, palettes.findIndex((item) => item.id === paletteId));
  return { style, palette, selectDesign };
}
