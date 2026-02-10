import type {
  AnimationInfo,
  InspectedValues,
  KeyframeRule,
} from "../types/inspector.ts";

export function inspectElement(el: Element): InspectedValues {
  const rect = el.getBoundingClientRect();

  return {
    x: Math.round(rect.left + window.scrollX),
    y: Math.round(rect.top + window.scrollY),
    width: Math.round(rect.width),
    height: Math.round(rect.height),
    animations: getAnimationInfo(el),
  };
}

function getAnimationInfo(el: Element): AnimationInfo[] {
  const animations = el.getAnimations();

  if (animations.length > 0) {
    return animations.map((anim) => {
      const effect = anim.effect as KeyframeEffect | null;
      const timing = effect?.getTiming();
      const keyframes = effect?.getKeyframes() ?? [];

      return {
        name:
          anim instanceof CSSAnimation ? anim.animationName : (anim.id || "unnamed"),
        duration: formatDuration(timing?.duration),
        timingFunction:
          typeof timing?.easing === "string" ? timing.easing : "linear",
        delay: `${timing?.delay ?? 0}ms`,
        iterationCount:
          timing?.iterations === Infinity
            ? "infinite"
            : String(timing?.iterations ?? 1),
        direction: (timing?.direction as string) ?? "normal",
        fillMode: (timing?.fill as string) ?? "none",
        playState: anim.playState,
        keyframeRules: keyframes.map((kf) => {
          const props: Record<string, string> = {};
          for (const [key, value] of Object.entries(kf)) {
            if (
              key !== "offset" &&
              key !== "computedOffset" &&
              key !== "easing" &&
              key !== "composite" &&
              value !== undefined &&
              value !== null
            ) {
              props[key] = String(value);
            }
          }
          return {
            offset: kf.offset !== null ? `${kf.offset * 100}%` : "auto",
            properties: props,
          } satisfies KeyframeRule;
        }),
      } satisfies AnimationInfo;
    });
  }

  // Fallback: parse from stylesheets
  return getAnimationsFromStyleSheets(el);
}

function formatDuration(duration: number | CSSNumericValue | string | undefined): string {
  if (typeof duration === "number") return `${duration}ms`;
  if (duration === undefined) return "0ms";
  return String(duration);
}

function getAnimationsFromStyleSheets(el: Element): AnimationInfo[] {
  const computed = getComputedStyle(el);
  const animName = computed.animationName;

  if (!animName || animName === "none") return [];

  const names = animName.split(",").map((n) => n.trim());
  const durations = computed.animationDuration.split(",").map((d) => d.trim());
  const timings = computed.animationTimingFunction.split(",").map((t) => t.trim());
  const delays = computed.animationDelay.split(",").map((d) => d.trim());
  const iterations = computed.animationIterationCount.split(",").map((i) => i.trim());
  const directions = computed.animationDirection.split(",").map((d) => d.trim());
  const fills = computed.animationFillMode.split(",").map((f) => f.trim());
  const states = computed.animationPlayState.split(",").map((s) => s.trim());

  return names.map((name, i) => ({
    name,
    duration: durations[i % durations.length] ?? "0s",
    timingFunction: timings[i % timings.length] ?? "ease",
    delay: delays[i % delays.length] ?? "0s",
    iterationCount: iterations[i % iterations.length] ?? "1",
    direction: directions[i % directions.length] ?? "normal",
    fillMode: fills[i % fills.length] ?? "none",
    playState: states[i % states.length] ?? "running",
    keyframeRules: findKeyframeRules(name),
  }));
}

function findKeyframeRules(name: string): KeyframeRule[] {
  const rules: KeyframeRule[] = [];

  try {
    for (let s = 0; s < document.styleSheets.length; s++) {
      const sheet = document.styleSheets[s]!;
      try {
        const cssRules = sheet.cssRules;
        for (let r = 0; r < cssRules.length; r++) {
          const rule = cssRules[r]!;
          if (
            rule instanceof CSSKeyframesRule &&
            rule.name === name
          ) {
            for (let k = 0; k < rule.cssRules.length; k++) {
              const keyframe = rule.cssRules[k]!;
              if (keyframe instanceof CSSKeyframeRule) {
                const props: Record<string, string> = {};
                for (let j = 0; j < keyframe.style.length; j++) {
                  const prop = keyframe.style[j]!;
                  props[prop] = keyframe.style.getPropertyValue(prop);
                }
                rules.push({
                  offset: keyframe.keyText,
                  properties: props,
                });
              }
            }
          }
        }
      } catch {
        // Cross-origin stylesheet, skip
      }
    }
  } catch {
    // Stylesheet access error, skip
  }

  return rules;
}
