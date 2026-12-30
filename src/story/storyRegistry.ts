import { prologuePart1 } from "./prologue/part1";
import { prologuePart2 } from "./prologue/part2";

import type { StoryPart, StorySection } from "./storyTypes";

export const storyParts: Record<string, StoryPart> = {
  [prologuePart1.id]: prologuePart1,
  [prologuePart2.id]: prologuePart2
};

export const storySections: Record<string, StorySection> = {
  ...prologuePart1.sections,
  ...prologuePart2.sections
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
