import type { StoryPart, StorySection, StoryStartContext } from "../storyTypes";

const sections: Record<string, StorySection> = {
    "Ch1-2-1.1": { // FIRST DRIVER: PAUL
        id: "Ch1-2-1.1",
        text: `You pull out your phone, and open the directions to the cabin.

“Which way am I going?” Paul asks.

“Take I-80 East.” You reply. He nods, and drives in the direction of the highway.

“What time are we going to get there?” Cecelia asks from the back.

“Probably around midnight.” You answer.

“Yikes. Long drive.” Eric mutters. Alice elbows him.

“Not that you're driving much of it. Should have gotten your license before we left.” She teases.

“Nah, Eric knew he should wait until after all the long drives are done to get his license.” Mark adds.

“Hey. I'm working on it. I finished the lessons, just need to do the test.” Eric defends himself.`,
        choices: [
            { text: "Continue", nextSection: "Ch1-2-1.1A" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },
    
    "Ch1-2-1.1A": {
        id: "Ch1-2-1.1A",
        text: `“Don1t worry, Eric.” Cecelia grins. “You can make up for not driving by carrying all our luggage into the cabin for us.”

“There you go.” Paul says.

Eric laughs. “Deal.”

Paul turns onto the highway. “Is there anything on the radio?”

You flick through the stations. “Nothing good.” You reply.

“Typical.” Cecelia mutters.

“I came prepared for just this situation.” Mark says. “Liz, open the glovebox, I packed some CD's.”

You open the glovebox, and see several CD's, alongside a red book.`,
        choices: [
            { text: "Pick Out CD", nextSection: "Ch1-2-1.2" },
            { text: "Pick Up Book", nextSection: "Ch1-2-1.3" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },
    
    "Ch1-2-1.3": {
        id: "Ch1-2-1.3",
        text: `You pull out the book, and open it up. In your mind, you see a vision:`,
        vision: 'The van is driving along an old back road, when suddenly, it swerves, falling on its side and crashing into a tree.',
        choices: [
            { text: "Continue", nextSection: "Ch1-2-1.3A" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ",
        effects: [
            {
                type: "discover-book",
                id: "red-2",
                discoveredBy: "liz",
                chapter: "Chapter 1",
                location: "Van",
                title: "Red Book 2",
                description: "You've discovered a Book of Fate. Its vision has been added to your collection."
            }
        ]
    },

    "Ch1-2-2.1": { // FIRST DRIVER: ALICE
        id: "Ch1-2-2.1",
        text: `First Driver: Alice`,
        choices: [
            { text: "Continue", nextSection: "Ch1-2-2.1A" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    }
};

export const chapter1Part2: StoryPart = {
  id: "chapter1-part2",
  title: "Chapter1 - Part 2",
  introId: "chapter1-part2",

  startSection: (context: StoryStartContext): string => {
    return context.firstDriver === "paul"
      ? "Ch1-2-1.1"
      : "Ch1-2-2.1";
  },

  intro: {
    character: "Liz",
    location: "On The Road",
    time: "9:12 AM, July 31, 2021"
  },

  sections
};
