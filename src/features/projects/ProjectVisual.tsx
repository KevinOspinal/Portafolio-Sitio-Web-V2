import { cn } from "@/lib/cn";

interface ProjectVisualProps {
  projectId: string;
  /** Etiqueta que marca la portada como esquemática, no como captura real. */
  schemaTag: string;
  className?: string;
}

/**
 * Portadas generadas en CSS para los proyectos sin captura pública.
 *
 * Son esquemáticas a propósito: no inventan métricas ni imitan una captura real
 * (varios son sistemas internos). Cada una representa algo que sí es cierto del
 * proyecto — su forma de datos o su arquitectura — descrito en `content/projects.ts`.
 */

interface VisualProps {
  schemaTag: string;
}

/**
 * Réplica esquemática del dashboard de desperdicio: reproduce su composición
 * (fila de KPIs, cumplimiento por sección contra meta, diagnóstico por máquina)
 * y su código de color, pero con valores ilustrativos. Es un sistema interno de
 * planta: la forma se puede mostrar, las cifras de producción no.
 */

// Secciones reales del proceso de impresión flexográfica. Las dos primeras por
// encima de la meta (rojo) y el resto por debajo (verde), como en el original.
const SECTIONS = [
  { label: "Sellado", height: 74, over: true },
  { label: "Impresión", height: 92, over: true },
  { label: "Laminado", height: 34, over: false },
  { label: "Slitter", height: 30, over: false },
  { label: "Pegado", height: 29, over: false },
  { label: "Corte", height: 12, over: false },
  { label: "Rebobine", height: 6, over: false },
];

const MACHINES = [
  { width: 82, over: true },
  { width: 78, over: true },
  { width: 66, over: true },
  { width: 41, over: false },
];

// Franja superior de cada KPI, en el mismo orden de color que el tablero real.
const KPI_ACCENTS = [
  "bg-blue-500",
  "bg-red-500",
  "bg-blue-500",
  "bg-emerald-500",
];

