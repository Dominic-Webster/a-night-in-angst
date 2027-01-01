import { prologuePart1 } from "./prologue/part1";
import { prologuePart2 } from "./prologue/part2";
import { chapter1Part1 } from "./chapter1/part1";
import { chapter1Part2 } from "./chapter1/part2";
import { chapter1Part3 } from "./chapter1/part3";
import { chapter1Part4 } from "./chapter1/part4";
import { chapter2Part1 } from "./chapter2/part1";
import { chapter2Part2 } from "./chapter2/part2";

import type { StoryPart, StorySection } from "./storyTypes";

export const storyParts: Record<string, StoryPart> = {
  [prologuePart1.id]: prologuePart1,
  [prologuePart2.id]: prologuePart2,
  [chapter1Part1.id]: chapter1Part1,
  [chapter1Part2.id]: chapter1Part2,
  [chapter1Part3.id]: chapter1Part3,
  [chapter1Part4.id]: chapter1Part4,
  [chapter2Part1.id]: chapter2Part1,
  [chapter2Part2.id]: chapter2Part2
};

export const storySections: Record<string, StorySection> = {
  ...prologuePart1.sections,
  ...prologuePart2.sections,
  ...chapter1Part1.sections,
  ...chapter1Part2.sections,
  ...chapter1Part3.sections,
  ...chapter1Part4.sections,
  ...chapter2Part1.sections,
  ...chapter2Part2.sections
};

export function getStoryPart(id: string): StoryPart | undefined {
  return storyParts[id];
}

export function getStorySection(id: string): StorySection | undefined {
  return storySections[id];
}

export function getStoryPartForSection(
  sectionId: string
): StoryPart | undefined {
  return Object.values(storyParts).find(
    part => part.sections[sectionId] !== undefined
  );
}
