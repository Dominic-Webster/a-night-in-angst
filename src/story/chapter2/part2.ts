import type {
  StoryPart,
  StorySection,
  StoryStartContext
} from "../storyTypes";

const sections: Record<string, StorySection> = {
    "Ch2.2-1.1": { // Paul Stayed With Liz
        id: "Ch2.2-1.1",
        text: `PAUL STAYED WITH LIZ`,
        choices: [
            { text: "", nextSection: "" }
        ],
        chapter: "CHAPTER 2",
        character: "MARK"
    },

    "Ch2.2-2.1": { // Alice Stayed With Liz
        id: "Ch2.2-2.1",
        text: `ALICE STAYED WITH LIZ`,
        choices: [
            { text: "", nextSection: "" }
        ],
        chapter: "CHAPTER 2",
        character: "MARK"
    }
};

export const chapter2Part2: StoryPart = {
  id: "chapter2-part2",
  title: "Chapter 2: Wrecked - Part 2",
  introId: "chapter2-part2",

  startSection: (context: StoryStartContext): string => {
    return context.paulStayedWithLiz === true
      ? "Ch2.2-1.1"
      : "Ch2.2-2.1";
  },

  intro: {
    character: "Mark",
    location: "Shadow Road",
    time: "10:45 PM, July 31, 2021"
  },

  sections
};