export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  /** Cómo se conocieron, ej. "Trabajó con Kevin en el mismo equipo". */
  relationship: string;
}
