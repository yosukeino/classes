export interface BootcampTool {
  badge: string;
  keyword: string;
  accent: "blue" | "teal" | "amber";
  formulaParts: {
    text: string;
    variant: "dark" | "accent" | "soft" | "plain";
  }[];
  description: string;
  exampleHtml: string;
}

export interface BootcampTrap {
  icon: "alert" | "bulb";
  title: string;
  body: string;
}

export interface BootcampExercise {
  id: string;
  num: string;
  tag: string;
  topicTitle: string;
  focusBadge: string;
  promptEn: string;
  promptJa: string;
  placeholder?: string;
  vocabHints: { en: string; ja: string }[];
  weakIdea: {
    ja: string;
    teacherNudge: string;
  };
  strongIdea: {
    ja: string;
    whyBetter: string;
  };
  lv1: {
    label: string;
    en: string;
    ja: string;
  };
  lv2: {
    label: string;
    en: string;
    ja: string;
  };
  lv3A: {
    badge: string;
    en: string;
    ja: string;
  };
  lv3B: {
    badge: string;
    en: string;
    ja: string;
  };
  checkpoints: string[];
}

export interface BootcampPitfall {
  num: string;
  title: string;
  desc: string;
}

export interface BootcampCoachingStep {
  step: string;
  time: string;
  title: string;
  script: string;
}

export interface BootcampEpisodeConfig {
  episodeId: "ep1" | "ep2" | "ep3";
  printTitle: string;
  strategyCalloutLead: string;
  strategyCalloutBody: string;
  toolsSectionTitle: string;
  toolsSectionSub: string;
  tools: BootcampTool[];
  traps: [BootcampTrap, BootcampTrap];
  practiceSectionTitle: string;
  practiceSectionSub: string;
  selfChecks: [string, string, string];
  exercises: BootcampExercise[];
  guideSectionTitle: string;
  guideSectionSub: string;
  pitfalls: BootcampPitfall[];
  coachingSteps: BootcampCoachingStep[];
}

export const WRITING_SERIES_LINKS = [
  {
    id: "ep1" as const,
    num: "Ep.1",
    title: "理由を述べる（Sec.01）",
    href: "/materials/hs-writing-ep1-reasons",
  },
  {
    id: "ep2" as const,
    num: "Ep.2",
    title: "例示で具体化する（Sec.09）",
    href: "/materials/hs-writing-ep2-examples",
  },
  {
    id: "ep3" as const,
    num: "Ep.3",
    title: "手段・目的を表す（Sec.04・05）",
    href: "/materials/hs-writing-ep3-means-purpose",
  },
];
