/** Client work, newest first within each employer. Text lives in the copy files; years are the same everywhere. */
export const WORK_IDS = [
  "simon-kucher-macfit",
  "rbc-precision-pricing",
  "masarat-tafkeer",
  "lifeos-quik",
  "deloitte-tax-engine",
  "andercore-onequote",
  "kurnblick-papenburg",
  "zenadmin-product",
  "code-netro",
] as const;

export type WorkId = (typeof WORK_IDS)[number];

export const WORK_YEARS: Readonly<Record<WorkId, string>> = {
  "simon-kucher-macfit": "2019–2022",
  "rbc-precision-pricing": "2019–2022",
  "masarat-tafkeer": "2025–",
  "lifeos-quik": "2025–",
  "deloitte-tax-engine": "2024",
  "andercore-onequote": "2026",
  "kurnblick-papenburg": "2021–2023",
  "zenadmin-product": "2023",
  "code-netro": "2016–2019",
};