function DashboardVisual({ schemaTag }: VisualProps) {
  return (
    <div className="flex h-full flex-col gap-2 p-4">
      <div className="flex items-center justify-between gap-3">
        <span className="text-muted-foreground flex items-center gap-1.5 font-mono text-[9px] tracking-wide">
          {/* El tablero real se refresca por WebSocket; el punto lo insinúa. */}
          <span className="relative flex size-1.5">
            <span
              aria-hidden="true"
              className="animate-status-ping absolute inline-flex size-full rounded-full bg-emerald-500"
            />
            <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
          </span>
          mensual
        </span>
        <span className="border-border text-muted-foreground shrink-0 rounded border px-1.5 py-0.5 font-mono text-[9px] tracking-wide">
          {schemaTag}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-1.5">
        {KPI_ACCENTS.map((accent, index) => (
          <div
            key={index}
            className="border-border/70 bg-card overflow-hidden rounded border"
          >
            <span className={cn("block h-[3px]", accent)} />
            <span className="flex flex-col gap-1 p-1.5">
              <span className="bg-foreground/15 h-[3px] w-3/4 rounded-full" />
              <span className="bg-foreground/35 h-1.5 w-1/2 rounded-full" />
            </span>
          </div>
        ))}
      </div>

      <div className="grid flex-1 grid-cols-[1.35fr_1fr] gap-1.5">
        <div className="border-border/70 bg-card relative flex flex-col rounded border p-2">
          <span className="text-muted-foreground font-mono text-[8px] tracking-wide">
            % por sección vs meta
          </span>
          <div className="relative mt-auto flex h-[62%] items-end gap-1">
            {/* Línea de meta: en el original es la referencia contra la que se
                leen las barras, así que sin ella el gráfico no se reconoce. */}
            <span
              aria-hidden="true"
              className="border-t border-dashed border-emerald-500/70"
              style={{
                position: "absolute",
                insetInline: 0,
                bottom: "38%",
              }}
            />
            {SECTIONS.map((section) => (
              <div
                key={section.label}
                className={cn(
                  "flex-1 rounded-sm",
                  section.over ? "bg-red-500/70" : "bg-emerald-500/70",
                )}
                style={{ height: `${section.height}%` }}
              />
            ))}
          </div>
        </div>

        <div className="border-border/70 bg-card flex flex-col gap-1.5 rounded border p-2">
          <span className="text-muted-foreground font-mono text-[8px] tracking-wide">
            % por máquina
          </span>
          <div className="flex flex-col justify-center gap-[5px]">
            {MACHINES.map((machine, index) => (
              <div key={index} className="flex items-center gap-1">
                <span className="bg-foreground/15 h-[3px] w-4 shrink-0 rounded-full" />
                <span className="bg-foreground/[0.06] h-1.5 flex-1 overflow-hidden rounded-full">
                  <span
                    className={cn(
                      "block h-full rounded-full",
                      machine.over ? "bg-red-500/70" : "bg-emerald-500/70",
                    )}
                    style={{ width: `${machine.width}%` }}
                  />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const LAYERS = ["routes", "controllers", "services", "repositories"];

function ArchitectureVisual() {
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 p-6 sm:p-8">
      {LAYERS.map((layer, index) => (
        <div
          key={layer}
          className="border-border/80 bg-background/60 flex items-center gap-3 rounded-md border px-3.5 py-2.5"
          style={{ marginLeft: `${index * 14}px` }}
        >
          <span
            aria-hidden="true"
            className={cn(
              "size-1.5 rounded-full",
              index === 0 ? "bg-accent" : "bg-accent/40",
            )}
          />
          <span className="text-muted-foreground font-mono text-xs">
            {layer}
          </span>
        </div>
      ))}
      <span className="text-muted-foreground/70 mt-1 self-end font-mono text-[10px]">
        tz: UTC−5
      </span>
    </div>
  );
}

/**
 * Réplica esquemática del MES: barra de aplicación, tarjeta de la orden en curso
 * con su progreso, y panel lateral de estado de máquina. Igual que el dashboard,
 * reproduce la disposición y el código de color del sistema real, pero los
 * valores van como barras: los datos de producción no salen de la planta.
 */

const MES_NAV = ["inicio", "producción", "programación", "turno"];

// Los tres botones principales de la orden, en sus colores reales.
const MES_ACTIONS = ["bg-blue-800", "bg-emerald-500/70", "bg-amber-800"];

function MesVisual({ schemaTag }: VisualProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 bg-blue-700 px-3 py-2">
        {/* Genérico a propósito: el tablero real muestra el nombre de la máquina
            de planta, que no hace falta exponer en el portafolio. */}
        <span className="font-mono text-[8px] tracking-wide text-white/90">
          MÁQUINA
        </span>
        <span className="ml-auto flex items-center gap-2">
          {MES_NAV.map((item) => (
            <span
              key={item}
              className="font-mono text-[7px] tracking-wide text-white/70"
            >
              {item}
            </span>
          ))}
          <span className="size-2 rounded-full bg-white/40" />
        </span>
      </div>

      <div className="relative grid flex-1 grid-cols-[1.5fr_1fr] gap-1.5 p-2">
        {/* Toast de "producción iniciada": el sistema confirma cada acción
            transaccional, y es lo que lo distingue de un tablero de solo lectura. */}
        <span className="absolute top-1 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded bg-emerald-600 px-1.5 py-1 shadow-sm">
          <span className="size-1.5 rounded-full bg-white/90" />
          <span className="font-mono text-[7px] text-white">
            producción iniciada
          </span>
        </span>

        <div className="border-border/70 bg-card flex flex-col gap-2 rounded border p-2">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground font-mono text-[8px] tracking-wide">
              datos de la orden
            </span>
            <span className="rounded-full bg-emerald-500/15 px-1.5 py-px font-mono text-[7px] text-emerald-600 dark:text-emerald-400">
              produciendo
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="bg-foreground/25 h-1.5 w-1/3 rounded-full" />
            <span className="bg-foreground/10 h-1.5 w-2/3 rounded-full" />
          </div>

          <div className="mt-2 grid grid-cols-2 gap-2">
            {["cantidad planeada", "cantidad restante"].map((label) => (
              <span key={label} className="flex flex-col gap-1">
                <span className="text-muted-foreground font-mono text-[7px]">
                  {label}
                </span>
                <span className="bg-foreground/15 h-1.5 w-3/4 rounded-full" />
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-col gap-1">
            <span className="text-muted-foreground font-mono text-[7px]">
              progreso de producción
            </span>
            <span className="bg-foreground/[0.07] h-2 w-full overflow-hidden rounded-full">
              {/* Relleno a rayas, igual que la barra real en curso. */}
              <span
                className="block h-full rounded-full"
                style={{
                  width: "38%",
                  backgroundImage:
                    "repeating-linear-gradient(45deg, rgb(37 99 235) 0 3px, rgb(96 165 250) 3px 6px)",
                }}
              />
            </span>
          </div>

          <div className="flex gap-1">
            {MES_ACTIONS.map((tone, index) => (
              <span
                key={index}
                className={cn("h-2.5 flex-1 rounded-sm", tone)}
              />
            ))}
          </div>
        </div>

        <div className="border-border/70 bg-card flex flex-col gap-2 rounded border p-2">
          <span className="text-muted-foreground font-mono text-[8px] tracking-wide">
            estado de máquina
          </span>

          <span className="flex items-center gap-1.5">
            <span className="relative flex size-1.5">
              <span
                aria-hidden="true"
                className="animate-status-ping absolute inline-flex size-full rounded-full bg-emerald-500"
              />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-[7px] text-emerald-600 dark:text-emerald-400">
              conectado
            </span>
          </span>

          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground font-mono text-[7px]">
              velocidad
            </span>
            <span className="bg-foreground/25 h-1.5 w-2/3 rounded-full" />
          </div>

          <div className="mt-auto flex flex-col gap-1">
            <span className="text-muted-foreground font-mono text-[7px]">
              paradas
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-amber-500" />
              <span className="bg-foreground/15 h-1.5 w-1/3 rounded-full" />
            </span>
          </div>
        </div>

        <span className="border-border text-muted-foreground bg-card absolute right-2 bottom-2 rounded border px-1.5 py-0.5 font-mono text-[9px] tracking-wide">
          {schemaTag}
        </span>
      </div>
    </div>
  );
}

// El árbol real de `src/`, que es justo lo que este proyecto quiere enseñar.
const TREE = [
  { depth: 0, label: "src/", accent: true },
  { depth: 1, label: "├─ app/" },
  { depth: 1, label: "├─ features/" },
  { depth: 1, label: "├─ components/" },
  { depth: 1, label: "├─ content/" },
  { depth: 1, label: "├─ hooks/" },
  { depth: 1, label: "├─ lib/" },
  { depth: 1, label: "└─ types/" },
];

function SourceTreeVisual() {
  return (
    <div className="flex h-full flex-col justify-center p-6 font-mono text-xs sm:p-8">
      {TREE.map((node) => (
        <span
          key={node.label}
          className={cn(
            "leading-relaxed",
            node.accent ? "text-accent" : "text-muted-foreground",
          )}
          style={{ paddingLeft: `${node.depth * 14}px` }}
        >
          {node.label}
        </span>
      ))}
    </div>
  );
}

/**
 * Marco de ventana con contenido esquemático. Neutro a propósito: no repite el
 * stack (ya está en los badges) ni el título, y sirve para cualquier proyecto.
 */
function FallbackVisual() {
  return (
    <div className="flex h-full flex-col p-5 sm:p-6">
      <div className="border-border/80 flex items-center gap-1.5 rounded-t-md border border-b-0 px-3 py-2">
        {["bg-foreground/15", "bg-foreground/10", "bg-foreground/10"].map(
          (tone, index) => (
            <span key={index} className={cn("size-1.5 rounded-full", tone)} />
          ),
        )}
      </div>
      <div className="border-border/80 flex flex-1 flex-col justify-center gap-2 rounded-b-md border px-3">
        <span className="bg-accent/40 h-1.5 w-1/3 rounded-full" />
        <span className="bg-foreground/10 h-1.5 w-3/4 rounded-full" />
        <span className="bg-foreground/10 h-1.5 w-2/3 rounded-full" />
      </div>
    </div>
  );
}

const VISUALS: Record<string, (props: VisualProps) => React.JSX.Element> = {
  "mes-produccion-en-linea": MesVisual,
  "dashboard-desperdicio": DashboardVisual,
  "engage-360": ArchitectureVisual,
  "portafolio-web": SourceTreeVisual,
};

export function ProjectVisual({
  projectId,
  schemaTag,
  className,
}: ProjectVisualProps) {
  const Visual = VISUALS[projectId] ?? FallbackVisual;

  return (
    <div
      aria-hidden="true"
      data-project-visual={projectId}
      className={cn(
        "bg-surface relative aspect-video overflow-hidden",
        className,
      )}
    >
      <div className="bg-grid absolute inset-0" />
      <div className="relative h-full">
        <Visual schemaTag={schemaTag} />
      </div>
    </div>
  );
}
