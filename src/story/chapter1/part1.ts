import type { StoryPart, StorySection } from "../storyTypes";

const sections: Record<string, StorySection> = {
    "Ch1-1.1": {
        id: "Ch1-1.1",
        text: `You follow Mark into his room.

“Excuse the mess, I'm almost done packing.” Mark says.

“You didn't do it last night?” You ask.

“Nah. I was finally able to watch Endgame last night, and by the time it was over, I was too tired to pack.” He explains.`,
        choices: [
            { text: "Tease Mark", nextSection: "Ch1-1.1A" },
            { text: "Drop It", nextSection: "Ch1-1.1B" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    }
};

export const chapter1Part1: StoryPart = {
    id: "chapter1-part1",
    title: "Chapter 1 - Part 1",
    introId: "chapter1-part1",
    startSection: "Ch1-1.1",

    openingNarration: `It's morning in the town of Harrison, and a car pulls up outside a large house. Paul jumps out, and pulls a bag from the back seat. He waves to his Mom, who waves back, and drives off. Paul walks up to the house, and rings the bell.

His friend Mark answers. Paul steps in, and drops his bag inside the door. The two go up to Mark's room. They're waiting for their friends. The group is planning on going to a cabin in the woods for a week.`,

    intro: {
        character: "Paul",
        location: "Mark's House",
        time: "8:30 AM, July 31, 2021"
    },

    sections
};