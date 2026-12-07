# Registro de decisiones técnicas (ADR ligero)

Cada entrada documenta una decisión de arquitectura con el formato
**Contexto → Decisión → Consecuencias**. El objetivo de este archivo es que
cualquier persona que revise el repositorio entienda no solo _qué_ se
construyó, sino _por qué_, y pueda cuestionar esas decisiones en una
entrevista técnica.

---

## ADR-0001: Next.js (App Router) con export estático

**Contexto.** El portafolio es un sitio de una sola página, sin backend,
sin datos que cambien en tiempo de ejecución y sin necesidad de
autenticación ni de un servidor persistente. El público objetivo (reclutadores,
líderes técnicos) necesita que el sitio cargue rápido y esté disponible sin
fricción, idealmente en un hosting gratuito y de despliegue trivial.

**Decisión.** Usar Next.js 15+ con App Router y `output: "export"` en
`next.config.ts`. Esto genera HTML/CSS/JS estático en `out/`, desplegable en
Vercel o GitHub Pages sin ningún servidor Node en producción. Como
consecuencia directa, `next/image` corre con `images.unoptimized: true`
(no hay servidor de optimización de imágenes en producción), así que las
imágenes se sirven pre-optimizadas en `public/images/`.

**Consecuencias.**

- Ganamos: despliegue trivial, coste cero, superficie de ataque mínima
  (no hay servidor que mantener ni parchear).
- Perdemos: cualquier funcionalidad que dependa de Server Actions,
  rutas API dinámicas, o revalidación incremental (ISR). No es una
  pérdida real aquí porque el sitio no las necesita, pero es la razón
  por la que el formulario de contacto usa `mailto:` en vez de un backend
  propio (ver ADR-0006).
- Next.js se eligió sobre alternativas como Astro o Vite+React puro
  porque además de servir como sitio, el propio código del proyecto es
  parte de la demostración: App Router, Metadata API, y las convenciones
  de Server/Client Components son herramientas que el candidato ya usa en
  producción (Nuxt es el equivalente usado en el trabajo actual) y que se
  quieren mostrar en su variante de React.

---

## ADR-0002: Arquitectura por features (screaming architecture)

**Contexto.** El repositorio es tan parte de la evaluación como el sitio
desplegado. Una estructura genérica de Next.js (todo en `app/` y
`components/` sin más organización) no comunica intención ni escala bien a
medida que el sitio crece de sección en sección.

**Decisión.** Organizar `src/` por feature (una carpeta por sección visible
del sitio: `hero`, `about`, `experience`, `projects`, `skills`, `education`,
`contact`), separando estrictamente contenido (`content/`), dominio
(`types/`) y presentación (`features/`, `components/ui/`). Las reglas de
dependencia unidireccional están documentadas en
[ARCHITECTURE.md](./ARCHITECTURE.md).

**Consecuencias.**

- Ganamos: cualquiera que abra el repo predice dónde está cada cosa sin
  leer código; actualizar contenido (nueva experiencia, nuevo proyecto)
  nunca requiere tocar un componente.
- Perdemos: hay más carpetas y más ceremonia (`index.ts` por feature) de la
  que un sitio de este tamaño necesitaría si solo importara "que funcione".
  Se acepta ese coste porque el objetivo explícito del proyecto es
  demostrar organización de código, no solo entregar un sitio.
- Riesgo aceptado: con siete features y un solo desarrollador, la regla de
  "una feature nunca importa de otra" es fácil de mantener a mano; en un
  proyecto más grande o con más gente se reforzaría con un linter de
  límites de módulo (p. ej. `eslint-plugin-boundaries`), que aquí se omite
  por sobre-ingeniería.

---

## ADR-0003: Framer Motion para animación, no CSS puro

**Contexto.** El sitio necesita animaciones de entrada, reveal-on-scroll y
micro-interacciones sutiles, todas respetando `prefers-reduced-motion`.
CSS puro (`@keyframes` + `IntersectionObserver` manual) puede lograr lo
mismo con cero dependencias adicionales.

**Decisión.** Usar Framer Motion (`motion/react`) para las animaciones,
en componentes cliente aislados al nodo más pequeño posible (ver regla 4 en
ARCHITECTURE.md).

**Consecuencias.**

- Ganamos: `whileInView` con `viewport={{ once: true }}` reemplaza
  `IntersectionObserver` manual; `staggerChildren` reemplaza
  `animation-delay` calculado a mano en cada hijo; la API declarativa es
  más legible y menos propensa a bugs de timing que orquestar CSS a mano.
  El respeto a `prefers-reduced-motion` se centraliza en un solo hook
  (`useReducedMotion` de Framer Motion) en vez de repetir la media query en
  cada archivo CSS.
- Perdemos: bytes de JS adicionales en el bundle cliente, y el motivo por el
  que solo los nodos que animan llevan `"use client"` — el resto del sitio
  se sigue renderizando en servidor.
