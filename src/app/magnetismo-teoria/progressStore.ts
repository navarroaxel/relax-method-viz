import { MAX_BOX } from "@/lib/teoriaStudy";

export type Boxes = Record<string, number>;

export interface ProgressStore {
  getBoxes: () => Boxes;
  getServerBoxes: () => Boxes;
  subscribeBoxes: (cb: () => void) => () => void;
  saveBoxes: (next: Boxes) => void;
}

const EMPTY: Boxes = {};

function parse(raw: string | null): Boxes {
  if (!raw) return EMPTY;
  try {
    const data: unknown = JSON.parse(raw);
    if (typeof data !== "object" || data === null) return EMPTY;
    const out: Boxes = {};
    for (const [k, v] of Object.entries(data)) {
      if (typeof v === "number") out[k] = Math.max(0, Math.min(MAX_BOX, v));
    }
    return out;
  } catch {
    return EMPTY;
  }
}

/** Un store de progreso (cajas de Leitner) persistido en `localStorage[key]`. */
export function createProgressStore(key: string, event: string): ProgressStore {
  let cachedRaw: string | null = null;
  let cached: Boxes = EMPTY;

  return {
    getBoxes() {
      let raw: string | null = null;
      try {
        raw = localStorage.getItem(key);
      } catch {
        return cached;
      }
      if (raw !== cachedRaw) {
        cachedRaw = raw;
        cached = parse(raw);
      }
      return cached;
    },
    getServerBoxes() {
      return EMPTY;
    },
    subscribeBoxes(cb) {
      window.addEventListener(event, cb);
      window.addEventListener("storage", cb);
      return () => {
        window.removeEventListener(event, cb);
        window.removeEventListener("storage", cb);
      };
    },
    saveBoxes(next) {
      try {
        const raw = JSON.stringify(next);
        localStorage.setItem(key, raw);
        cachedRaw = raw;
        cached = next;
      } catch {
        // Sin almacenamiento: el progreso vive solo en esta sesión.
        cached = next;
      }
      window.dispatchEvent(new Event(event));
    },
  };
}

const stores = new Map<string, ProgressStore>();

export function getProgressStore(key: string): ProgressStore {
  let store = stores.get(key);
  if (!store) {
    store = createProgressStore(key, `${key}:change`);
    stores.set(key, store);
  }
  return store;
}
