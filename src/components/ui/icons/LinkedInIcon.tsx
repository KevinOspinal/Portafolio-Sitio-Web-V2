interface LinkedInIconProps {
  className?: string;
}

/**
 * LinkedIn retiró su logo de simple-icons y lucide no incluye logos de marca
 * en esta versión (ver DECISIONS.md). En vez de reconstruir el path oficial
 * de memoria (riesgo de un SVG incorrecto), se usa una insignia local con el
 * texto "in", el mismo patrón que el resto de los IconLink.
 */
export function LinkedInIcon({ className }: LinkedInIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" fill="currentColor" />
      <text
        x="12"
        y="16.7"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="700"
        fill="var(--color-background)"
        fontFamily="var(--font-sans), system-ui, sans-serif"
      >
        in
      </text>
    </svg>
  );
}
