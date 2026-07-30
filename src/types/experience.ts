export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  /** Formato "YYYY-MM" */
  startDate: string;
  /** Formato "YYYY-MM", o null si es el rol actual */
  endDate: string | null;
  summary: string;
  highlights: string[];
  stack: string[];
}
