import "@testing-library/jest-dom/vitest";

import * as React from "react";
import { vi } from "vitest";

// next/image depende de infraestructura de runtime de Next (loader, config)
// que no existe fuera de `next build`/`next dev`. En tests solo nos importa
// que el <img> final tenga el src/alt correctos, así que se reemplaza por
// un elemento nativo equivalente.
vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) =>
    React.createElement("img", props),
}));

// jsdom no implementa IntersectionObserver; Framer Motion lo usa internamente
// para whileInView (ver components/ui/Reveal.tsx), así que cualquier test que
// renderice un árbol con Reveal necesita este stub para no fallar.
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

vi.stubGlobal("IntersectionObserver", IntersectionObserverStub);
