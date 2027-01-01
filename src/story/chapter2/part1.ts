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
    },

    "Ch2-1.1A": {
        id: "Ch2-1.1A",
        text: `“Thanks.” You take his hand, and he helps pull you up and out of the van. You both hop down to the ground.

You look around. The moon is bright, and you can see fairly well. The van has slid almost fifty feet from the road, and looks rather bad. Some of the windows are smashed, a door is bent out of place, and one of the wheels looks twisted.

“Damn.” You mutter.

Everyone else is waiting by the road. You, Mark, and Cecelia seem to have escaped unscathed, although you know you'll be feeling sore tomorrow. Eric seems fine, although he has a cut down the side of his face, and his arm is covered in scratches. Liz is limping over to Alice, who appears to be in a daze.

“Hey Paul. Glad to see you're up.” Eric smiles weakly.`,
        choices: [
            { text: `"What Happened?"`, nextSection: "Ch2-1.2A" },
            { text: `"Is Everyone Okay?"`, nextSection: "Ch2-1.2B" }
        ],
        chapter: "CHAPTER 2",
        character: "PAUL"
    },

    "Ch2-1.1B": {
        id: "Ch2-1.1B",
        text: `“I got it.” You say. You climb up the seats and out of the van. Mark hops down to the ground, and you follow him.

You look around. The moon is bright, and you can see fairly well. The van has slid almost fifty feet from the road, and looks rather bad. Some of the windows are smashed, a door is bent out of place, and one of the wheels looks twisted.

“Damn.” You mutter.

Everyone else is waiting by the road. You, Mark, and Cecelia seem to have escaped unscathed, although you know you'll be feeling sore tomorrow. Eric seems fine, although he has a cut down the side of his face, and his arm is covered in scratches. Liz is limping over to Alice, who appears to be in a daze.

“Hey Paul. Glad to see you're up.” Eric smiles weakly.`,
        choices: [
            { text: `"What Happened?"`, nextSection: "Ch2-1.2A" },
            { text: `"Is Everyone Okay?"`, nextSection: "Ch2-1.2B" }
        ],
        chapter: "CHAPTER 2",
        character: "PAUL"
    },

    "Ch2-1.2A": {
        id: "Ch2-1.2A",
        text: `“What happened?” You ask.

“Still trying to figure that out.” Mark replies.

“Are we just ignoring the fact that Alice drove us off the road into a tree?” Cecelia asks. “She could have killed us!”

“I'm sure she had a reason.” Liz retorts.

“Oh, sure. I can think of at least ten reasons off the top of my head why I would happily crash my van into a tree.” Cecelia replies.

“I had a reason.” Alice groans. She seems to be coming out of her daze.

“Alice, you okay?” Liz asks.

“I think so. Just shook up.” She replies.

“Okay, what's your reason?” Cecelia asks.

“I was just driving. And then… there was just this… massive rock… in the middle of the road. I had to swerve to avoid it.” She explains.

Everyone looks down the road. There's no sign of any rocks in the road anywhere.

“Some rock. Was it a pebble?” Cecelia asks.

“No, I'm serious, it was there! But like, at first it wasn't, then it was. It just appeared.” Alice argues.`,
        choices: [
            { text: "Defend Alice", nextSection: "Ch2-1.3A" },
            { text: "Stay Silent", nextSection: "Ch2-1.3B" },
            { text: "Side With Cecelia", nextSection: "Ch2-1.3C" }
        ],
        chapter: "CHAPTER 2",
        character: "PAUL"
    },

    "Ch2-1.2B": {
        id: "Ch2-1.2B",
        text: `“Is everyone okay?” You ask.

“I think we're alright, all things considered.” Mark replies. “I'm most worried about Alice, she might have a concussion.”

“Are we just ignoring the fact that Alice drove us off the road into a tree?” Cecelia asks. “She could have killed us!”

“I'm sure she had a reason.” Liz retorts.

“Oh, sure. I can think of at least ten reasons off the top of my head why I would happily crash my van into a tree.” Cecelia replies.

“I had a reason.” Alice groans. She seems to be coming out of her daze.

“Alice, you okay?” Liz asks.

“I think so. Just shook up.” She replies.

“Okay, what's your reason?” Cecelia asks.

“I was just driving. And then… there was just this… massive rock… in the middle of the road. I had to swerve to avoid it.” She explains.

Everyone looks down the road. There's no sign of any rocks in the road anywhere.

“Some rock. Was it a pebble?” Cecelia asks.

“No, I'm serious, it was there! But like, at first it wasn't, then it was. It just appeared.” Alice argues.`,
        choices: [
            { text: "Defend Alice", nextSection: "Ch2-1.3A" },
            { text: "Stay Silent", nextSection: "Ch2-1.3B" },
            { text: "Side With Cecelia", nextSection: "Ch2-1.3C" }
        ],
        chapter: "CHAPTER 2",
        character: "PAUL"
    },

    "Ch2-1.3A": {
        id: "Ch2-1.3A",
        text: `“Okay. I believe you, Alice. I don't think you would have swerved off the road for no reason. Whether there's a rock there or not, your intentions were good.” You say.

“Thanks, Paul.” She smiles.

“I agree.” Eric says. “Paul said my thoughts exactly.”

“Okay then.” Cecelia sighs.

Mark hurriedly cuts in. “At this point, it doesn't matter if there was a rock there or not. We need to figure out what to do next.”

“Well, we're wrecked in the middle of nowhere, with no service. Not the best scenario.” Liz replies.

“What about that food and lodging down the road? We could at least stay there for the night, and maybe they have service. Or a way to contact someone.” Eric asks.

“The place that doesn't exist on the map? I've got a bad feeling about that.” Liz says.

“Do we have any other choice?” Eric replies.

“We'll put it to a vote.” Mark says. “Do we want to go to this place, which has food and lodging, but isn't on Liz's map? Or do we want to stay put, and figure out a better plan?”`,
        choices: [
            { text: "Go To Place", nextSection: "Ch2-1.4A" },
            { text: "Stay Put", nextSection: "Ch2-1.4B" }
        ],
        chapter: "CHAPTER 2",
        character: "PAUL",
        relationshipChanges: [
            { from: "alice", to: "paul", amount: 1 },
            { from: "eric", to: "paul", amount: 1 }
        ]
    },

    "Ch2-1.3B": {
        id: "Ch2-1.3B",
        text: `“Wow. So it was a magic rock.” Cecelia rolls her eyes.

“Cecelia, please.” Mark hurriedly cuts in. “At this point, it doesn't matter if there was a rock there or not. We need to figure out what to do next.”

“Well, we're wrecked in the middle of nowhere, with no service. Not the best scenario.” Liz replies.

“What about that food and lodging down the road? We could at least stay there for the night, and maybe they have service. Or a way to contact someone.” Eric asks.

“The place that doesn't exist on the map? I've got a bad feeling about that.” Liz says.

“Do we have any other choice?” Eric replies.

“We'll put it to a vote.” Mark says. “Do we want to go to this place, which has food and lodging, but isn't on Liz's map? Or do we want to stay put, and figure out a better plan?”`,
        choices: [
            { text: "Go To Place", nextSection: "Ch2-1.4A" },
            { text: "Stay Put", nextSection: "Ch2-1.4B" }
        ],
        chapter: "CHAPTER 2",
        character: "PAUL"
    },

    "Ch2-1.3C": {
        id: "Ch2-1.3C",
        text: `“Alice, there is no rock. I don't know what you think you saw, but there wasn't anything there. You can admit that you messed up.” You say.

“Paul, there was a rock there. Even if it wasn't a… normal rock, I was trying to keep us from a head-on collision.” Alice snaps.

“Hey!” Mark hurriedly cuts in. “At this point, it doesn't matter if there was a rock there or not. We need to figure out what to do next. So stop bickering!”

“Well, we're wrecked in the middle of nowhere, with no service. Not the best scenario.” Liz replies.

“What about that food and lodging down the road? We could at least stay there for the night, and maybe they have service. Or a way to contact someone.” Eric asks.

“The place that doesn't exist on the map? I've got a bad feeling about that.” Liz says.

“Do we have any other choice?” Eric replies.

“We'll put it to a vote.” Mark says. “Do we want to go to this place, which has food and lodging, but isn't on Liz's map? Or do we want to stay put, and figure out a better plan?”`,
        choices: [
            { text: "Go To Place", nextSection: "Ch2-1.4A" },
            { text: "Stay Put", nextSection: "Ch2-1.4B" }
        ],
        chapter: "CHAPTER 2",
        character: "PAUL",
        relationshipChanges: [
            { from: "alice", to: "paul", amount: -1 }
        ]
    },

    "Ch2-1.4A": {
        id: "Ch2-1.4A",
        text: `“We should stay here.” Alice says. “We don't know what that place even is.”

“I vote we go to the place. It's better than standing around here.” You say.

“I'm siding with Paul on this one.” Cecelia says.

“No, I think we should stay. Alice is right.” Liz replies.

“Alice, I'm sorry to disagree, but I really feel like we should go to the place.” Eric says.

“Okay, well, I vote we go as well.” Mark says. “That means majority voted for going.”

Liz sighs.`,
        choices: [
            { text: "Continue", nextSection: "Ch2-1.5" }
        ],
        chapter: "CHAPTER 2",
        character: "PAUL"
    },

    "Ch2-1.4B": {
        id: "Ch2-1.4B",
        text: `“We should stay here.” Alice says. “We don't know what that place even is.”

“I agree with Alice.” You say.

“No, we need to go to the place. I don't want to stand around here all night.” Cecelia argues.

“I don't feel like going there is the best idea.” Liz replies.

“I gotta side with Cecelia on this one.” Eric says. “We should go.”

“Well, I'm voting go.” Mark says.

“So it's a tied vote?” You ask.

“Yeah, well, I'm gonna take charge here.” Mark says. “We need to go to this place, because out here we're basically hoping someone will drive down this back road. If this place has lodging and food, they gotta have a way to contact people. We can call a tow truck from there.”

“Fine.” Liz sighs. “I'm just saying something feels off.”

“Noted.” Mark answers.`,
        choices: [
            { text: "Continue", nextSection: "Ch2-1.5" }
        ],
        chapter: "CHAPTER 2",
        character: "PAUL"
    },

    "Ch2-1.5": {
        id: "Ch2-1.5",
        text: `“Are we taking our stuff?” Cecelia asks.

“Oh, didn't think of that.” Eric mutters.

“Do we really want to lug it all the way there, only to find that there's no lodging or something stupid like that, then lug it all the way back?” Alice asks.

“We don't want to leave it here alone.” Mark replies.

“Tell you what.” Liz says. “My leg is feeling pretty bad, I don't know if I'm up for walking aways at the moment. I'll stay here with the stuff, and if it works out, you can come back and pick me and the stuff up.”

“That's not an amazing idea, but I'm afraid it's our best choice.” Mark replies.

“So Liz will stay behind, and some of us will need to come back? That's a lot of extra traveling.” Cecelia says.

“I know.” Mark sighs. “But we'll do it. One thing though. We're not leaving Liz alone out here. Buddy system. Someone'll have to stay with her.”`,
        choices: [
            { text: "Volunteer", nextSection: "Ch2-1.6" },
            { text: "Stay Silent", nextSection: "Ch2-1.7" }
        ],
        chapter: "CHAPTER 2",
        character: "PAUL"
    },

    "Ch2-1.6": {  // End
        id: "Ch2-1.6",
        text: `“I'll stay.” You say. Liz smiles at you.

“Okay. You guys hang tight, be careful. We'll be back for you as soon as we can.” Mark says.

“Peace.” Eric waves, as the others start to walk off.

“Good luck!” You call. You and Liz watch them walk down the road until they turn out of sight.

“Well. Now we wait.” Liz says, sitting down gingerly.

“How's your leg?” You sit down next to her.

“It's been better.” She replies. “Don't worry about it. As long as I don't have to run for my life for a while, I'll be fine.”

You nod, and prepare yourself for a long wait.`,
        choices: [
            { text: "Proceed", nextSection: "chapter2-part2" }
        ],
        chapter: "CHAPTER 2",
        character: "PAUL",
        relationshipChanges: [
            { from: "liz", to: "paul", amount: 1 }
        ],
        effects: [
            {
                type: "update-path",
                id: "lovebirds",
                title: "Lovebirds",
                description: "Paul stayed with Liz at the van.",
                chapter: "Chapter 1"
            },
            {
                type: "update-lovebirds",
                amount: 1
            }
        ]
    },

    "Ch2-1.7": {  // End
        id: "Ch2-1.7",
        text: `Alice looks around. “I'll stay.”

“Thanks, Alice.” Liz smiles.

“Okay, you girls hang tight, be careful. We'll be back for you as soon as we can.”  Mark says.

“Peace.” Eric waves, as you start to walk off.”

“Good luck!” Alice calls after you.

You follow Mark down the road. In a few minutes, you're out of sight of the van.`,
        choices: [
            { text: "Proceed", nextSection: "chapter2-part2" }
        ],
        chapter: "CHAPTER 2",
        character: "PAUL",
        relationshipChanges: [
            { from: "liz", to: "alice", amount: 1 }
        ],
        effects: [
            {
                type: "update-path",
                id: "lovebirds",
                title: "Lovebirds",
                description: "Paul did not stay with Liz at the van.",
                chapter: "Chapter 1"
            },
            {
                type: "update-lovebirds",
                amount: -1
            }
        ]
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