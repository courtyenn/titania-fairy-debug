import type { AnimationPattern, AnimationCategory } from "../../types/animation.ts";

export const ANIMATION_PATTERNS: AnimationPattern[] = [
  // Attention
  { name: "bounce", category: "attention", description: "Bounces element up and down", keyframes: "0%,20%,50%,80%,100%{transform:translateY(0)}40%{transform:translateY(-20px)}60%{transform:translateY(-10px)}", duration: "1s", timingFunction: "ease" },
  { name: "flash", category: "attention", description: "Flashes element opacity", keyframes: "0%,50%,100%{opacity:1}25%,75%{opacity:0}", duration: "1s", timingFunction: "ease" },
  { name: "pulse", category: "attention", description: "Gentle scale pulse", keyframes: "0%{transform:scale(1)}50%{transform:scale(1.05)}100%{transform:scale(1)}", duration: "1s", timingFunction: "ease-in-out" },
  { name: "rubberBand", category: "attention", description: "Stretchy rubber band effect", keyframes: "0%{transform:scaleX(1)}30%{transform:scaleX(1.25) scaleY(0.75)}40%{transform:scaleX(0.75) scaleY(1.25)}50%{transform:scaleX(1.15) scaleY(0.85)}65%{transform:scaleX(0.95) scaleY(1.05)}75%{transform:scaleX(1.05) scaleY(0.95)}100%{transform:scaleX(1)}", duration: "1s", timingFunction: "ease" },
  { name: "shake", category: "attention", description: "Horizontal shake", keyframes: "0%,100%{transform:translateX(0)}10%,30%,50%,70%,90%{transform:translateX(-10px)}20%,40%,60%,80%{transform:translateX(10px)}", duration: "0.8s", timingFunction: "ease" },
  { name: "headShake", category: "attention", description: "Subtle head shake", keyframes: "0%{transform:translateX(0)}6.5%{transform:translateX(-6px) rotateY(-9deg)}18.5%{transform:translateX(5px) rotateY(7deg)}31.5%{transform:translateX(-3px) rotateY(-5deg)}43.5%{transform:translateX(2px) rotateY(3deg)}50%{transform:translateX(0)}", duration: "1s", timingFunction: "ease-in-out" },
  { name: "swing", category: "attention", description: "Pendulum swing", keyframes: "20%{transform:rotate(15deg)}40%{transform:rotate(-10deg)}60%{transform:rotate(5deg)}80%{transform:rotate(-5deg)}100%{transform:rotate(0deg)}", duration: "1s", timingFunction: "ease-in-out" },
  { name: "tada", category: "attention", description: "Dramatic scale and rotate", keyframes: "0%{transform:scale(1) rotate(0)}10%,20%{transform:scale(0.9) rotate(-3deg)}30%,50%,70%,90%{transform:scale(1.1) rotate(3deg)}40%,60%,80%{transform:scale(1.1) rotate(-3deg)}100%{transform:scale(1) rotate(0)}", duration: "1s", timingFunction: "ease" },
  { name: "wobble", category: "attention", description: "Wobble side to side", keyframes: "0%{transform:translateX(0) rotate(0)}15%{transform:translateX(-25%) rotate(-5deg)}30%{transform:translateX(20%) rotate(3deg)}45%{transform:translateX(-15%) rotate(-3deg)}60%{transform:translateX(10%) rotate(2deg)}75%{transform:translateX(-5%) rotate(-1deg)}100%{transform:translateX(0) rotate(0)}", duration: "1s", timingFunction: "ease" },
  { name: "jello", category: "attention", description: "Jello skew wobble", keyframes: "0%,100%{transform:skewX(0) skewY(0)}11.1%{transform:skewX(-12.5deg) skewY(-12.5deg)}22.2%{transform:skewX(6.25deg) skewY(6.25deg)}33.3%{transform:skewX(-3.125deg) skewY(-3.125deg)}44.4%{transform:skewX(1.5625deg) skewY(1.5625deg)}55.5%{transform:skewX(-0.78125deg) skewY(-0.78125deg)}66.6%{transform:skewX(0.390625deg) skewY(0.390625deg)}77.7%{transform:skewX(-0.1953125deg) skewY(-0.1953125deg)}", duration: "1s", timingFunction: "ease" },

  // Entrance
  { name: "fadeIn", category: "entrance", description: "Fade in from transparent", keyframes: "from{opacity:0}to{opacity:1}", duration: "0.5s", timingFunction: "ease" },
  { name: "fadeInDown", category: "entrance", description: "Fade in sliding down", keyframes: "from{opacity:0;transform:translateY(-20px)}to{opacity:1;transform:translateY(0)}", duration: "0.5s", timingFunction: "ease" },
  { name: "fadeInUp", category: "entrance", description: "Fade in sliding up", keyframes: "from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}", duration: "0.5s", timingFunction: "ease" },
  { name: "fadeInLeft", category: "entrance", description: "Fade in from the left", keyframes: "from{opacity:0;transform:translateX(-20px)}to{opacity:1;transform:translateX(0)}", duration: "0.5s", timingFunction: "ease" },
  { name: "fadeInRight", category: "entrance", description: "Fade in from the right", keyframes: "from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:translateX(0)}", duration: "0.5s", timingFunction: "ease" },
  { name: "zoomIn", category: "entrance", description: "Zoom in from small", keyframes: "from{opacity:0;transform:scale(0.3)}to{opacity:1;transform:scale(1)}", duration: "0.5s", timingFunction: "ease" },
  { name: "slideInDown", category: "entrance", description: "Slide in from top", keyframes: "from{transform:translateY(-100%);visibility:visible}to{transform:translateY(0)}", duration: "0.4s", timingFunction: "ease" },
  { name: "slideInUp", category: "entrance", description: "Slide in from bottom", keyframes: "from{transform:translateY(100%);visibility:visible}to{transform:translateY(0)}", duration: "0.4s", timingFunction: "ease" },

  // Exit
  { name: "fadeOut", category: "exit", description: "Fade out to transparent", keyframes: "from{opacity:1}to{opacity:0}", duration: "0.5s", timingFunction: "ease" },
  { name: "fadeOutDown", category: "exit", description: "Fade out sliding down", keyframes: "from{opacity:1;transform:translateY(0)}to{opacity:0;transform:translateY(20px)}", duration: "0.5s", timingFunction: "ease" },
  { name: "fadeOutUp", category: "exit", description: "Fade out sliding up", keyframes: "from{opacity:1;transform:translateY(0)}to{opacity:0;transform:translateY(-20px)}", duration: "0.5s", timingFunction: "ease" },
  { name: "zoomOut", category: "exit", description: "Zoom out shrinking", keyframes: "from{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(0.3)}", duration: "0.5s", timingFunction: "ease" },

  // Emphasis
  { name: "heartBeat", category: "emphasis", description: "Heart beating scale", keyframes: "0%{transform:scale(1)}14%{transform:scale(1.3)}28%{transform:scale(1)}42%{transform:scale(1.3)}70%{transform:scale(1)}", duration: "1.3s", timingFunction: "ease-in-out" },
  { name: "glow", category: "emphasis", description: "Box shadow glow pulse", keyframes: "0%,100%{box-shadow:0 0 5px rgba(124,58,237,0.2)}50%{box-shadow:0 0 20px rgba(124,58,237,0.6)}", duration: "2s", timingFunction: "ease-in-out", iterationCount: "infinite" },

  // Movement
  { name: "float", category: "movement", description: "Gentle floating up and down", keyframes: "0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}", duration: "3s", timingFunction: "ease-in-out", iterationCount: "infinite" },

  // Transform
  { name: "flipInX", category: "transform", description: "3D flip on X axis", keyframes: "0%{transform:perspective(400px) rotateX(90deg);opacity:0}40%{transform:perspective(400px) rotateX(-10deg)}70%{transform:perspective(400px) rotateX(10deg)}100%{transform:perspective(400px) rotateX(0);opacity:1}", duration: "0.8s", timingFunction: "ease-in" },
  { name: "flipInY", category: "transform", description: "3D flip on Y axis", keyframes: "0%{transform:perspective(400px) rotateY(90deg);opacity:0}40%{transform:perspective(400px) rotateY(-10deg)}70%{transform:perspective(400px) rotateY(10deg)}100%{transform:perspective(400px) rotateY(0);opacity:1}", duration: "0.8s", timingFunction: "ease-in" },
  { name: "rotateIn", category: "transform", description: "Rotate in from rotated state", keyframes: "from{transform:rotate(-200deg);opacity:0}to{transform:rotate(0);opacity:1}", duration: "0.6s", timingFunction: "ease" },
];

export const ALL_CATEGORIES: AnimationCategory[] = [
  "attention",
  "entrance",
  "exit",
  "emphasis",
  "movement",
  "transform",
];

export function getPatternsByCategory(
  category: AnimationCategory | null,
): AnimationPattern[] {
  if (category === null) return ANIMATION_PATTERNS;
  return ANIMATION_PATTERNS.filter((p) => p.category === category);
}
