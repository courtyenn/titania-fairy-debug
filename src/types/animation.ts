export interface AnimationPattern {
  name: string;
  category: AnimationCategory;
  description: string;
  keyframes: string;
  duration: string;
  timingFunction: string;
  iterationCount?: string;
}

export type AnimationCategory =
  | "attention"
  | "entrance"
  | "exit"
  | "emphasis"
  | "movement"
  | "transform";

export interface AnimationSuggestion {
  patternName: string;
  reasoning: string;
  cssSnippet: string;
}
