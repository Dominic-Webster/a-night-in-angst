import type { StoryPart, StorySection } from "../storyTypes";

const sections: Record<string, StorySection> = {
    "Ch1-4-1.1": {
        id: "Ch1-4-1.1",
        text: `You yawn, and stare out the window into the dark woods you're passing through.

“How much further?” Cecelia asks.

“Couple hours, maybe.” Liz replies. Cecelia groans.

“Well, maybe we'd be closer if someone hadn't missed that turnoff.” Paul says.

“Hey! If anything, that was on Liz for not telling me soon enough!” Cecelia says.

“She told you several miles in advance.” Eric mutters, opening an Oreo's package.

“Liz, what do you mean by 'maybe' a couple hours? What's the GPS say?” Alice asks.

“I don't know, there's no service.” Liz sighs, setting her phone down and digging around in her bag.

“So, we're lost?” Paul asks.

“No, it's fine. I brought a road atlas just in case, and I've got the directions written down.” Liz pulls out a booklet.`,
        choices: [
            { text: "Compliment Liz", nextSection: "Ch1-4-1.2" },
            { text: "Tease Liz", nextSection: "Ch1-4-1.3" }
        ],
        chapter: "CHAPTER 1",
        character: "MARK"
    },

    "Ch1-4-1.2": {
        id: "Ch1-4-1.2",
        text: `“Well thought out, Liz, nice job.” You say.

“Thanks. It was a last minute idea, but now I'm glad I did it.” She replies.

“How long do we stay on this road?” Alice asks.

Liz turns on the light and studies the atlas. “Looks like a while, till we find State Road 637.”

“There's a sign up ahead, let's see what it says.” Eric says. Everyone looks out the window, and Alice slows down.

“Food and lodging in two miles.” Cecelia says. “Out here? It's the middle of nowhere!”

“We don't need to stop, do we?” You ask. “Liz, what is the place on the map? Town? Rest stop? Major city?”

Liz frowns at the map. “There's nothing on the map around here but this road.”

“What?” Paul asks.`,
        choices: [
            { text: "Confused", nextSection: "Ch1-4-1.4" },
            { text: "Dismissive", nextSection: "Ch1-4-1.5" }
        ],
        chapter: "CHAPTER 1",
        character: "MARK"
    },

    "Ch1-4-1.3": {
        id: "Ch1-4-1.3",
        text: `“Wow. Actually using paper maps. When were you born, Liz? 60's? 70's?” You laugh.

“Yeah, well, you'd be in no mood for laughing if I hadn't brought 'paper maps'.” She retorts.

“How long do we stay on this road?” Alice asks.

Liz turns on the light and studies the atlas. “Looks like a while, till we find State Road 637.”

“There's a sign up ahead, let's see what it says.” Eric says. Everyone looks out the window, and Alice slows down.

“Food and lodging in two miles.” Cecelia says. “Out here? It's the middle of nowhere!”

“We don't need to stop, do we?” You ask. “Liz, what is the place on the map? Town? Rest stop? Major city?”

Liz frowns at the map. “There's nothing on the map around here but this road.”

“What?” Paul asks.`,
        choices: [
            { text: "Confused", nextSection: "Ch1-4-1.4" },
            { text: "Dismissive", nextSection: "Ch1-4-1.5" }
        ],
        chapter: "CHAPTER 1",
        character: "MARK"
    },

    "Ch1-4-1.4": {
        id: "Ch1-4-1.4",
        text: `“That doesn't make sense!” You say.

“The sign looks rather old, but taken care of.” Cecelia notes. “The map would have an old place, but the sign suggests that the place isn't too old.”

“I'll keep driving. We'll see what there is when we get there.” Alice says.

The van starts moving again.

“I just don't understand.” Paul complains.

“Yeah, well, you never were big in the brain department.” Cecelia answers.`,
        choices: [
            { text: "Defend Paul", nextSection: "Ch1-4-1.6" },
            { text: "Change Conversation", nextSection: "Ch1-4-1.7" }
        ],
        chapter: "CHAPTER 1",
        character: "MARK"
    },

    "Ch1-4-1.5": {
        id: "Ch1-4-1.5",
        text: `“You're probably just not looking. Or the map's out of date.” You say.

“Yeah, but the sign looks old, but taken care of, so it's not recent.” Cecelia replies. “The atlas probably isn't too old, so it would have this place ahead. And the sign suggests the place isn't too old.”

“I'll keep driving. We'll see what there is when we get there.” Alice says.

The van starts moving again.

“I just don't understand.” Paul complains.

“Yeah, well, you never were big in the brain department.” Cecelia answers.`,
        choices: [
            { text: "Defend Paul", nextSection: "Ch1-4-1.6" },
            { text: "Change Conversation", nextSection: "Ch1-4-1.7" }
        ],
        chapter: "CHAPTER 1",
        character: "MARK"
    },

  "Ch1-4-1.6": { //End
    id: "Ch1-4-1.6",
    text: `“Okay, Cecelia, listen. You've got to stop—”

“HOLY SH—” Alice screams, and spins the wheel.

The van swerves off the road, and lands on its side, sliding across the grass until it slams into a tree.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "chapter1-complete"
        }
    ],
    chapter: "CHAPTER 1",
    character: "MARK"
  },

  "Ch1-4-1.7": { //End
    id: "Ch1-4-1.7",
    text: `“You know, guys, if you think about—”

“HOLY SH—” Alice screams, and spins the wheel.

The van swerves off the road, and lands on its side, sliding across the grass until it slams into a tree.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "chapter1-complete"
        }
    ],
    chapter: "CHAPTER 1",
    character: "MARK"
  }
};

export const chapter1Part4: StoryPart = {
  id: "chapter1-part4",
  title: "Chapter 1: Road Trip - Part 4",
  introId: "chapter1-part4",

  startSection: "Ch1-4-1.1",

  intro: {
    character: "Mark",
    location: "Shadow Road",
    time: "10:27 PM, July 31, 2021"
  },

  sections
};
