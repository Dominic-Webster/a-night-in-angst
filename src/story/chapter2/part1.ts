import type { StoryPart, StorySection } from "../storyTypes";

const sections: Record<string, StorySection> = {
    "Ch2-1.1": {
        id: "Ch2-1.1",
        text: `You groan, and try to sit up. Your head smacks on something, and you flinch. Looking up, you see it was a dislodged seat. You look around to get your bearings.

The van is lying on its side, and you are sitting on the rear passenger door. The door above you is open, and you can hear voices outside. You carefully stand up. Nothing seems broken.

Mark appears in the doorway above. “Paul! Thank god you're awake. I was just coming back to check on you.”

“What…” You slur.

“You were unconscious, so we unbuckled you and let you lie down. It's only been a couple minutes.” Mark offers you his hand. “Here, let me help you out.”`,
        choices: [
            { text: "Accept Help", nextSection: "Ch2-1.1A" },
            { text: "Climb Out Yourself", nextSection: "Ch2-1.1B" }
        ],
        chapter: "CHAPTER 2",
        character: "PAUL"
    }
};

export const chapter2Part1: StoryPart = {
    id: "chapter2-part1",
    title: "Chapter 2: Wrecked - Part 1",
    introId: "chapter2-part1",
    startSection: "Ch2-1.1",
    intro: {
        character: "Paul",
        location: "Wrecked Van",
        time: "10:34 PM, July 31, 2021"
    },

    sections
};