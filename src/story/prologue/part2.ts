import type {
  StoryPart,
  StorySection,
  StoryStartContext
} from "../storyTypes";

const sections: Record<string, StorySection> = {
  "Pr2-1.1": {
    id: "Pr2-1.1",
    text: "PART 2 SHARED ROOM OPENING",
    choices: [],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-2.1": {
    id: "Pr2-2.1",
    text: "PART 2 SEPARATE ROOMS OPENING",
    choices: [],
    chapter: "PROLOGUE",
    character: "IZZY"
  }
};

export const prologuePart2: StoryPart = {
  id: "prologue-part2",
  title: "Prologue - Part 2",
  introId: "prologue-part2",

  startSection: (context: StoryStartContext): string => {
    return context.roomArrangement === "one-room"
      ? "Pr2-1.1"
      : "Pr2-2.1";
  },

  intro: {
    character: "Izzy",
    location: "Hotel Room 4E",
    time: "2:55 AM, May 30, 2021"
  },

  sections
};