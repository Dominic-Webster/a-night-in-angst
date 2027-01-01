import type {
  StoryPart,
  StorySection,
  StoryStartContext
} from "../storyTypes";

const sections: Record<string, StorySection> = {
  "Pr2-1.1": {
    id: "Pr2-1.1",
    text: `Your eyelids flutter open, and you groan. You feel like you've gotten no sleep at all.

Looking around, you try to figure out what woke you. You see the room is bathed in a reddish light, coming from the window. Martin is still asleep.

You stand up, and go to the window.

“What the…”

The fog outside has turned red, and is letting off a faint glow.

“That's not normal.” You think.

A knock sounds at your door. That must be what woke you up.`,
    choices: [
        { 
            text: "Wake Up Martin",
            nextSection: "Pr2-1.7",
            conditionalNextSections: [
                {
                    pathId: "wrench",
                    description: "Martin chose to keep the wrench.",
                    nextSection: "Pr2-1.2"
                }
            ]
        },
        { text: "Investigate Knock", nextSection: "Pr2-1.11" }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.2": {
    id: "Pr2-1.2",
    text: `“Martin!” You shake his shoulder.

“Huh, what?” He looks up tiredly.

“There's someone knocking at the door.” You say.

“Really. I'm trying to sleep.” He grumbles, and gets up. “What's with the red light?”

“Don't know.” You reply.

The knock sounds again.

“Alright, we're coming!” Martin answers. He follows you to the door. “Who's up at this time, anyway?”

You shrug, and open the door.

Two figures are standing outside the door, with hooded cloaks on. You can't see their faces.

“Can I help you?” You ask.

One suddenly lunges forward, and grabs your arms.

“Hey!” You scream.`,
    choices: [
        { text: "Cry For Help", nextSection: "Pr2-1.3" },
        { text: "Fight Back", nextSection: "Pr2-1.4" }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.3": {
    id: "Pr2-1.3",
    text: `“Help! Martin!” You scream.

Martin rushes to his bag, and pulls something out. You try to pull away, and suddenly Martin hits the figure with something metal. The figure releases you, and slumps to the floor.

Before either of you have a chance to react, the second figure reaches Martin. You see the figure swiftly stab a knife into Martin's arm, and Martin cries out and drops a wrench. The figure slams the knife hilt into Martin's head, and Martin collapses.

“No!” You cry. The figure turns towards you.`,
    choices: [
        { text: "Help Martin", nextSection: "Pr2-1.5" },
        { text: "Run", nextSection: "Pr2-1.6" }
    ],
    chapter: "PROLOGUE",
    character: "IZZY",
    relationshipChanges: [
        { from: "isabella", to: "martin", amount: 1 }
    ],
    effects: [
      {
        type: "change-health",
        character: "martin",
        amount: -2
      },
      {
        type: "update-path",
        id: "wrench",
        title: "WRENCH",
        description: "Martin attacked the hooded figure with the wrench, and was injured.",
        chapter: "Prologue"
      }
    ]
  },

  "Pr2-1.4": {
    id: "Pr2-1.4",
    text: `You try to knee the figure.`,
    choices: [],
     action: {
        type: "action",
        successPercent: 7,
        successSection: "Pr2-1.4.2",
        failureSection: "Pr2-1.4.1"
    },
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.4.1": { //End
    id: "Pr2-1.4.1",
    text: `Your knee weakly connects, not phasing the figure. The other figure has reached Martin, and the two are grappling. The figure holding you wraps you up with one arm, and holds a strange-smelling rag to your face. You struggle, but slowly your limbs grow weak. You slump to the ground. The last thing you see is Martin collapsing beside you, and you black out.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "prologue-complete"
        }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.4.2": {
    id: "Pr2-1.4.2",
    text: `Your knee connects, and the figure's hold weakens. The other figure has reached Martin, and the two are grappling. You try to throw off the figure holding you.`,
    choices: [],
     action: {
        type: "action",
        successPercent: 4,
        successSection: "Pr2-1.4.2A",
        failureSection: "Pr2-1.4.2B"
    },
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.4.2A": { //End
    id: "Pr2-1.4.2A",
    text: `You throw off the figure, who topples to the ground. You turn to help Martin, in time to see the other figure slam a knife hilt onto his head. Martin collapses.

“Martin!” You scream.

Someone grabs you from behind, and holds a strange-smelling rag to your face. You struggle, but slowly your limbs grow weak. You slump to the ground, and black out.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "prologue-complete"
        }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.4.2B": { //End
    id: "Pr2-1.4.2B",
    text: `Your struggles fail, and the figure wraps you up with one arm, and holds a strange-smelling rag to your face. You struggle, but slowly your limbs grow weak. You slump to the ground. The last thing you see is Martin collapsing beside you, and you black out.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "prologue-complete"
        }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.5": { //End
    id: "Pr2-1.5",
    text: `You run forward, and try to grab the figure's knife arm. The figure throws you off, and you tumble to the ground. As you try to rise, the figure slams the knife hilt into your head, and you black out.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "prologue-complete"
        }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.6": { //End
    id: "Pr2-1.6",
    text: `You turn to run, and bump into another hooded figure. The figure grabs you, and holds a strange-smelling rag to your face. You struggle, but slowly feel your limbs grow weak. You slump to the ground, and black out.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "prologue-complete"
        }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.7": {
    id: "Pr2-1.7",
    text: `“Martin!” You shake his shoulder.

“Huh, what?” He looks up tiredly.

“There's someone knocking at the door.” You say.

“Really. I'm trying to sleep.” He grumbles, and gets up. “What’s with the red light?”

“Don't know.” You reply.

The knock sounds again.

“Alright, we're coming!” Martin answers. He follows you to the door. “Who's up at this time, anyway?”

You shrug, and open the door.

Two figures are standing outside the door, with hooded cloaks on. You can't see their faces.

“Can I help you?” You ask.

One suddenly lunges forward, and grabs your arms.

“Hey!” You scream.`,
    choices: [
        { text: "Cry For Help", nextSection: "Pr2-1.8" },
        { text: "Fight Back", nextSection: "Pr2-1.9" }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.8": {
    id: "Pr2-1.8",
    text: `“Help! Martin!” You scream.

Martin pulls you free from the figure. You tumble back, and the second figure grabs Martin, and holds a rag to his face.

“Martin!” You shout.`,
    choices: [
        { text: "Help Martin", nextSection: "Pr2-1.10A" },
        { text: "Run", nextSection: "Pr2-1.10B" }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.9": {
    id: "Pr2-1.9",
    text: `You try to knee the figure.`,
    choices: [],
     action: {
        type: "action",
        successPercent: 5,
        successSection: "Pr2-1.9.2",
        failureSection: "Pr2-1.9.1"
    },
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.9.1": {
    id: "Pr2-1.9.1",
    text: `Your knee connects, and the figure's hold weakens. The other figure has reached Martin, and the two are grappling. You try to throw off the figure holding you.`,
    choices: [],
     action: {
        type: "action",
        successPercent: 4,
        successSection: "Pr2-1.9.1A",
        failureSection: "Pr2-1.9.1B"
    },
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.9.1A": { //End
    id: "Pr2-1.9.1A",
    text: `You throw off the figure, who topples to the ground. You turn to help Martin, in time to see the other figure slam a knife hilt onto his head. Martin collapses.

“Martin!” You scream.

Someone grabs you from behind, and holds a strange-smelling rag to your face. You struggle, but slowly your limbs grow weak. You slump to the ground, and black out.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "prologue-complete"
        }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.9.1B": { //End
    id: "Pr2-1.9.1B",
    text: `Your struggles fail, and the figure wraps you up with one arm, and holds a strange-smelling rag to your face. You struggle, but slowly your limbs grow weak. You slump to the ground. The last thing you see is Martin collapsing beside you, and you black out.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "prologue-complete"
        }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.9.2": { //End
    id: "Pr2-1.10A",
    text: `Your knee weakly connects, not phasing the figure. The other figure has reached Martin, and the two are grappling. The figure holding you wraps you up with one arm, and holds a strange-smelling rag to your face. You struggle, but slowly your limbs grow weak. You slump to the ground. The last thing you see is Martin collapsing beside you, and you black out.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "prologue-complete"
        }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.10A": { //End
    id: "Pr2-1.10A",
    text: `You jump up, and try to pull the figure away from Martin. The other figure grabs you, and holds a strange-smelling rag to your face. You see Martin fall limply to the floor. You struggle, but slowly your limbs grow weak. You slump to the floor, and black out.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "prologue-complete"
        }
    ],
    chapter: "PROLOGUE",
    character: "IZZY",
    relationshipChanges: [
        { from: "martin", to: "isabella", amount: 1 }
    ]
  },

  "Pr2-1.10B": { //End
    id: "Pr2-1.10B",
    text: `You jump up, and run for the open door.

You get out into the hallway, and find another hooded figure in front of you. Before you can react, the figure grabs you, and holds a strange-smelling rag to your face. You struggle, but slowly your limbs grow weak, and you slump to the floor. The last thing you see is Martin collapsing in the room, and you black out.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "prologue-complete"
        }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.11": {
    id: "Pr2-1.11",
    text: `You go to the door, and open it.

Two figures are standing outside the door, with hooded cloaks on. You can't see their faces.

“Can I help you?” You ask.

One suddenly lunges forward, and grabs your arms.“Hey!” You exclaim.`,
    choices: [
        { text: "Call To Martin", nextSection: "Pr2-1.12" },
        { text: "Fight Back", nextSection: "Pr2-1.13" }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.12": { //End
    id: "Pr2-1.12",
    text: `“Martin!” You shout. You see Martin start, and look around tiredly.

“Izzy?” He calls. The second figure starts towards him.

“No, Martin! Wake—” The figure holding you presses a strange-smelling rag to your face. You struggle to break away, but slowly your limbs grow weak. You see the other figure hold a rag to Martin's face as well, and see him struggling. You slump to the floor, your head spinning, and black out.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "prologue-complete"
        }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.13": {
    id: "Pr2-1.13",
    text: `You try to knee the figure.`,
    choices: [],
     action: {
        type: "action",
        successPercent: 7,
        successSection: "Pr2-1.13.1",
        failureSection: "Pr2-1.13.2"
    },
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.13.1": {
    id: "Pr2-1.13.1",
    text: `Your knee connects, and the figure lets go, falling back. The other figure has reached Martin, and is trying to hold a rag to his face.

“Izzy!” Martin shouts.`,
    choices: [
        { text: "Help Martin", nextSection: "Pr2-1.14" },
        { text: "Run", nextSection: "Pr2-1.15" }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.13.2": { //End
    id: "Pr2-1.13.2",
    text: `Your knee weakly connects, not phasing the figure. The other figure has reached Martin, and is holding a rag to his face. The figure holding you wraps you up with one arm, and holds a strange-smelling rag to your face. You struggle, but slowly your limbs grow weak. You slump to the ground, and black out.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "prologue-complete"
        }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-1.14": { //End
    id: "Pr2-1.14",
    text: `You rush over, and pull the figure away from Martin. The figure spins, and presses the rag to your face. It gives off a strange odor. Martin gets up to help you, but the other figure grabs him. You struggle, but slowly your limbs grow weak. You slump to the floor, and Martin collapses beside you. You black out.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "prologue-complete"
        }
    ],
    chapter: "PROLOGUE",
    character: "IZZY",
    relationshipChanges: [
        { from: "martin", to: "isabella", amount: 1 }
    ]
  },

  "Pr2-1.15": { //End
    id: "Pr2-1.15",
    text: `You turn and run out of the room. Martin gives a cry that is quickly muffled.

You run straight into another hooded figure in the hall. Before you can react, the figure grabs you and presses a strange-smelling rag to your face. You struggle, but slowly your limbs grow weak. Head spinning, you slump to the floor, and black out.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "prologue-complete"
        }
    ],
    chapter: "PROLOGUE",
    character: "IZZY",
    relationshipChanges: [
        { from: "martin", to: "isabella", amount: -1 }
    ]
  },

  "Pr2-2.1": {
    id: "Pr2-2.1",
    text: `Your eyelids flutter open, and you groan. You feel like you've gotten no sleep at all.

Looking around, you try to figure out what woke you. You see the room is bathed in a reddish light, coming from the window.

You stand up, and go to the window.

“What the…”

The fog outside has turned red, and is letting off a faint glow.

“That's not normal.” You think.

A knock sounds at your door. That must be what woke you up.`,
    choices: [
        { text: "Answer Door", nextSection: "Pr2-2.2" },
        { text: "Ignore Knock", nextSection: "Pr2-2.5" }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-2.2": {
    id: "Pr2-2.2",
    text: `“Coming!” You call, walking to the door. You unlock and open it.

Two figures are standing outside the door, with hooded cloaks on. You can't see their faces.

“Can I help you?” You ask.

One suddenly lunges forward, and grabs your arms.

“Hey!” You scream.`,
    choices: [
        { text: "Call For Help", nextSection: "Pr2-2.3" },
        { text: "Fight Back", nextSection: "Pr2-2.4" }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-2.3": { //End
    id: "Pr2-2.3",
    text: `“Help! Martin!” You scream.

The figure presses a strange-smelling rag to your face. You struggle, but your head is spinning and your limbs feel weak. As you slump to the floor, you see Martin rush out of his room, only to have the other figure grab him and hold a rag to his face. You black out.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "prologue-complete"
        }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-2.4": {
    id: "Pr2-2.4",
    text: `You try to knee the figure.`,
    choices: [],
     action: {
        type: "action",
        successPercent: 6,
        successSection: "Pr2-2.4.1",
        failureSection: "Pr2-2.4.2"
    },
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-2.4.1": {
    id: "Pr2-2.4.1",
    text: `Your knee connects, and the figure falls back with a grunt. The other figure lunges towards you, and you try to dodge.`,
    choices: [],
     action: {
        type: "action",
        successPercent: 5,
        successSection: "Pr2-2.4.1A",
        failureSection: "Pr2-2.4.1B"
    },
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-2.4.1A": { //End
    id: "Pr2-2.4.1A",
    text: `You leap out of the way, and the figure misses you.

Suddenly, the first figure grabs you from behind, and holds a strange-smelling rag to your face. You struggle, but your head starts to spin. You slump to the floor, and black out.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "prologue-complete"
        }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-2.4.1B": { //End
    id: "Pr2-2.4.1B",
    text: `You jump back, but not far enough. The figure tackles you, and you fall back, your head hitting the floor hard. You see stars, and black out.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "prologue-complete"
        }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-2.4.2": { //End
    id: "Pr2-2.4.2",
    text: `Your knee weakly connects, but doesn't phase the figure. The other figure moves forward, and presses a strange-smelling rag to your face. You struggle, but your head starts to spin. You slump to the floor, and black out.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "prologue-complete"
        }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },

  "Pr2-2.5": { //End
    id: "Pr2-2.5",
    text: `“Who's knocking this late at night?” You think, and turn to look back out the window. “Probably someone who's lost in the hotel. Should be fine, I locked the door.”

You stare deeper into the fog, trying to see through it. You barely register the click of the lock behind you.

Suddenly, someone grabs you from behind, and holds a strange-smelling rag to your face. You struggle, but your head starts to spin. You slump to the floor, and black out.`,
    choices: [
        {
            text: "Proceed",
            nextSection: "",
            nextScreen: "prologue-complete"
        }
    ],
    chapter: "PROLOGUE",
    character: "IZZY"
  },
};

export const prologuePart2: StoryPart = {
  id: "prologue-part2",
  title: "Prologue: A Room With A View - Part 2",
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