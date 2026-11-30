/** Renders /api/stats for the private dashboard. Text only (textContent), never HTML from the data. */
import type { DaySummary, Ranked, Rankings } from "../lib/analytics/summary.ts";

const TOKEN_KEY = "omar-abdo-stats-token";
const DAY_MS = 86_400_000;

interface StatsResponse {
  readonly days: readonly DaySummary[];
  readonly total: Omit<DaySummary, "date">;
}

const SECTIONS: readonly (readonly [keyof Rankings, string])[] = [
  ["paths", "Pages"],
  ["refs", "Ref codes (who opened your links)"],
  ["referrers", "Referrers"],
  ["countries", "Countries"],
  ["cities", "Cities"],
  ["events", "Clicks and scroll depth"],
  ["devices", "Devices"],
];

const isStatsResponse = (candidate: unknown): candidate is StatsResponse =>
  typeof candidate === "object" &&
  candidate !== null &&
  "days" in candidate &&
  "total" in candidate;

const createElement = <Tag extends keyof HTMLElementTagNameMap>(
  tag: Tag,
  text = "",
): HTMLElementTagNameMap[Tag] => {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
};

const countEvents = (events: readonly Ranked[], names: readonly string[]): number =>
  events.filter(({ key }) => names.includes(key)).reduce((sum, { count }) => sum + count, 0);

const renderFigures = (total: StatsResponse["total"]): HTMLElement => {
  const figures = createElement("div");
  figures.className = "stats-figures";
  const entries: readonly (readonly [string, number])[] = [
    ["Visitors", total.visitors],
    ["Page views", total.pageviews],
    ["CV downloads", countEvents(total.rankings.events, ["cv-download"])],
    ["Contact clicks", countEvents(total.rankings.events, ["email", "whatsapp", "linkedin"])],
  ];
  figures.append(
    ...entries.map(([label, value]) => {
      const cell = createElement("div");
      cell.append(createElement("p", String(value)), createElement("span", label));
      return cell;
    }),
  );
  return figures;
};

const renderTable = (title: string, rows: readonly Ranked[]): HTMLElement => {
  const section = createElement("section");
  const list = createElement("ol");
  list.append(
    ...rows.map((row) => {
      const item = createElement("li");
      item.append(createElement("span", row.key), createElement("strong", String(row.count)));
      return item;
    }),
  );
  section.append(
    createElement("h2", title),
    rows.length === 0 ? createElement("p", "Nothing yet.") : list,
  );
  return section;
};

const renderDays = (days: readonly DaySummary[]): HTMLElement =>
  renderTable(
    "Page views per day",
    days.map((day) => ({
      key: `${day.date} · ${String(day.visitors)} visitors`,
      count: day.pageviews,
    })),
  );

const render = (target: HTMLElement, stats: StatsResponse): void => {
  target.replaceChildren(
    renderFigures(stats.total),
    renderDays(stats.days),
    ...SECTIONS.map(([key, title]) => renderTable(title, stats.total.rankings[key])),
  );
};

const loadStats = async (token: string, days: number): Promise<StatsResponse | number> => {
  const from = new Date(Date.now() - (days - 1) * DAY_MS).toISOString().slice(0, 10);
  const response = await fetch(`/api/stats?from=${from}`, {
    headers: { authorization: `Bearer ${token}` },
  });
  if (!response.ok) return response.status;
  const body: unknown = await response.json();
  return isStatsResponse(body) ? body : 500;
};

const showStats = async (form: HTMLFormElement, output: HTMLElement): Promise<void> => {
  const fields = new FormData(form);
  const entry = fields.get("token");
  const token = typeof entry === "string" ? entry : "";
  const result = await loadStats(token, Number(fields.get("days") ?? 30));
  if (typeof result === "number") {
    const message = result === 401 ? "Wrong token." : `The stats API answered ${String(result)}.`;
    output.replaceChildren(createElement("p", message));
    return;
  }
  localStorage.setItem(TOKEN_KEY, token);
  render(output, result);
};

const form = document.querySelector<HTMLFormElement>("#stats-form");
const output = document.querySelector<HTMLElement>("#stats-output");
const tokenInput = document.querySelector<HTMLInputElement>("#stats-token");

if (form !== null && output !== null && tokenInput !== null) {
  tokenInput.value = localStorage.getItem(TOKEN_KEY) ?? "";
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    void showStats(form, output);
  });
  if (tokenInput.value !== "") void showStats(form, output);
}
