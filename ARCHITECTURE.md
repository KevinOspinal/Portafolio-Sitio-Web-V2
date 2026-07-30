# Arquitectura

Este proyecto usa una **arquitectura por features** (screaming architecture
adaptada a un sitio estático de una sola página): al abrir `src/`, la
estructura de carpetas debe "gritar" qué hace el sitio — Hero, Experiencia,
Proyectos, Skills — no qué framework usa.

## Estructura

```
src/
├── app/            # App Router: layout, page, metadata, sitemap, robots
├── features/        # una carpeta por sección visible del sitio
│   ├── hero/
│   ├── about/
│   ├── experience/
│   ├── projects/
│   ├── skills/
│   ├── education/
│   ├── testimonials/
│   └── contact/
├── components/
│   ├── ui/           # átomos genéricos (Button, Badge, SectionTitle...)
│   └── layout/       # chrome del sitio: Navbar y Footer (no son "features")
├── content/          # contenido tipado (los "datos" del sitio)
├── lib/              # utilidades puras, sin estado ni JSX
├── hooks/             # hooks de React reutilizables
└── types/             # interfaces del dominio
```

## Reglas de dependencia

Estas reglas son la parte más importante de este documento. Existen para que
actualizar contenido nunca implique tocar UI, y para que ninguna feature
termine acoplada a otra.

1. **El contenido nunca vive en los componentes.** Todo texto, fecha, enlace
   e imagen sale de `src/content/*.ts`, tipado contra las interfaces de
   `src/types/`. Actualizar el portafolio (nueva experiencia laboral, nuevo
   proyecto, nueva skill) significa editar un archivo de datos, nunca un
   componente `.tsx`.

2. **Dependencias en una sola dirección.**
   - `features/*` puede importar de `components/ui`, `content`, `lib`,
     `hooks` y `types`.
   - `features/*` **nunca** importa de otra carpeta dentro de `features/*`.
     Si dos secciones necesitan compartir algo, ese algo sube a
     `components/ui`, `lib` o `hooks`.
   - `components/ui` no importa de `features/*` ni de `content/*`: son
     componentes genéricos (`Button`, `Badge`, `SectionTitle`,
     `ThemeToggle`) que no saben nada del dominio "portafolio".
   - `content/*` no importa de React ni de `features/*`: son datos puros.

3. **Cada feature expone una única puerta de entrada.** Una feature exporta
   su componente de sección desde un `index.ts` (su API pública). El resto
   de sus archivos (subcomponentes, helpers locales) son de uso interno y no
   se importan directamente desde `app/page.tsx` ni desde otras features.

   ```ts
   // src/features/experience/index.ts
   export { Experience } from "./Experience";
   ```

4. **Server Components por defecto.** Un componente solo lleva
   `"use client"` cuando necesita interactividad (estado, efectos, listeners
   del navegador) o usa Framer Motion. La directiva se coloca en el nodo más
   pequeño posible — por ejemplo, en el botón que anima al hacer hover, no en
   toda la sección que lo contiene — para maximizar lo que se renderiza en
   el servidor y minimizar el JS enviado al cliente.

## Por qué esta estructura

Un reclutador o líder técnico que revise el repositorio debería poder
predecir, sin leer código, en qué archivo está cada cosa: la experiencia
laboral vive en `content/experience.ts` y se renderiza en
`features/experience/`; un cambio de copy en el hero es un cambio de una
línea en `content/profile.ts`. Esa predictibilidad es el objetivo de la
arquitectura, no un fin en sí mismo.

Las decisiones técnicas de fondo (por qué Next.js, por qué esta arquitectura,
por qué Framer Motion, etc.) están documentadas con su contexto y
consecuencias en [DECISIONS.md](./DECISIONS.md).
