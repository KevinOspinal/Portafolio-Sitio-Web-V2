# Portafolio Web — Kevin Alexander Acevedo

Portafolio profesional de Kevin Alexander Acevedo, Full Stack Developer.
Construido con Next.js (App Router) y exportado como sitio 100% estático.

Este repositorio es, a propósito, tan parte del portafolio como el sitio
desplegado: la arquitectura, el tipado y las decisiones técnicas están
documentadas en [ARCHITECTURE.md](./ARCHITECTURE.md) y
[DECISIONS.md](./DECISIONS.md).

## Stack

- **Next.js 16** (App Router) + **TypeScript** estricto, `output: "export"`.
- **Tailwind CSS v4** para estilos.
- **Framer Motion** para animaciones (entrada, reveal on scroll, stagger).
- **lucide-react** + **simple-icons** para iconografía de UI y de marca.
- **ESLint**, **Prettier**, **Husky** + **lint-staged** en pre-commit.
- **Vitest** + **React Testing Library** para tests de componentes clave.
- **GitHub Actions** corriendo lint + test + build en cada push/PR.

## Requisitos

- Node.js 22+
- npm 10+

## Empezar

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Scripts

| Script                 | Qué hace                                                                                |
| ---------------------- | --------------------------------------------------------------------------------------- |
| `npm run dev`          | Servidor de desarrollo (Turbopack).                                                     |
| `npm run build`        | Build de producción; genera el export estático en `out/`.                               |
| `npm start`            | Sirve el build de `npm run build` (modo Next server, útil solo para probar localmente). |
| `npm run lint`         | ESLint.                                                                                 |
| `npm run format`       | Prettier — escribe.                                                                     |
| `npm run format:check` | Prettier — solo verifica (lo que corre en CI).                                          |
| `npm test`             | Vitest, una sola pasada.                                                                |
| `npm run test:watch`   | Vitest en modo watch.                                                                   |

## Cómo actualizar el contenido

**Nada de contenido vive en los componentes.** Para actualizar el sitio, edita
los archivos tipados en `src/content/`, nunca un `.tsx`:

| Quiero cambiar…                  | Edito…                        |
| -------------------------------- | ----------------------------- |
| Nombre, tagline, foto, CV, redes | `src/content/profile.ts`      |
| Experiencia laboral              | `src/content/experience.ts`   |
| Proyectos                        | `src/content/projects.ts`     |
| Skills                           | `src/content/skills.ts`       |
| Educación / certificaciones      | `src/content/education.ts`    |
| Testimonios                      | `src/content/testimonials.ts` |
| Links del navbar                 | `src/content/nav.ts`          |

TypeScript avisa en build si el contenido nuevo no cumple con los tipos de
`src/types/`. Las imágenes van en `public/images/` (perfil, proyectos,
certificados) y el CV en `public/cv/Kevin_Acevedo_CV.pdf`.

Más detalle de por qué el contenido está organizado así en
[DECISIONS.md, ADR-0005](./DECISIONS.md#adr-0005-contenido-centralizado-y-tipado-en-srccontent).

## Variables de entorno

| Variable               | Para qué                                                                                                                       | Default                             |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio ya desplegado. La usan `metadataBase`, `sitemap.ts` y `robots.ts` para generar URLs absolutas correctas. | `https://example.com` (placeholder) |

Configúrala en Vercel (o en tu `.env.local` si quieres probarlo antes) con la
URL real apenas la tengas.

## Testing

```bash
npm test
```

Cobertura actual (no busca ser exhaustiva, sino demostrar el hábito): `cn`
(utilidad de clases), `useTheme` (incluye una regresión del hydration
mismatch real que se encontró y corrigió durante el desarrollo — ver
DECISIONS.md ADR-0004), `Timeline` y `ProjectCard`.

## Deploy

### Vercel (recomendado)

1. Importa el repositorio en [vercel.com/new](https://vercel.com/new).
2. Vercel detecta Next.js automáticamente; no hace falta configurar nada más
   (el `output: "export"` en `next.config.ts` ya le indica que sirva el sitio
   como estático).
3. Después del primer deploy, copia la URL que te da Vercel y configúrala como
   `NEXT_PUBLIC_SITE_URL` en las variables de entorno del proyecto (Project
   Settings → Environment Variables), luego vuelve a desplegar para que
   metadata/sitemap/robots usen la URL real.

### GitHub Pages (alternativa)

1. Con `output: "export"`, `npm run build` genera un sitio 100% estático en
   `out/`.
2. Como este repo no se sirve desde la raíz de `usuario.github.io` sino desde
   `usuario.github.io/<nombre-del-repo>/`, hay que decirle a Next el
   `basePath` correspondiente antes de exportar, por ejemplo:

   ```ts
   // next.config.ts
   const nextConfig: NextConfig = {
     output: "export",
     basePath: process.env.GITHUB_PAGES ? "/Portafolio-Sitio-Web-V2" : "",
     images: { unoptimized: true },
   };
   ```

3. Publica el contenido de `out/` a la rama `gh-pages` (con
   `peaceiris/actions-gh-pages` u otra acción equivalente en un workflow
   separado del de CI) o sube `out/` manualmente desde Settings → Pages.

## Licencia

Proyecto personal de portafolio. El código es de libre consulta como
referencia; el contenido (textos, foto, certificados) es propio de Kevin
Alexander Acevedo.