- Alternativa descartada: CSS puro se descartó no por incapacidad técnica,
  sino porque con 7+ secciones animadas el código de orquestación (stagger,
  reduced-motion, reveal) terminaría reimplementando a mano lo que Framer
  Motion ya resuelve, sin beneficio real en performance para un sitio de
  este tamaño.

---

## ADR-0004: Theming con `localStorage` + `prefers-color-scheme` y script inline anti-flash

**Contexto.** El sitio necesita modo oscuro/claro persistente. El riesgo
técnico conocido de cualquier toggle de tema en SSR/SSG es el "flash" de
tema incorrecto: el HTML se sirve con un tema por defecto y React lo corrige
después de hidratar, causando un parpadeo visible.

**Decisión.** Guardar la preferencia en `localStorage`; si no existe,
usar `prefers-color-scheme` del sistema. Un script inline en `<head>`, con
`next/script` y `strategy="beforeInteractive"`, lee esa preferencia y aplica
la clase `dark` al `<html>` antes de que React hidrate, evitando el flash.
El hook `useTheme` (en `src/hooks/`) sincroniza el estado de React con esa
misma fuente de verdad para que el toggle (`components/ui/ThemeToggle`)
pueda leer y cambiar el tema después de la hidratación.

Un `<script>` HTML crudo dentro de un Server Component **no funciona** para
esto: React nunca lo ejecuta en el cliente ("Encountered a script tag while
rendering a React component" — se detectó este error exacto en la revisión
manual en navegador de esta fase). `next/script` con `beforeInteractive` es
el único mecanismo del App Router pensado para código que debe correr antes
de la hidratación.

**Consecuencias.**

- Ganamos: cero flash de tema incorrecto, incluso en un sitio 100% estático
  sin servidor que pueda leer cookies antes de responder.
- Perdemos: es el único script inline permitido en todo el proyecto ("no
  CSS inline" no aplica a este caso puntual, que es JS mínimo e intencional
  por una razón técnica documentada aquí, no un atajo).

---

## ADR-0005: Contenido centralizado y tipado en `src/content/`

**Contexto.** El portafolio va a cambiar con el tiempo (nueva experiencia
laboral, nuevos proyectos, nuevas skills) y no debe requerir tocar JSX cada
vez. Tampoco hay un CMS: el contenido es de un único autor y cambia con
poca frecuencia, por lo que un CMS externo sería sobre-ingeniería.

**Decisión.** Todo el contenido vive en archivos `.ts` en `src/content/`
(no `.json`, no MDX, no CMS), tipado contra interfaces de `src/types/`.
Esto da autocompletado y errores de compilación si un dato no cumple la
forma esperada (por ejemplo, un proyecto sin `stack` o con una fecha en
formato incorrecto).

**Consecuencias.**

- Ganamos: actualizar el sitio es editar un array tipado; TypeScript avisa
  en build si el contenido nuevo rompe el contrato de datos.
- Perdemos: cualquier edición de contenido requiere un commit y un rebuild
  (no hay edición en caliente vía panel de administración). Aceptable
  porque el sitio no lo necesita.

**Camino a i18n (ES/EN).** Ya implementado: se tomó la variante
`content/es/*.ts` + `content/en/*.ts` con el mismo shape de tipos. Ver
ADR-0007.

---

## ADR-0006: Contacto vía `mailto:` sin backend; Formspree evaluado y descartado por ahora

**Contexto.** El sitio no tiene servidor (ADR-0001), así que un formulario
de contacto tradicional (POST a una API propia) no es viable sin añadir
infraestructura solo para este propósito.

**Decisión.** La sección de contacto usa un enlace `mailto:` directo más un
botón de "copiar correo" (clipboard API, en un componente cliente aislado).
Se evaluó Formspree (o un servicio equivalente de formularios estáticos)
como alternativa para tener un formulario real sin backend propio, pero se
deja **desactivado/no implementado** en esta fase.

**Consecuencias.**

- Ganamos: cero dependencias externas, cero credenciales o API keys que
  gestionar, funciona con el sitio 100% estático tal cual está.
- Perdemos: la fricción de abrir el cliente de correo del visitante en vez
  de un formulario in-page. Se acepta porque el volumen esperado de
  contacto es bajo y el público (reclutadores) está acostumbrado a este
  patrón en portafolios.
- Si en el futuro se activa Formspree: requeriría una cuenta, un
  `action="https://formspree.io/f/..."` en un `<form>` cliente, y
  documentar la nueva dependencia externa aquí mismo, actualizando este ADR
  en vez de crear uno nuevo redundante.

---

## ADR-0007: i18n ES/EN con rutas prerenderizadas (`/` y `/en`), no con estado de cliente

