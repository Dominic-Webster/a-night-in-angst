export interface StoryChoice {
  text: string;
  nextSection: string;
}

export interface ExplorationConfig {
  successPercent: number;
  successSection: string;
  failureSection: string;
}

export interface StorySection {
  id: string;
  text: string;
  choices: StoryChoice[];

  tutorial?: string;
  vision?: string;

  chapter: string;
  character: string;

  exploration?: ExplorationConfig;

  relationshipChanges?: {
    from: string;
    to: string;
    amount: number;
  }[];
}

export const prologueSections: Record<string, StorySection> = {
  opening: {
    id: "opening",
    text: `It's now been more than a half-hour since you passed any signage. The narrow road has had no turn offs at all, and you can feel yourself getting tired.

"How much further is it to the camp?" You ask Izzy. She frowns at her phone.

"No service." She says, and pulls a road map out of the glovebox. She studies it for several minutes.

"Martin, I think we're lost." She finally says.`,
    
    tutorial: `In this game, you will be given choices, either for dialogue or actions. Your decisions will have an impact on the game. Be warned: once a choice is made, you cannot undo it.`,

    choices: [
      { text: "Agree", nextSection: "Pr.1" },
      { text: "Disagree", nextSection: "Pr.2" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.1": {
    id: "Pr.1",
    text: `"I think so too. I haven't seen any signs for the camp at all" You reply.

"You know, it might be best if we pulled to the side of the road for the night, and slept in the car. Technically, we don't have to be there till tomorrow afternoon, and no one's expecting us tonight anyway." Izzy says.

"Do you really want to sleep in the car?" You ask. "It's way too small. Now if we-"

"Hang on, there's a sign up ahead!" Izzy points.

You slow down to read the sign, which reveals there is food and lodging in two miles.

"No way there's anything this far in the middle of nowhere." You mutter.

"That's exactly what we need right now. If they have lodging, we can spend the night there, and maybe ask for directions to the campground as well." Izzy says.

"Are you sure?" You ask.

"You shouldn't keep driving much longer, it's getting too late." Izzy replies. "We need to stop there."`,
    choices: [
      { text: "Agree", nextSection: "Pr.3" },
      { text: "Disagree", nextSection: "Pr.6" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.2": {
    id: "Pr.2",
    text: `"I don't know. This might be the way to the camp." You say.

"Oh please, we're lost and you know it." Izzy says. "Honestly, it might be best if we pulled to the side of the road for the night, and slept in the car. Technically, we don't have to be there till tomorrow afternoon, and no one's expecting us tonight anyway."

"Do you really want to sleep in the car?" You ask. "It's way too small. Now if we-"

"Hang on, there's a sign up ahead!" Izzy points.

You slow down to read the sign, which reveals there is food and lodging in two miles.

"No way there's anything this far in the middle of nowhere." You mutter.

"That's exactly what we need right now. If they have lodging, we can spend the night there, and maybe ask for directions to the campgrounds as well." Izzy says.

"Are you sure?" You ask.

"You shouldn't keep driving much longer, it's getting too late." Izzy replies. "We need to stop there."`,
    choices: [
      { text: "Agree", nextSection: "Pr.3" },
      { text: "Disagree", nextSection: "Pr.6" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.3": {
    id: "Pr.3",
    text: `“You're right.” You say. “We'll stop there for the night, and leave for the camp in the morning. They might even be able to give us directions.”

After several minutes, you see a sign pointing to a road on the left. As you slow down to turn, Izzy reads the sign.

“The Village of Angst, established… I think that says 1920, it was kinda faded.”

“That's cool there's a town near the camp.” You say. “Must be where they buy supplies.”

“No, the website said they had supplies shipped to them from the city.” Izzy replies. “Also, I don't remember seeing anything about a nearby town, and it wasn't on the map.”

“Maybe it's one of those ghost towns, you know, where the people mostly left or died off. It might not be a town anymore. Is it a town or village?”

“Village.” Izzy mutters.

You continue down the new road for several minutes in silence.`,
    choices: [
      { text: "Keep Silent", nextSection: "Pr.4" },
      { text: "Start A Conversation", nextSection: "Pr.5" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.4": {
    id: "Pr.4",
    text: `The silence lasts for a couple of minutes, until Izzy starts and looks out the window.

“Did you see that?” She gasps.

“What?” You ask.

“It was a car wreck. Slow down, we gotta go back.”

“What? Seriously?”

“Pull over!” She snaps.`,
    choices: [
      { text: "Pull Over", nextSection: "Pr.9" },
      { text: "Keep Driving", nextSection: "Pr.16" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.5": {
    id: "Pr.5",
    text: `"So..." You start.`,
    choices: [
      { text: "Talk About Camp", nextSection: "Pr.7" },
      { text: "Talk About College", nextSection: "Pr.8" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.6": {
    id: "Pr.6",
    text: `“I really don't know if it's a good idea to stop at some random place in the middle of nowhere.” You reply.

“Don't even try to get out of this.” Izzy warns. “We're stopping for the night, understand?”

“Alright, fine. Whatever.” You sigh.

After several minutes, you see a sign pointing to a road on the left. As you slow down to turn, Izzy reads the sign.

“The Village of Angst, established… I think that says 1920, it was kinda faded.”

“I suppose it makes sense there's a town near the camp.” You say. “Must be where they buy supplies.”

“No, the website said they had supplies shipped to them from the city.” Izzy replies. “Also, I don't remember seeing anything about a nearby town, and it wasn't on the map.”

“Maybe it's one of those ghost towns, you know, where the people mostly left or died off. It might not be a town anymore. Is it a town or village?”

“Village.” Izzy mutters.

You continue down the new road for several minutes in silence.`,
    choices: [
      { text: "Keep Silent", nextSection: "Pr.4" },
      { text: "Start A Conversation", nextSection: "Pr.5" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN",
    relationshipChanges: [
        { from: "isabella", to: "martin", amount: -1 }
    ]
  },

  "Pr.7": {
    id: "Pr.7",
    text: `“Excited for two weeks of camping?” You ask.

“Yeah. It's not my ideal activity, camping, you know. But it gets me out of the house, spending time with friends, having adventures, all that. It'll be fun. You?”

“You pretty much summed it up.” You reply.

Izzy starts to say something, then stops and looks out the window.

“Did you see that?” She gasps.

“What?” You ask.

“It was a car wreck. Slow down, we gotta go back.”

“What? Seriously?”

“Pull over!” She snaps.`,
    choices: [
      { text: "Pull Over", nextSection: "Pr.9" },
      { text: "Keep Driving", nextSection: "Pr.16" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.8": {
    id: "Pr.8",
    text: `“You looking forward to college this year?”

“Yeah. I mean, it's going to be a long eight years, but I think it'll be fun. And luckily, you'll be there for several of them. Probably going to become the star of the football team.”

You shrug. “Yeah, who knows.”

Izzy sighs. “You know, you really need to―” She suddenly looks out the window.

“What is it?” You ask.

“Did you see that?” She gasps.

“What?”

“It was a car wreck. Stop the car, we gotta go back!”

“What? Seriously?”

“Pull over!” She snaps.`,
    choices: [
      { text: "Pull Over", nextSection: "Pr.9" },
      { text: "Keep Driving", nextSection: "Pr.16" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN",
    relationshipChanges: [
        { from: "isabella", to: "martin", amount: 1 }
    ]
  },

  "Pr.9": {
    id: "Pr.9",
    text: `You slow down, and pull over to the side of the road. Izzy hops out as you shut the car off. You get out after her.

“The wreck was back there.” She points, and heads off back down the road. You sigh and follow her.`,
    
    tutorial: `In this game, you will be able to explore your surroundings at certain points. You may find clues or items that can help you later on. To explore, pick a number 1 through 10. If you pick one of the right numbers, you may find something of interest.`,

    choices: [
      { text: "Continue", nextSection: "Pr.9.1" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.9.1": {
    id: "Pr.9.1",
    text: `You stop, and scan your surroundings.`,
    
    exploration: {
        successPercent: 10,
        successSection: "Pr.9.2",
        failureSection: "Pr.9.2"
    },

    choices: [],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.9.2": {
    id: "Pr.9.2",
    text: `You spot something on the ground. You pick it up. It appears to be a red book.`,

    tutorial: `In this game, you will occasionally find Books of Fate. Reading one of these books grants a vision of a possible future. Each book is color coded to the types of futures they predict. The visions you see are not what will happen, but what can happen, depending on your choices.

White: Survival

Blue: Fortune

Yellow: Uncertainty

Red: Warning

Black: Death`,
    
    choices: [
      { text: "Continue", nextSection: "Pr.9.3" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.9.3": {
    id: "Pr.9.3",
    text: `You open the book, and in your mind you see a vision:`,

    vision: `Izzy struggles with a hooded figure holding her. The figure holds a rag to Izzy's face. Izzy tries to fight, but slowly falls limp.`,
    
    choices: [
      { text: "Continue", nextSection: "Pr.9.4" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.9.4": {
    id: "Pr.9.4",
    text: `You shake your head, and toss the book back to the ground. You turn back, and follow after Izzy.

You catch up to Izzy, just as she stops.

“What the…?” She trails off.

There is indeed a wrecked car, but it looks like it's been there for years. Grass and weeds have grown up around it, and parts of it are so rusted away, you can't even tell what type of car it was.

“I swear, I saw a car that just crashed. There were people around it, and lights on, and… what the heck! I saw it, for real!”`,
    
    choices: [
      { text: "Concur", nextSection: "Pr.10" },
      { text: "Be Skeptical", nextSection: "Pr.11" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.10": {
    id: "Pr.10",
    text: `“I believe you. Maybe it was just your mind playing tricks on you, but I believe you saw, or thought you saw, something.” You say.

“You think I'm seeing things now?” Izzy asks.

“No, I think you're tired. We need to get some sleep soon.” You reply.

Izzy shakes her head, and sighs. “Yeah. Let's just get out of here, this is stupid.”

Izzy turns away. You look back at the wreck.`,
    choices: [
      { text: "Explore Wreck", nextSection: "Pr.12" },
      { text: "Return To Car", nextSection: "Pr.15" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN",
    relationshipChanges: [
        { from: "isabella", to: "martin", amount: 1 },
        { from: "martin", to: "isabella", amount: 1 }
    ]
  },

  "Pr.11": {
    id: "Pr.11",
    text: `“Sure. Is this, like, some prank you're trying to pull on me? It's not very funny.” You say.

“Um, no. I saw a wreck!” Izzy replies.

“Sure.” You sigh.

Izzy shakes her head. “Let's just get back to the car. It's too late to deal with this.” She turns away.

You look back at the wreck.`,
    choices: [
      { text: "Explore Wreck", nextSection: "Pr.12" },
      { text: "Return To Car", nextSection: "Pr.15" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN",
    relationshipChanges: [
        { from: "isabella", to: "martin", amount: -1 },
        { from: "martin", to: "isabella", amount: -1 }
    ]
  },

  "Pr.12": {
    id: "Pr.12",
    text: `You try opening one of the doors. With a lot of screeching, the door finally opens.

“What have you got inside you?” You mutter, and peer in.`,
    
    exploration: {
        successPercent: 9,
        successSection: "Pr.12.1",
        failureSection: "Pr.12.2"
    },

    choices: [],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.12.1": {
    id: "Pr.12.1",
    text: `You spot something under the seat. Reaching down, you pull out a large wrench.

“Wow. This thing's got some weight to it.”`,

    choices: [
        { text: "Keep Wrench", nextSection: "Pr.13" },
        { text: "Leave Wrench", nextSection: "Pr.14" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

    "Pr.12.2": {
    id: "Pr.12.2",
    text: `The car holds nothing of interest, other than a dead mouse on the front seat.

“Oh, well. What would be in here anyway.” You mutter, and back out.

You close the door, and follow after Izzy.`,
    choices: [
        { text: "Continue", nextSection: "Pr.15" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.13": {
    id: "Pr.13",
    text: ``,
    tutorial: `Some choices are more impactful than others. When such a choice is made, future events will be heavily influenced by the path chosen.`,
    choices: [
        { text: "Continue", nextSection: "Pr.13.1" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.13.1": {
    id: "Pr.13.1",
    text: `“No sense leaving this here.” You mutter, and back out.

You close the door, and follow after Izzy.`,
    choices: [
        { text: "Continue", nextSection: "Pr.15" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.14": {
    id: "Pr.14",
    text: ``,
    tutorial: `Some choices are more impactful than others. When such a choice is made, future events will be heavily influenced by the path chosen.`,
    choices: [
        { text: "Continue", nextSection: "Pr.14.1" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.14.1": {
    id: "Pr.14.1",
    text: `“What would I even use this for?” You think, setting the wrench down and backing out.

You close the door, and follow after Izzy.`,
    choices: [
        { text: "Continue", nextSection: "Pr.15" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },
};
