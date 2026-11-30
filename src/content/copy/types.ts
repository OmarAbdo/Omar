import type { ProjectId } from "../projects.ts";
import type { WorkId } from "../work.ts";

export interface PageMetaCopy {
  readonly title: string;
  readonly description: string;
}

export interface HeroCopy {
  readonly name: string;
  readonly statement: string;
  readonly summary: string;
  readonly emailCta: string;
  readonly cvCta: string;
}

export interface FigureCopy {
  readonly figure: string;
  readonly caption: string;
}

export interface WorkEntryCopy {
  readonly org: string;
  readonly place: string;
  readonly what: string;
  readonly note: string;
}

export interface ProjectEntryCopy {
  readonly tagline: string;
  readonly summary: string;
  readonly proof: string;
}

export interface ListSectionCopy<Id extends string, Entry> {
  readonly heading: string;
  readonly entries: Readonly<Record<Id, Entry>>;
}

export interface ContactCopy {
  readonly heading: string;
  readonly body: string;
  readonly cvPdf: string;
  readonly elsewhere: string;
}

export interface HomeCopy {
  readonly meta: PageMetaCopy;
  readonly hero: HeroCopy;
  readonly figures: { readonly label: string; readonly entries: readonly FigureCopy[] };
  readonly work: ListSectionCopy<WorkId, WorkEntryCopy>;
  readonly projects: ListSectionCopy<ProjectId, ProjectEntryCopy> & { readonly linkLabel: string };
  readonly contact: ContactCopy;
  readonly writing: WritingTeaserCopy;
}

export interface WritingTeaserCopy {
  readonly heading: string;
  readonly allLink: string;
  readonly minutes: string;
  /** Shown where the articles are in another language than the page. */
  readonly languageNote: string | null;
}

export interface NavCopy {
  readonly label: string;
  readonly work: string;
  readonly projects: string;
  readonly writing: string;
  readonly cv: string;
  readonly contact: string;
}

export interface ChromeCopy {
  readonly brand: string;
  readonly skipLink: string;
  readonly nav: NavCopy;
  readonly languageLabel: string;
  readonly role: string;
  readonly city: string;
  readonly privacy: string;
}

export interface SiteCopy {
  readonly chrome: ChromeCopy;
  readonly home: HomeCopy;
}