**Contexto.** Parte del público objetivo son reclutadoras que no leen
español. El requisito es poder cambiar de idioma desde el propio sitio, de
forma inmediata. Con export estático (ADR-0001) no hay middleware ni
negociación de cabeceras: el idioma tiene que resolverse con rutas
explícitas o enteramente en el cliente.

**Decisión.** Dos páginas prerenderizadas que comparten el mismo árbol de
componentes: `/` en español y `/en` en inglés. El contenido se duplica por
idioma en `content/es/*` y `content/en/*`, y `getContent(locale)` los expone
detrás de un `Record<Locale, Content>`. Cada sección recibe `locale` como
prop y sigue siendo Server Component. El selector del navbar son enlaces
reales a ambas rutas, pero intercepta el click para navegar con
`router.push(href, { scroll: false })`.

El español se queda en `/` en vez de moverse a `/es`: un segmento dinámico
`[locale]` habría sido más regular, pero rompería los enlaces al portafolio
ya compartidos y, sin middleware, obligaría a un redirect en cliente desde
la raíz.

**Consecuencias.**

- Ganamos: la versión en inglés es una URL compartible e indexable, con su
  propio `<title>`, descripción, `hreflang` y entrada en el sitemap — cosa
  que un toggle puramente de cliente no da. Todo el contenido sigue
  renderizándose en servidor. `Record<Locale, Content>` hace que olvidar una
  traducción sea un error de compilación, no un bug silencioso.
- Ganamos también: con `scroll: false` y estructura idéntica entre idiomas,
  cambiar de idioma deja al visitante exactamente en la misma posición de
  lectura, ya traducida. Es lo que hace que se sienta un cambio en caliente
  y no una navegación.
- Perdemos: `<html lang>` no puede variar por ruta, porque con export
  estático sólo existe un root layout y es él quien renderiza `<html>`. Se
  ajusta en cliente con `<HtmlLang>`; los lectores de pantalla leen el DOM
  vivo, así que el idioma anunciado es correcto, pero el HTML servido lleva
  `lang="es"` hasta que hidrata. Es el precio de mantener el español en `/`.
- Perdemos: el contenido está duplicado, así que una experiencia nueva hay
  que escribirla dos veces. Se mitiga donde el contenido no es realmente
  traducible: `content/en/skills.ts` deriva de la lista en español y sólo
  traduce los nombres que cambian, para que añadir una tecnología no exija
  tocar los dos idiomas.

---

## ADR-0008: Carrusel de capturas con `scroll-snap` nativo y `<dialog>`, sin librería

**Contexto.** Zenda y SuperZenda son productos con muchas pantallas, y una
sola portada no los representa: el valor está en recorrer el flujo (mesa,
cocina, caja, reportes). Hacía falta mostrar varias capturas por tarjeta,
cada una con su rótulo, ampliables a tamaño completo y cómodas de deslizar
en el celular. Las librerías de carrusel (Embla, Swiper) resuelven esto, pero
suman JavaScript y una API propia para algo que el navegador ya sabe hacer.

**Decisión.** Un componente cliente, `features/projects/ProjectCarousel`,
montado sobre un contenedor con `overflow-x: auto` y
`scroll-snap-type: x mandatory`. El deslizamiento táctil, la inercia, el
trackpad y el "imán" a cada captura los hace el navegador; el componente
solo deriva el índice visible de `scrollLeft` y mueve el scroll desde las
flechas, los puntos y el teclado. La vista ampliada es un `<dialog>` nativo
con `showModal()`. Las capturas se declaran en `content/*/projects.ts` como
`screenshots` (con `alt` descriptivo y `caption` visible) y tienen prioridad
sobre `image`.

**Consecuencias.**

- Ganamos: cero dependencias nuevas; el gesto se siente nativo en cada
  plataforma porque _es_ el nativo. El `<dialog>` trae gratis el foco
  atrapado, el cierre con Escape, la capa superior (no le afectan el
  `overflow` ni los `transform` de la tarjeta) y la devolución del foco al
  cerrar.
- Perdemos: el `loading="lazy"` del navegador no sirve dentro de un scroll
  horizontal — una captura recortada por el contenedor no "entra" al
  viewport hasta que se desliza hasta ella, y aparecería en blanco a mitad
  del gesto. Se resuelve a mano: solo se renderiza la portada hasta que la
  tarjeta se acerca, y después la captura visible y sus vecinas. Es lógica
  propia que una librería ya traería.
- Perdemos: el bucle infinito (de la última volver a la primera) no es
  natural con `scroll-snap` y se omite: las flechas se ocultan en los
  extremos.
- Las capturas son de los negocios de demostración (Fogón Andino,
  Supermercado El Ahorro y Boutique Alameda), con datos ficticios, y se
  sirven pre-optimizadas en WebP 1600×900 por el export estático (ADR-0001).
