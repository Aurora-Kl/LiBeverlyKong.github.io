import { z } from "astro/zod";
import { parse } from "yaml";

const text = z.string().trim().min(1);

export function parsePageContent<TSchema extends z.ZodType>(
  raw: string,
  schema: TSchema,
): z.infer<TSchema> {
  return schema.parse(parse(raw) ?? {});
}

export const homePageSchema = z.object({
  seo: z.object({ title: text, description: text }),
  profileHeadline: text,
  profileWinkLabel: text,
  contactLinksLabel: text,
  biography: z.object({
    eyebrow: text,
    title: text,
    paragraphs: z.array(text).min(1),
  }),
  interests: z.object({
    eyebrow: text,
    title: text,
    items: z.array(z.object({ label: text, statement: text })).min(1),
  }),
  currently: z.object({ title: text, items: z.array(text).min(1) }),
  news: z.object({ eyebrow: text, title: text, latestLabel: text }),
  publications: z.object({ eyebrow: text, title: text, linkLabel: text }),
  programme: z.object({
    eyebrow: text,
    badge: text,
    title: text,
    description: text,
    linkLabel: text,
    href: z.url({ protocol: /^https?$/ }),
  }),
});

const detailLabelsSchema = z.object({
  highlights: text,
  details: text,
  resources: text,
  topics: text,
  opensInNewTab: text,
});

export const projectsPageSchema = z.object({
  title: text,
  description: text,
  listLabel: text,
  tagsLabel: text,
  detail: z.object({
    backLabel: text,
    statusLabel: text,
    periodLabel: text,
    statusValues: z.object({
      active: text,
      past: text,
      unspecified: text,
    }),
    labels: detailLabelsSchema,
  }),
});

export const researchesPageSchema = z.object({
  title: text,
  description: text,
  count: z.object({ singular: text, plural: text, suffix: text }),
  listLabel: text,
  emptyMessage: text,
});

export const teachingPageSchema = z.object({
  title: text,
  description: text,
  filters: z.object({ recent: text, past: text }),
  recent: z.object({
    title: text,
    singular: text,
    plural: text,
    previouslyTaughtPrefix: text,
  }),
  history: z.object({
    title: text,
    description: text,
    courseSingular: text,
    coursePlural: text,
    offeringSingular: text,
    offeringPlural: text,
    offeredPrefix: text,
  }),
  detail: z.object({
    backLabel: text,
    courseLabel: text,
    termLabel: text,
    statusLabel: text,
    statusValues: z.object({ current: text, recent: text, past: text }),
    otherOfferingsTitle: text,
    labels: detailLabelsSchema,
  }),
});

export const postsPageSchema = z.object({
  title: text,
  description: text,
  detail: z.object({
    allNewsLabel: text,
    publishedLabel: text,
    readingTimeLabel: text,
    readingTimeSuffix: text,
    updatedLabel: text,
    topicsLabel: text,
    backLabel: text,
    shareLabel: text,
    shareTwitterLabel: text,
    shareLinkedInLabel: text,
  }),
});
