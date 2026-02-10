export type InspectableProperty = "x" | "y" | "width" | "height" | "animations";

export interface InspectedValues {
  x: number;
  y: number;
  width: number;
  height: number;
  animations: AnimationInfo[];
}

export interface AnimationInfo {
  name: string;
  duration: string;
  timingFunction: string;
  delay: string;
  iterationCount: string;
  direction: string;
  fillMode: string;
  playState: string;
  keyframeRules: KeyframeRule[];
}

export interface KeyframeRule {
  offset: string;
  properties: Record<string, string>;
}
