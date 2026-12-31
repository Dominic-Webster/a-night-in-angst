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
    },

    "Ch1-1.1A": {
        id: "Ch1-1.1A",
        text: `“So once again, you leave things till the last minute?” You tease.

“Hey! I'm working on it.” Mark grins, stuffing several shirts into his bag.

“You sure you got everything?” You ask.

“Hang on, lemme look at the list.” Mark picks up a piece of paper and scans it. “Oh crap! Almost forgot socks!” He hurries to his dresser.

“That would ruin the weekend.” You say.

“I could do with one pair of socks.” He replies.

“Yeah, but the rest of us would die from the smell.” You laugh.

“Oh, sure, laugh. I can't wait to see that you've forgotten pants, or something stupid like that.”

“Never in a million years.”

Mark packs up his socks. “So, excited for this week?”`,
        choices: [
            { text: '"Of Course!"', nextSection: "Ch1-1.2" },
            { text: '"I Guess So"', nextSection: "Ch1-1.3" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.1B": {
        id: "Ch1-1.1B",
        text: `“Hey, I get it. That movie was too good to miss.” You reply.

“Oh my gosh, it was incredible. Can't believe I waited so long to watch it.” Mark grins, stuffing several shirts into his bag.

“You sure you got everything?” You ask.

“Hang on, lemme look at the list.” Mark picks up a piece of paper and scans it. “Oh crap! Almost forgot socks!” He hurries to his dresser.

“That would ruin the weekend.” You say.

“I could do with one pair of socks.” He replies.

“Yeah, but the rest of us would die from the smell.” You laugh.

“Oh, sure, laugh. I can't wait to see that you've forgotten pants, or something stupid like that.”

“Never in a million years.”

Mark packs up his socks. “So, excited for this week?”`,
        choices: [
            { text: '"Of Course!"', nextSection: "Ch1-1.1C" },
            { text: '"I Guess So"', nextSection: "Ch1-1.1D" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.1C": {
        id: "Ch1-1.1C",
        text: `“Dude, it's gonna be a blast! Can't wait to spend an entire week with you guys. We haven't done that since, like, we were 10 at summer camp.” You reply.

“I know. This cabin's supposed to be lit. Electricity, running water, Wi-Fi. They have a hot tub, and the fridge is already stocked.” Mark closes his bag.

You hear the doorbell ring downstairs.

“That'll be the others.” Mark starts to leave. “Hey, I'll be right back to get my bags. Feel free to dig around, see if there's anything we should bring.” He leaves the room.`,
        choices: [
            { text: "Explore The Room", nextSection: "Ch1-1.2" },
            { text: "Wait For Mark", nextSection: "Ch1-1.3" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.1D": {
        id: "Ch1-1.1D",
        text: `“I guess so, yeah. It'll be nice to get away, you know.” You reply.

“Ah, dude, where's your energy? This is gonna be a blast!” Mark closes his bag.

You hear the doorbell ring downstairs.

“That'll be the others.” Mark starts to leave. “Hey, I'll be right back to get my bags. Feel free to dig around, see if there's anything we should bring.” He leaves the room.`,
        choices: [
            { text: "Explore The Room", nextSection: "Ch1-1.2" },
            { text: "Wait For Mark", nextSection: "Ch1-1.3" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.2": {
        id: "Ch1-1.2",
        text: `“Okay, Mark. Let's see if you've got anything interesting.”`,
        choices: [
            { text: "Explore Bookshelf", nextSection: "Ch1-1.2A" },
            { text: "Explore Closet", nextSection: "Ch1-1.2B" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.2A": {
        id: "Ch1-1.2A",
        text: `“Who knows, someone might end up wanting something to read.”`,
        choices: [],
        action: {
            type: "explore",
            successPercent: 8,
            successSection: "Ch1-1.2A-S",
            failureSection: "Ch1-1.2A-F"
        },
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.2A-S": {
        id: "Ch1-1.2A-S",
        text: `You pull a book with a black cover off the shelf, and open it up. In your mind, you see a vision:`,
        vision: 'Paul is on a roof, trying to keep his balance. A gust of wind catches his clothes, and he slips. Paul flies off the roof and lands with a sickening thud.',
        choices: [
            { text: "Continue", nextSection: "Ch1-1.2A-S2" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL",
        effects: [
            {
                type: "discover-book",
                id: "black-1",
                discoveredBy: "paul",
                chapter: "Chapter 1",
                location: "Mark's Room",
                title: "Black Book 1",
                description: "You've discovered a Book of Fate. Its vision has been added to your collection."
            }
        ],
    },

    "Ch1-1.2A-S2": {
        id: "Ch1-1.2A-S2",
        text: `You shake your head, and place the book back on the shelf.`,
        choices: [
            { text: "Explore Closet", nextSection: "Ch1-1.2C" },
            { text: "Explore Desk", nextSection: "Ch1-1.2D" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.2A-F": {
        id: "Ch1-1.2A-F",
        text: `You scan the bookshelf, but see nothing of interest.`,
        choices: [
            { text: "Explore Closet", nextSection: "Ch1-1.2C" },
            { text: "Explore Desk", nextSection: "Ch1-1.2D" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.2B": {
        id: "Ch1-1.2B",
        text: `You open up Mark's closet, and see he has neatly organized his boxes of action figures.

“Mark would hate it if I messed with his figurine collection. Better leave it alone.” You step back, and close the closet.`,
        choices: [
            { text: "Explore Bookshelf", nextSection: "Ch1-1.2E" },
            { text: "Explore Desk", nextSection: "Ch1-1.2F" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.2C": {
        id: "Ch1-1.2C",
        text: `You open up Mark's closet, and see he has neatly organized his boxes of action figures.

“Mark would hate it if I messed with his figurine collection. Better leave it alone.” You step back, and close the closet.`,
        choices: [
            { text: "Explore Desk", nextSection: "Ch1-1.2G" },
            { text: "Explore Bedside Table", nextSection: "Ch1-1.2H" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.2D": {
        id: "Ch1-1.2D",
        text: `You walk over to Mark's desk. Papers are scattered all over it. You can see several poems he's been working on. 

“Yeah, I don't feel like reading Mark's poetry. I want to enjoy my day.” You back away.`,
        choices: [
            { text: "Explore Closet", nextSection: "Ch1-1.2I" },
            { text: "Explore Bedside Table", nextSection: "Ch1-1.2H" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.2E": {
        id: "Ch1-1.2E",
        text: `“Who knows, someone might end up wanting something to read.”`,
        choices: [],
        action: {
            type: "explore",
            successPercent: 8,
            successSection: "Ch1-1.2E-S",
            failureSection: "Ch1-1.2E-F"
        },
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.2E-S": {
        id: "Ch1-1.2E-S",
        text: `You pull a book with a black cover off the shelf, and open it up. In your mind, you see a vision:`,
        vision: 'Paul is on a roof, trying to keep his balance. A gust of wind catches his clothes, and he slips. Paul flies off the roof and lands with a sickening thud.',
        choices: [
            { text: "Continue", nextSection: "Ch1-1.2E-S2" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL",
        effects: [
            {
                type: "discover-book",
                id: "black-1",
                discoveredBy: "paul",
                chapter: "Chapter 1",
                location: "Mark's Room",
                title: "Black Book 1",
                description: "You've discovered a Book of Fate. Its vision has been added to your collection."
            }
        ],
    },

    "Ch1-1.2E-S2": {
        id: "Ch1-1.2E-S2",
        text: `You shake your head, and place the book back on the shelf.`,
        choices: [
            { text: "Explore Desk", nextSection: "Ch1-1.2G" },
            { text: "Explore Bedside Table", nextSection: "Ch1-1.2H" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.2E-F": {
        id: "Ch1-1.2E-F",
        text: `You scan the bookshelf, but see nothing of interest.`,
        choices: [
            { text: "Explore Desk", nextSection: "Ch1-1.2G" },
            { text: "Explore Bedside Table", nextSection: "Ch1-1.2H" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.2F": {
        id: "Ch1-1.2F",
        text: `You walk over to Mark's desk. Papers are scattered all over it. You can see several poems he's been working on. 

“Yeah, I don't feel like reading Mark's poetry. I want to enjoy my day.” You back away.`,
        choices: [
            { text: "Explore Bookshelf", nextSection: "Ch1-1.2J" },
            { text: "Explore Bedside Table", nextSection: "Ch1-1.2H" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.2G": {
        id: "Ch1-1.2G",
        text: `You walk over to Mark's desk. Papers are scattered all over it. You can see several poems he's been working on. 

“Yeah, I don't feel like reading Mark's poetry. I want to enjoy my day.” You back away.

Mark appears in the doorway.

“Well, we're just waiting on Eric. Everyone else is here.” He says, grabbing his bag. You follow him downstairs.

Alice is sitting in an armchair double-checking her pack. Liz is looking out the window into the street. Cecelia is checking her phone.

“Hey Paul.” Alice says without looking up.

“Alice.” You reply.

“Well, well, well, even you're able to show up on time.” Cecelia mutters. 

“Nice to see you too, sis.” You answer.

“Yeah, yeah. Hi, love you, whatever, I don't really care. I just want to get on the road already, and Eric can't even get his lazy self out of bed, most likely.” She says.`,
        choices: [
            { text: "Defend Eric", nextSection: "Ch1-1.4" },
            { text: "Stay Silent", nextSection: "Ch1-1.5" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.2H": {
        id: "Ch1-1.2H",
        text: `You open up the top drawer of Mark's bedside table.

“Okay then.” You mutter.

Inside is Mark's pistol, as well as a box of ammo.

“Do we really need a gun on this trip?” You wonder.`,
        choices: [
            { text: "Pack Pistol", nextSection: "Ch1-1.2H.1" },
            { text: "Leave Pistol", nextSection: "Ch1-1.2H.2" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.2H.1": {
        id: "Ch1-1.2H.1",
        text: `“Better safe than sorry.” You think, putting the pistol and ammo in Mark's bag.`,
        choices: [
            { text: "Continue", nextSection: "Ch1-1.2H.3" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL",
        effects: [
            {
                type: "activate-path",
                id: "pistol",
                title: "Pistol",
                description: "Paul chose to pack Mark's Pistol.",
                chapter: "CHAPTER 1"
            }
        ]
    },

    "Ch1-1.2H.2": {
        id: "Ch1-1.2H.2",
        text: `“It's more likely to be a hazard than a help.” You think, closing the drawer.`,
        choices: [
            { text: "Continue", nextSection: "Ch1-1.2H.3" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL",
        effects: [
            {
                type: "activate-path",
                id: "pistol",
                title: "Pistol",
                description: "Paul chose to leave Mark's Pistol home.",
                chapter: "CHAPTER 1"
            }
        ]
    },

    "Ch1-1.2H.3": {
        id: "Ch1-1.2H.3",
        text: `Mark appears in the doorway.

“Well, we're just waiting on Eric. Everyone else is here.” He says, grabbing his bag. You follow him downstairs.

Alice is sitting in an armchair double-checking her pack. Liz is looking out the window into the street. Cecelia is checking her phone.

“Hey Paul.” Alice says without looking up.

“Alice.” You reply.

“Well, well, well, even you're able to show up on time.” Cecelia mutters. 

“Nice to see you too, sis.” You answer.

“Yeah, yeah. Hi, love you, whatever, I don't really care. I just want to get on the road already, and Eric can't even get his lazy self out of bed, most likely.” She says.`,
        choices: [
            { text: "Defend Eric", nextSection: "Ch1-1.4" },
            { text: "Stay Silent", nextSection: "Ch1-1.5" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.2I": {
        id: "Ch1-1.2I",
        text: `You open up Mark's closet, and see he has neatly organized his boxes of action figures.

“Mark would hate it if I messed with his figurine collection. Better leave it alone.” You step back, and close the closet.

Mark appears in the doorway.

“Well, we're just waiting on Eric. Everyone else is here.” He says, grabbing his bag. You follow him downstairs.

Alice is sitting in an armchair double-checking her pack. Liz is looking out the window into the street. Cecelia is checking her phone.

“Hey Paul.” Alice says without looking up.

“Alice.” You reply.

“Well, well, well, even you're able to show up on time.” Cecelia mutters. 

“Nice to see you too, sis.” You answer.

“Yeah, yeah. Hi, love you, whatever, I don't really care. I just want to get on the road already, and Eric can't even get his lazy self out of bed, most likely.” She says.`,
        choices: [
            { text: "Defend Eric", nextSection: "Ch1-1.4" },
            { text: "Stay Silent", nextSection: "Ch1-1.5" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.2J": {
        id: "Ch1-1.2J",
        text: `“Who knows, someone might end up wanting something to read.”`,
        choices: [],
        action: {
            type: "explore",
            successPercent: 8,
            successSection: "Ch1-1.2J-S",
            failureSection: "Ch1-1.2J-F"
        },
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.2J-S": {
        id: "Ch1-1.2J-S",
        text: `You pull a book with a black cover off the shelf, and open it up. In your mind, you see a vision:`,
        vision: 'Paul is on a roof, trying to keep his balance. A gust of wind catches his clothes, and he slips. Paul flies off the roof and lands with a sickening thud.',
        choices: [
            { text: "Continue", nextSection: "Ch1-1.2J-S2" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL",
        effects: [
            {
                type: "discover-book",
                id: "black-1",
                discoveredBy: "paul",
                chapter: "Chapter 1",
                location: "Mark's Room",
                title: "Black Book 1",
                description: "You've discovered a Book of Fate. Its vision has been added to your collection."
            }
        ],
    },

    "Ch1-1.2J-S2": {
        id: "Ch1-1.2J-S2",
        text: `You shake your head, and place the book back on the shelf.

Mark appears in the doorway.

“Well, we're just waiting on Eric. Everyone else is here.” He says, grabbing his bag. You follow him downstairs.

Alice is sitting in an armchair double-checking her pack. Liz is looking out the window into the street. Cecelia is checking her phone.

“Hey Paul.” Alice says without looking up.

“Alice.” You reply.

“Well, well, well, even you're able to show up on time.” Cecelia mutters. 

“Nice to see you too, sis.” You answer.

“Yeah, yeah. Hi, love you, whatever, I don't really care. I just want to get on the road already, and Eric can't even get his lazy self out of bed, most likely.” She says.`,
        choices: [
            { text: "Defend Eric", nextSection: "Ch1-1.4" },
            { text: "Stay Silent", nextSection: "Ch1-1.5" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.2J-F": {
        id: "Ch1-1.2J-F",
        text: `You scan the bookshelf, but see nothing of interest.

Mark appears in the doorway.

“Well, we're just waiting on Eric. Everyone else is here.” He says, grabbing his bag. You follow him downstairs.

Alice is sitting in an armchair double-checking her pack. Liz is looking out the window into the street. Cecelia is checking her phone.

“Hey Paul.” Alice says without looking up.

“Alice.” You reply.

“Well, well, well, even you're able to show up on time.” Cecelia mutters. 

“Nice to see you too, sis.” You answer.

“Yeah, yeah. Hi, love you, whatever, I don't really care. I just want to get on the road already, and Eric can't even get his lazy self out of bed, most likely.” She says.`,
        choices: [
            { text: "Defend Eric", nextSection: "Ch1-1.4" },
            { text: "Stay Silent", nextSection: "Ch1-1.5" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.3": {
        id: "Ch1-1.3",
        text: `“What else would we need to bring?” You think.

You go to the window, and see Liz's Dad is driving off. You can hear the door open downstairs, and multiple voices talking. You note that Cecelia sounds annoyed about something, as usual.

The sound of footsteps tells you Mark is coming back up.

Mark appears in the doorway.

“Well, we're just waiting on Eric. Everyone else is here.” He says, grabbing his bag. You follow him downstairs.

Alice is sitting in an armchair double-checking her pack. Liz is looking out the window into the street. Cecelia is checking her phone.

“Hey Paul.” Alice says without looking up.

“Alice.” You reply.

“Well, well, well, even you're able to show up on time.” Cecelia mutters. 

“Nice to see you too, sis.” You answer.

“Yeah, yeah. Hi, love you, whatever, I don't really care. I just want to get on the road already, and Eric can't even get his lazy self out of bed, most likely.” She says.`,
        choices: [
            { text: "Defend Eric", nextSection: "Ch1-1.4" },
            { text: "Stay Silent", nextSection: "Ch1-1.5" }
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