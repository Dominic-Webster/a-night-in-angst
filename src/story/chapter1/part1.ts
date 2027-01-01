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
            { text: '"Of Course!"', nextSection: "Ch1-1.1C" },
            { text: '"I Guess So"', nextSection: "Ch1-1.1D" }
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
            { text: "Defend Eric", nextSection: "Ch1-1.3A" },
            { text: "Stay Silent", nextSection: "Ch1-1.3B" }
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
            { text: "Defend Eric", nextSection: "Ch1-1.3A" },
            { text: "Stay Silent", nextSection: "Ch1-1.3B" }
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
            { text: "Defend Eric", nextSection: "Ch1-1.3A" },
            { text: "Stay Silent", nextSection: "Ch1-1.3B" }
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
            { text: "Defend Eric", nextSection: "Ch1-1.3A" },
            { text: "Stay Silent", nextSection: "Ch1-1.3B" }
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
            { text: "Defend Eric", nextSection: "Ch1-1.3A" },
            { text: "Stay Silent", nextSection: "Ch1-1.3B" }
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
            { text: "Defend Eric", nextSection: "Ch1-1.3A" },
            { text: "Stay Silent", nextSection: "Ch1-1.3B" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.3A": {  // Defend Eric
        id: "Ch1-1.3A",
        text: `“You know what, stop. Leave Eric alone, alright.” You snap.

Cecelia glares at you, and turns away.

“I was about to say the same thing.” Alice mutters.

“Hi, Paul!” Liz turns away from the window. “How are you?”

“I'm good, how about you?” You reply.

“Never better.” She smiles.

“Good to hear.” You say.

Mark peers out the window. “There he is!”

You look, and see Eric coming up the walkway.

“About time.” Cecelia mutters. You walk past her and open the door for Eric

“Paul! It's been a little while, what's up!” He grins.

“Hanging in.” You reply.`,
        choices: [
            { text: "Tease Eric", nextSection: "Ch1-1.4A" },
            { text: "Welcome Eric", nextSection: "Ch1-1.4B" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL",
        relationshipChanges: [
            { from: "cecelia", to: "paul", amount: -1 },
            { from: "alice", to: "paul", amount: 1 }
        ]
    },

    "Ch1-1.3B": { // Stay Silent
        id: "Ch1-1.3B",
        text: `“Hey, just leave Eric alone, alright.” Alice snaps.

Cecelia glares at her, and turns away.

“Hi, Paul!” Liz turns away from the window. “How are you?”

“I'm good, how about you?” You reply.

“Never better.” She smiles.

“Good to hear.” You say.

Mark peers out the window. “There he is!”

You look, and see Eric coming up the walkway.

“About time.” Cecelia mutters. You walk past her and open the door for Eric

“Paul! It's been a little while, what's up!” He grins.

“Hanging in.” You reply.`,
        choices: [
            { text: "Tease Eric", nextSection: "Ch1-1.4A" },
            { text: "Welcome Eric", nextSection: "Ch1-1.4B" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL",
        relationshipChanges: [
            { from: "cecelia", to: "alice", amount: -1 }
        ]
    },

    "Ch1-1.4A": { // Tease Eric
        id: "Ch1-1.4A",
        text: `“Do you normally sleep in this late?” You ask.

“Hah, hah. I was helping Dad fix the TV, I'll have you know.” He answers.

“Hey Eric!” Alice calls.

“Alice! Sup!” He replies, giving Mark a fist bump. “Liz, Cecelia, good to see you.”

Cecelia snorts. “Didn't think we'd be seeing you.”

“Ignore her, she's tired.” Liz says.

“We'll stop for coffee on the way. Now, is everyone ready to go?” Mark asks.

Everyone answers that they are.

“Great! Let's put our bags in the van.”

Everyone picks up their bags. You have a free hand, and look to see if anyone needs help. Both Liz and Cecelia seem to have one bag too many, and are struggling.`,
        choices: [
            { text: "Help Liz", nextSection: "Ch1-1.5A" },
            { text: "Help Cecelia", nextSection: "Ch1-1.5B" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.4B": { // Welcome Eric
        id: "Ch1-1.4B",
        text: `“How are you, good to see you!” You say.

“I'm great, pumped for this trip!” He answers.

“Hey Eric!” Alice calls.

“Alice! Sup!” He replies, giving Mark a fist bump. “Liz, Cecelia, good to see you.”

Cecelia snorts. “Didn't think we'd be seeing you.”

“Ignore her, she's tired.” Liz says.

“We'll stop for coffee on the way. Now, is everyone ready to go?” Mark asks.

Everyone answers that they are.

“Great! Let's put our bags in the van.”

Everyone picks up their bags. You have a free hand, and look to see if anyone needs help. Both Liz and Cecelia seem to have one bag too many, and are struggling.`,
        choices: [
            { text: "Help Liz", nextSection: "Ch1-1.5A" },
            { text: "Help Cecelia", nextSection: "Ch1-1.5B" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.5A": {  // Help Liz
        id: "Ch1-1.5A",
        text: `“Here, let me help.” You say, picking up one of her bags.

“Oh, thanks!” She smiles. “I know I packed too much stuff, but I just wasn't sure what we'd need.”

“I totally get it.” You reply.

Mark helps Cecelia get her extra bag, and you head out to the van.

Everyone packs up the bags in the back of the van.

“Alright, people! Last call for restrooms! If you want to go, do it now!” Mark announces.`,
        choices: [
            { text: "Continue", nextSection: "Ch1-1.6" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL",
        relationshipChanges: [
            { from: "cecelia", to: "mark", amount: 1 },
            { from: "liz", to: "paul", amount: 1 }
        ]
    },

    "Ch1-1.5B": {  // Help Cecelia
        id: "Ch1-1.5B",
        text: `“Here, let me help.” You say, picking up one of her bags.

“Oh. Thank you.” She offers you a rare smile, which quickly disappears.

“No problem.” You reply.

Alice grabs Liz's extra bag, and you head out to the van.

Everyone packs up the bags in the back of the van.

“Alright, people! Last call for restrooms! If you want to go, do it now!” Mark announces.`,
        choices: [
            { text: "Continue", nextSection: "Ch1-1.6" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL",
        relationshipChanges: [
            { from: "cecelia", to: "paul", amount: 1 }
        ]
    },

    "Ch1-1.6": {
        id: "Ch1-1.6",
        text: `Mark, Eric, Liz, and Cecelia head back to the house. You and Alice remain by the van.

“I went before I got here.” She explains.

“Same.” You reply.

She leans against the van, and studies you for a moment.

“What?” You ask.

“I'm going to ask you a question. Can you respond truthfully?”

“Um, yeah, sure.”

She nods. “Liz, you know, is my best friend. We watch out for each other.”

“Okay?”

“My point is, I've been watching, and you haven't gone unobserved. I think you've got a major crush on Liz. Is that correct?”`,
        choices: [
            { text: 'Tell The Truth ("Yes")', nextSection: "Ch1-1.7" },
            { text: 'Lie ("No")', nextSection: "Ch1-1.8" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.7": {
        id: "Ch1-1.7",
        text: `“Okay, yes. I do.” You admit. “I like her.”

Alice smiles. “Good to know. Thank you for telling me.”

“You're not going to tell her, are you?” You ask.

“I probably won't. You'll be the one to tell her, I hope.” She looks at the house. You see Mark and Cecelia returning.

“Fun chatting with you.” Alice says.

“Yeah.”`,
        choices: [
            { text: "Continue", nextSection: "Ch1-1.9" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL",
        relationshipChanges: [
            { from: "alice", to: "paul", amount: 1 }
        ],
        effects: [
            {
                type: "activate-path",
                id: "lovebirds",
                title: "Lovebirds",
                description: "Paul told Alice the truth when she confronted him about his crush on Liz.",
                chapter: "CHAPTER 1"
            },
            {
                type: "update-lovebirds",
                amount: 1
            }
        ]
    },

    "Ch1-1.8": {
        id: "Ch1-1.8",
        text: `“What? No, no I don't” You protest. “She's just a friend!”

“Really?”

“Really.”

Alice raises an eyebrow. “Sure. Sorry, Paul, you're a terrible liar.” She looks at the house. You see Mark and Cecelia returning.

“Truth's gotta come out eventually.” Alice says, walking around the van.`,
        choices: [
            { text: "Continue", nextSection: "Ch1-1.9" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL",
        effects: [
            {
                type: "activate-path",
                id: "lovebirds",
                title: "Lovebirds",
                description: "Paul lied to Alice when she confronted him about his crush on Liz.",
                chapter: "CHAPTER 1"
            },
            {
                type: "update-lovebirds",
                amount: -1
            }
        ]
    },

    "Ch1-1.9": {
        id: "Ch1-1.9",
        text: `“Are we interrupting something?” Cecelia asks.

“Not at all. Just waiting for you.” Alice replies.

“Well, Liz and Eric should be out shortly.” Mark says. “Any idea who's driving first?”

“I was thinking I can take my second shift at night, and finish the trip. I'm willing to go first as well.” Alice replies. “Unless anyone else wants to drive first?”

“I'm good.” Cecelia replies.

“I wasn't planning on driving first, I gotta text the cabin owner when we're on our way, to get the key code.” Mark says.`,
        choices: [
            { text: "Drive First", nextSection: "Ch1-1.10" },
            { text: "Don't Drive First", nextSection: "Ch1-1.11" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL"
    },

    "Ch1-1.10": { // End
        id: "Ch1-1.10",
        text: `“I can drive first.” You volunteer.

“Okay, I'll take the second shift then.” Alice replies.

“Great.” Mark says. “I call back seat.”

Eric and Liz exit the house.

“Hey, Mark, are we locking the door?” Liz calls.

“Yeah. My parents should be back in a couple hours, till then, there's no one home.” Mark replies.

Eric locks the door, and everyone climbs into the van. You take the driver's seat, and Liz takes shotgun.

“And we're off!” Eric exclaims.

You start the van, and drive off.`,
        choices: [
            { text: "Proceed", nextSection: "chapter1-part2" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL",
        effects: [
            {
                type: "set-first-driver",
                driver: "paul"
            }
        ]
    },

    "Ch1-1.11": { // End
        id: "Ch1-1.11",
        text: `“I can take the second shift.” You volunteer.

“Then I'll drive first.” Alice replies.

“Great.” Mark says. “I call back seat.”

Eric and Liz exit the house.

“Hey, Mark, are we locking the door?” Liz calls.

“Yeah. My parents should be back in a couple hours, till then, there's no one home.” Mark replies.

Eric locks the door, and everyone climbs into the van. You sit down next to Eric. Alice takes the driver's seat, and Liz takes shotgun.

“And we're off!” Eric exclaims.

Alice starts the van, and drives off.`,
        choices: [
            { text: "Proceed", nextSection: "chapter1-part2" }
        ],
        chapter: "CHAPTER 1",
        character: "PAUL",
        effects: [
            {
                type: "set-first-driver",
                driver: "alice"
            }
        ]
    }
};

export const chapter1Part1: StoryPart = {
    id: "chapter1-part1",
    title: "Chapter 1: Road Trip - Part 1",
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