import type {
  StorySection,
  StoryPart
} from "../storyTypes";

const sections: Record<string, StorySection> = {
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
    
    action: {
        type: "explore",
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
    character: "MARTIN",
    effects: [
      {
        type: "discover-book",
        id: "red-1",
        discoveredBy: "martin",
        chapter: "Prologue",
        location: "Shadow Road",
        title: "Red Book 1",
        description: "You've discovered a Book of Fate. Its vision has been added to your collection."
      }
    ],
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
    
    action: {
        type: "explore",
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
    character: "MARTIN",
    effects: [
      {
        type: "activate-path",
        id: "wrench",
        title: "WRENCH",
        description: "Martin chose to keep the wrench.",
        chapter: "Prologue"
      }
    ],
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
    character: "MARTIN",
    effects: [
      {
        type: "activate-path",
        id: "wrench",
        title: "WRENCH",
        description: "Martin chose to leave the wrench in the car.",
        chapter: "Prologue"
      }
    ],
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

  "Pr.15": {
    id: "Pr.15",
    text: `You return to the car, and get back in. Izzy gets in, and you start the car up.

Izzy sighs. “This just feels weird. I feel almost, I don't know, freaked out?”`,
    choices: [
      { text: "Comforting", nextSection: "Pr.17" },
      { text: "Dismissive", nextSection: "Pr.18" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.16": {
    id: "Pr.16",
    text: `“I didn't see anything.” You say, not slowing down.

“Martin, pull over now!” She orders angrily.

“Alright, alright.” You mutter.`,
    choices: [
      { text: "Continue", nextSection: "Pr.9" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN",
    relationshipChanges: [
        { from: "isabella", to: "martin", amount: -1 }
    ]
  },

  "Pr.17": {
    id: "Pr.17",
    text: `“Hey, don't worry about it. You're just tired, that's all. After a good night's rest, we'll find this whole thing a funny story to tell.” You say reassuringly.

Izzy nods and smiles. “Yeah. Yeah, you're right.”`,
    choices: [
      { text: "Continue", nextSection: "Pr.19" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN",
    relationshipChanges: [
        { from: "isabella", to: "martin", amount: 1 }
    ]
  },

  "Pr.18": {
    id: "Pr.18",
    text: `“Look, whatever. I don't really care, maybe you saw something, maybe you didn't. Just drop it.” You say absentmindedly.

Izzy doesn't reply.`,
    choices: [
      { text: "Continue", nextSection: "Pr.19" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN",
    relationshipChanges: [
        { from: "isabella", to: "martin", amount: -1 }
    ]
  },

  "Pr.19": {
    id: "Pr.19",
    text: `You start driving down the road. A heavy fog has started to form, seriously obscuring your vision. After a couple of minutes, you see lights through the fog.

“I think we're in the village.” Izzy says.

“If only this fog wasn't here, I could see everything better.” You reply.

You can make out lights on either side of the road, and figure they're buildings. You can make out some well lit windows, some of which are two or three stories high.

“How do we find the hotel? I can't even tell what each building is?” You ask.

Izzy points. “Bright neon letters.”

You look, and see on your left a large sign saying 'HOTEL' in neon letters. Squinting, you can make out the parking lot entrance, and pull in.

“This fog is dangerous.” You complain.

“Good thing we stopped when we did.” Izzy replies.`,
    choices: [
      { text: "Continue", nextSection: "Pr.19.1" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.19.1": {
    id: "Pr.19.1",
    text: `You both get out of the car, and grab your bags. You can somewhat see the hotel itself. It appears to be several stories tall, maybe three or four.

“This place is large.” You say.

You follow Izzy to the set of revolving doors, and go inside.

“Wow.” Izzy gasps.

You stop and stare at the hotel interior. It's by far the fanciest place you've ever seen. The entrance hall is three stories tall, with grand pillars holding it up. A large staircase leads to each story, and red carpet covers it and the floor. There are multiple paintings and pieces of artwork around the room, and the furniture looks too fancy to sit on.

“This might be out of our budget.” You mutter.

“Let's see how much.” Izzy heads towards the reception desk, and you follow.`,
    choices: [
      { text: "Continue", nextSection: "Pr.19.2" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.19.2": {
    id: "Pr.19.2",
    text: `An old lady sits behind the desk, dressed in black. Izzy walks up to her.

“How much does it cost for one night?” She asks.

The old lady points to a sign on the desk. You and Izzy look at it. 'Customers after 11 PM are granted one free night at the Hotel!' it reads.

“What, seriously?” You ask.

“You know what, normally I'd hesitate at such an offer.” Izzy says. “But I need sleep.”

“Izzy, are you sure about this?” You ask.

“Might as well sleep somewhere nice one last time before camp.” She replies. “We should get a room with a view, so we can see the village in the morning.”

You sigh, and turn to the old lady.`,
    choices: [
      { text: "Get One Room", nextSection: "Pr.20" },
      { text: "Get Two Rooms", nextSection: "Pr.23" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.20": {
    id: "Pr.20",
    text: `“Could we get a room for the night, please?” You ask. “One with a view?”

The old lady nods, and hands you a key she was holding. You look and see it says '4E'.

“Uh, thanks. Thank you.” You reply. “Hey, would you happen to know the way to Scarlet Woods Campgrounds?”

She hands you a map handout.

“Great, thanks.” You say, and turn back to Izzy. “I think we're on the fourth floor.”

Izzy nods, and you both head up the staircase.

“Doesn't talk much, does she?” Izzy mutters.

“She's probably tired.” You reply.

You make it to the fourth floor, slightly winded.

“Let's use the elevator next time.” You wheeze.

“Oh, you need the exercise.” Izzy replies.

A short ways down the lavishly decorated hallway is room 4E. You push open the door and enter, and find a cozy room. There are two twin beds, a chair and table, and a bathroom.

“Ah, I was hoping for one large bed.” Izzy sighs.`,
    choices: [
      { text: "Be Practical", nextSection: "Pr.20.A" },
      { text: "Tease", nextSection: "Pr.20.B" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN",
    effects: [
      {
        type: "set-room-arrangement",
        arrangement: "one-room"
      }
    ],
  },

  "Pr.20.A": {
    id: "Pr.20.A",
    text: `“Hey, just imagine this as practice for camping. We can't exactly sleep in the same sleeping bag while we're there.” You say.

“True.” Izzy replies.`,
    choices: [
      { text: "Continue", nextSection: "Pr.20.1" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.20.B": {
    id: "Pr.20.B",
    text: `“You know, we could always share one of these twin beds.” You say.

“Ha ha, yeah, that's not happening.” Izzy replies. “I want to sleep in comfort tonight.”`,
    choices: [
      { text: "Continue", nextSection: "Pr.20.1" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.20.1": {
    id: "Pr.20.1",
    text: `She closes the door, and locks it. 

You drop your bag and stretch, then walk over to the window. You put your phone on the window sill, and plug it in. Izzy comes over to the window, and you both look out. The dark and the fog combine to make it impossible to see.

“Hopefully the fog's cleared by tomorrow.” Izzy says, and steps back. Her hand knocks your phone off the window sill.`,
    tutorial: `In some cases, a character will have to react fast. Whether it's catching a falling phone, or jumping away from danger, these situations place the characters fate in the hands of luck. You will have to pick a number 1 through 10. The right option, or options, will lead to success. Picking incorrectly, however, can lead to failure, and sometimes even death. You can always choose to fail….`,
    choices: [],
    action: {
        type: "react",
        successPercent: 8,
        successSection: "Pr.20.1.1",
        failureSection: "Pr.20.1.2"
    },
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.20.1.1": {
    id: "Pr.20.1.1",
    text: `You grab the phone just before it hits the ground.

“Oh my gosh, I'm so sorry!” Izzy gasps.

“You're fine, don't worry about it.” You reply.`,
    choices: [
        { text: "Continue", nextSection: "Pr.20.2" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.20.1.2": {
    id: "Pr.20.1.2",
    text: `You try to grab the phone, but just miss it. It clatters to the floor. You quickly scoop it up, and see it is unharmed.

“Oh my gosh, I'm so sorry!” Izzy gasps.

“You're fine, don't worry about it.” You reply.`,
    choices: [
        { text: "Continue", nextSection: "Pr.20.2" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.20.2": {
    id: "Pr.20.2",
    text: `You set the phone back on the window sill.

“You know what, I'm calling it a day. I'm going to bed.” You announce.

“Yeah, same.” Izzy says. She grabs her bag, and goes into the bathroom. You wait several minutes, and she comes back out in her pajamas. You change your clothes as well, and exit the bathroom. Izzy is crawling into bed.`,
    choices: [
        { text: "Kiss Izzy", nextSection: "Pr.21" },
        { text: "Go To Bed", nextSection: "Pr.22" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.21": {
    id: "Pr.21",
    text: `You give Izzy a quick kiss on the cheek. She smiles, and gives you one back.

“Goodnight.” She says.

“Goodnight.” You reply. You crawl into bed, and fall asleep almost immediately.`,
    choices: [
        { text: "Proceed", nextSection: "prologue-part2" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN",
    relationshipChanges: [
        { from: "isabella", to: "martin", amount: 2 },
        { from: "martin", to: "isabella", amount: 2 }
    ]
  },

  "Pr.22": {
    id: "Pr.22",
    text: `“Night.” You say.

“Night.” Izzy replies.

You crawl into bed, and fall asleep almost immediately.`,
    choices: [
        { text: "Proceed", nextSection: "prologue-part2" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.23": {
    id: "Pr.23",
    text: `“Could we get two rooms for the night, please?” You ask. “At least one with a view?”

The old lady nods, and hands you two keys she was holding. You look and see they say '4C' and '4E'.

“Uh, thanks. Thank you.” You reply. “Hey, would you happen to know the way to Scarlet Woods Campgrounds?”

She hands you a map handout.

“Great, thanks.” You say, and turn back to Izzy. “I think we're on the fourth floor.”

Izzy nods, and you both head up the staircase.

“Doesnt talk much, does she?” Izzy mutters.

“She's probably tired.” You reply.

You make it to the fourth floor, slightly winded.

“Let's use the elevator next time.” You wheeze.

“Oh, you need the exercise.” Izzy replies.

A short ways down the lavishly decorated hallway are rooms 4C and 4E, right next to each other.

“Well, see you in the morning?” Izzy says, stopping at 4E.

“I guess.” You reply.`,
    choices: [
        { text: "Kiss Izzy", nextSection: "Pr.24" },
        { text: "Don't Kiss Izzy", nextSection: "Pr.25" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN",
    effects: [
      {
        type: "set-room-arrangement",
        arrangement: "two-rooms"
      }
    ],
  },

  "Pr.24": {
    id: "Pr.24",
    text: `You give Izzy a quick kiss on the cheek. She smiles, and gives you one back.

“Night.” She says.

“Night.” You reply, and enter your room.`,
    choices: [
        { text: "Continue", nextSection: "Pr.26" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN",
    relationshipChanges: [
        { from: "isabella", to: "martin", amount: 2 },
        { from: "martin", to: "isabella", amount: 2 }
    ]
  },

  "Pr.25": {
    id: "Pr.25",
    text: `“Night.” You say.

“Night.” Izzy replies, and enters her room. You enter yours.`,
    choices: [
        { text: "Continue", nextSection: "Pr.26" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.26": {
    id: "Pr.26",
    text: `Your room is cozy. It has a single bed, a chair and table, and a bathroom.

“Huh, no TV.” You think. Not that you'd want to watch TV now, you're too tired.

You set down your bag, stretch, and dig out your pajamas. You head to the bathroom.

Your foot catches on the carpet, and you start to fall.`,
    tutorial: `In some cases, a character will have to react fast. Whether it's catching a falling phone, or jumping away from danger, these situations place the characters fate in the hands of luck. You will have to pick a number 1 through 10. The right option, or options, will lead to success. Picking incorrectly, however, can lead to failure, and sometimes even death. You can always choose to fail….`,
    choices: [],
    action: {
        type: "react",
        successPercent: 7,
        successSection: "Pr.26.A",
        failureSection: "Pr.26.B"
    },
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.26.A": {
    id: "Pr.26.A",
    text: `You drop your pajamas and catch yourself before you hit the ground.

“Well, I think that means I'm way too tired. The sooner I get to bed, the better.” You think, pushing yourself back up.`,
    choices: [
        { text: "Continue", nextSection: "Pr.26.1" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.26.B": {
    id: "Pr.26.B",
    text: `You slam into the ground.

“Ow.” You groan, picking yourself back up. “I'm way too tired right now.”`,
    choices: [
        { text: "Continue", nextSection: "Pr.26.1" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  },

  "Pr.26.1": {
    id: "Pr.26.1",
    text: `You change into your pajamas, and crawl into bed. You fall asleep almost immediately.`,
    choices: [
        { text: "Proceed", nextSection: "prologue-part2" }
    ],
    chapter: "PROLOGUE",
    character: "MARTIN"
  }
};

export const prologuePart1: StoryPart = {
  id: "prologue-part1",
  title: "Prologue: A Room With A View - Part 1",
  introId: "prologue-part1",
  startSection: "opening",

  intro: {
    character: "Martin",
    location: "Shadow Road",
    time: "11:23 PM, May 29, 2021"
  },

  sections
};
