import type { StoryPart, StorySection, StoryStartContext } from "../storyTypes";

const sections: Record<string, StorySection> = {
    "Ch1-3-1.1": { // FIRST DRIVER: PAUL
        id: "Ch1-3-1.1",
        text: `The van pulls in next to a gas pump. Paul hops out, and goes to the pump.

“Okay, I'll be right back.” Mark says, climbing out beside you. Cecelia follows him.

“You coming in, Liz?” Alice asks.

“No.” Liz shakes her head. “I'm good, you guys go on.” 

You and Alice climb out, and head after the others. Once inside, you follow Mark to the drinks.

“Now the hard part. What to choose?” Mark grins. “So many options. And whatever I pick could have consequences.”

“What are you talking about?” Cecelia asks.

“Just think. If I picked coffee, that's one less coffee. Maybe a ton of people come in, buy out all the coffee. Since I took a coffee, the last person can't get coffee, right?” Mark asks.

“And…?” Alice asks.

“He doesn't get coffee, falls asleep at the wheel, crashes, and there's a massive wreck on the highway. All because I picked coffee over another drink. Butterfly effect.” Mark smiles.`,
        choices: [
            { text: "Continue", nextSection: "Ch1-3-1.2" }
        ],
        chapter: "CHAPTER 1",
        character: "ERIC"
    },
    
    "Ch1-3-1.2": { 
        id: "Ch1-3-1.2",
        text: `“Oh my god. Seriously?” Cecelia shakes her head. “I thought you were going somewhere with that, but no. Come on, Mark, you can do better than that.”

“Is that even how the butterfly effect works?” You ask.

“Well, yes, in a way.” Cecelia replies. “But it's always explained in stupid ways. Like what Mark just amazed us with.”

“But, as you said, it works like that.” Mark says. “So, without further ado, ladies and gentlemen, I choose… the iced tea!” He grabs a bottle from the cooler.

“Anticlimactic.” Alice sighs, pulling out an iced tea.

“Sorry, Mark. Iced tea just won't do.” Cecelia pulls out a coffee.`,
        choices: [
            { text: "Coffee", nextSection: "Ch1-3-1.2A" },
            { text: "Iced Tea", nextSection: "Ch1-3-1.2B" }
        ],
        chapter: "CHAPTER 1",
        character: "ERIC"
    },
    
    "Ch1-3-1.2A": { 
        id: "Ch1-3-1.2A",
        text: `“I'll agree with Cecelia on that one.” You say, grabbing a coffee. “And if there's a colossal wreck, they can name it after me.”

“Tsk Tsk.” Mark grins. “A choice you'll live to regret. Now, I'm going to go pay for my… life-saving iced tea.” He heads towards the cashier, and the girls follow.`,
        choices: [
            { text: "Follow Mark", nextSection: "Ch1-3-1.3" },
            { text: "Explore Store", nextSection: "Ch1-3-1.4" }
        ],
        chapter: "CHAPTER 1",
        character: "ERIC"
    },
    
    "Ch1-3-1.2B": { 
        id: "Ch1-3-1.2B",
        text: `“I'll save a life today.” You smile, grabbing an iced tea.

“A true hero.” Mark salutes you. “Now, let's go pay, Paul's probably about done out there.” He heads towards the cashier, and the girls follow.`,
        choices: [
            { text: "Follow Mark", nextSection: "Ch1-3-1.3" },
            { text: "Explore Store", nextSection: "Ch1-3-1.4" }
        ],
        chapter: "CHAPTER 1",
        character: "ERIC"
    },
    
    "Ch1-3-1.3": { 
        id: "Ch1-3-1.3",
        text: `You head towards the cashier. Mark is paying, while Cecelia and Alice are admiring keychains on a stand.

“Right, thank you.” Mark says, stepping back. You pay for your drink, and the girls come up behind you. You head towards the door.

“Drat!” Alice exclaims. “I left my wallet in the van!”`,
        choices: [
            { text: "Pay For Alice", nextSection: "Ch1-3-1.5" },
            { text: "Head Out To Van", nextSection: "Ch1-3-1.6" }
        ],
        chapter: "CHAPTER 1",
        character: "ERIC"
    },
    
    "Ch1-3-1.4": { 
        id: "Ch1-3-1.4",
        text: `You wander down the aisles, looking around.`,
        choices: [],
        action: {
            type: "explore",
            successPercent: 9,
            successSection: "Ch1-3-1.4S",
            failureSection: "Ch1-3-1.4F"
        },
        chapter: "CHAPTER 1",
        character: "ERIC"
    },
    
    "Ch1-3-1.4S": { 
        id: "Ch1-3-1.4S",
        text: `You spot a yellow book on the ground. You pick it up and open it. In your mind, you see a vision:`,
        vision: "Eric is inside an old wrecked car. Something roars outside. Eric looks down, and picks up a wrench.",
        choices: [
            { text: "Continue", nextSection: "Ch1-3-1.4S-1"}
        ],
        chapter: "CHAPTER 1",
        character: "ERIC",
        effects: [
            {
                type: "discover-book",
                id: "yellow-1",
                discoveredBy: "eric",
                chapter: "Chapter 1",
                location: "Gas Station",
                title: "Yellow Book 1",
                description: "You've discovered a Book of Fate. Its vision has been added to your collection."
            }
        ]
    },
    
    "Ch1-3-1.4S-1": { 
        id: "Ch1-3-1.4S-1",
        text: `You shake your head, and set the book on a shelf. Maybe you should go pay for your drink.

You head towards the cashier. Mark is paying, while Cecelia and Alice are admiring keychains on a stand.

“Right, thank you.” Mark says, stepping back. You pay for your drink, and the girls come up behind you. You head towards the door.

“Drat!” Alice exclaims. “I left my wallet in the van!”`,
        choices: [
            { text: "Pay For Alice", nextSection: "Ch1-3-1.5" },
            { text: "Head Out To Van", nextSection: "Ch1-3-1.6" }
        ],
        chapter: "CHAPTER 1",
        character: "ERIC"
    },
    
    "Ch1-3-1.4F": { 
        id: "Ch1-3-1.4F",
        text: `You find a large amount of cheap food and candy, but nothing interesting.

You head towards the cashier. Mark is paying, while Cecelia and Alice are admiring keychains on a stand.

“Right, thank you.” Mark says, stepping back. You pay for your drink, and the girls come up behind you. You head towards the door.

“Drat!” Alice exclaims. “I left my wallet in the van!”`,
        choices: [
            { text: "Pay For Alice", nextSection: "Ch1-3-1.5" },
            { text: "Head Out To Van", nextSection: "Ch1-3-1.6" }
        ],
        chapter: "CHAPTER 1",
        character: "ERIC"
    },
    
    "Ch1-3-1.5": { // End
        id: "Ch1-3-1.5",
        text: `“Here, I got it.” You turn back, and pull out your wallet.

“Oh, Eric, no, it's fine…” Alice protests.

“Don't worry about it.” You say, giving the money to the cashier.

“Well… Thank you.” She smiles.

You all head back out to the van. Paul has finished, and is waiting inside the van. Everyone climbs in.

“Ready to try this again?” Paul asks.

“Take it away!” Mark exclaims. “There's a whole day of road ahead of us.”

“Woo!” Paul starts the van, and pulls out, driving back to the highway.`,
        choices: [
            { text: "Proceed", nextSection: "chapter1-part4" }
        ],
        relationshipChanges: [
            { from: "alice", to: "eric", amount: 1}
        ],
        chapter: "CHAPTER 1",
        character: "ERIC"
    },
    
    "Ch1-3-1.6": { // End
        id: "Ch1-3-1.6",
        text: `“Here, Alice, I got this.” Mark says, turning back. You head out the door and back to the van. Paul has finished, and is waiting inside. You climb in, and the others come in behind you.

“Ready to try this again?” Paul asks.

“Take it away!” Mark exclaims. “We got a whole day of road ahead of us!”

“Woo!” Paul starts the van, and pulls out, driving back to the highway.`,
        choices: [
            { text: "Proceed", nextSection: "chapter1-part4" }
        ],
        chapter: "CHAPTER 1",
        character: "ERIC"
    },

    "Ch1-3-2.1": { // FIRST DRIVER: ALICE
        id: "Ch1-3-2.1",
        text: `The van pulls in next to a gas pump. Alice hops out, and goes to the pump.

“Okay, I'll be right back.” Mark says, climbing out beside you. Cecelia follows him.

“You coming, Liz?” Paul asks.

“No.” Liz shakes her head. “I'm good, you guys go on.” 

You and Paul climb out, and head after the others. Once inside, you follow Mark to the drinks.

“Now the hard part. What to choose?” Mark grins. “So many options. And whatever I pick could have consequences.”

“What are you talking about?” Cecelia asks.

“Just think. If I picked coffee, that's one less coffee. Maybe a ton of people come in, buy out all the coffee. Since I took a coffee, the last person can't get coffee, right?” Mark asks.

“Your point being…?” Paul asks.

“He doesn't get coffee, falls asleep at the wheel, crashes, and there's a massive wreck on the highway. All because I picked coffee over another drink. Butterfly effect.” Mark smiles.`,
        choices: [
            { text: "Continue", nextSection: "Ch1-3-2.2" }
        ],
        chapter: "CHAPTER 1",
        character: "ERIC"
    },
    
    "Ch1-3-2.2": { 
        id: "Ch1-3-2.2",
        text: `“Oh my god. Seriously?” Cecelia shakes her head. “I thought you were going somewhere with that, but no. Come on, Mark, you can do better than that.”

“Is that even how the butterfly effect works?” You ask.

“Well, yes, in a way.” Cecelia replies. “But it's always explained in stupid ways. Like what Mark just amazed us with.”

“But, as you said, it works like that.” Mark says. “So, without further ado, ladies and gentlemen, I choose… the iced tea!” He grabs a bottle from the cooler.

“Wow.” Paul sighs, pulling out an iced tea.

“Sorry, Mark. Iced tea just won't do.” Cecelia pulls out a coffee.`,
        choices: [
            { text: "Coffee", nextSection: "Ch1-3-2.2A" },
            { text: "Iced Tea", nextSection: "Ch1-3-2.2B" }
        ],
        chapter: "CHAPTER 1",
        character: "ERIC"
    },
    
    "Ch1-3-2.2A": { 
        id: "Ch1-3-2.2A",
        text: `“I'll agree with Cecelia on that one.” You say, grabbing a coffee. “And if there's a colossal wreck, they can name it after me.”

“Tsk Tsk.” Mark grins. “A choice you'll live to regret. Now, I'm going to go pay for my… life-saving iced tea.” He heads towards the cashier, and the girls follow.`,
        choices: [
            { text: "Follow Mark", nextSection: "Ch1-3-2.3" },
            { text: "Explore Store", nextSection: "Ch1-3-2.4" }
        ],
        chapter: "CHAPTER 1",
        character: "ERIC"
    },
    
    "Ch1-3-2.2B": { 
        id: "Ch1-3-2.2B",
        text: `“I'll save a life today.” You smile, grabbing an iced tea.

“A true hero.” Mark salutes you. “Now, let's go pay, Alice is probably about done out there.” He heads towards the cashier, and the girls follow.`,
        choices: [
            { text: "Follow Mark", nextSection: "Ch1-3-2.3" },
            { text: "Explore Store", nextSection: "Ch1-3-2.4" }
        ],
        chapter: "CHAPTER 1",
        character: "ERIC"
    },
    
    "Ch1-3-2.3": { 
        id: "Ch1-3-2.3",
        text: `You head towards the cashier. Mark is paying, while Cecelia and Paul are looking at keychains on a stand.

“Right, thank you.” Mark says, stepping back. You pay for your drink, and Cecelia comes up behind you. You head towards the door, when a loud crash sounds behind you. You spin to see that Paul knocked over the stand of keychains

“Crap!” He exclaims.`,
        choices: [
            { text: "Help Paul", nextSection: "Ch1-3-2.5" },
            { text: "Tease Paul", nextSection: "Ch1-3-2.6" }
        ],
        chapter: "CHAPTER 1",
        character: "ERIC"
    },
    
    "Ch1-3-2.4": { 
        id: "Ch1-3-2.4",
        text: `You wander down the aisles, looking around.`,
        choices: [],
        action: {
            type: "explore",
            successPercent: 9,
            successSection: "Ch1-3-2.4S",
            failureSection: "Ch1-3-2.4F"
        },
        chapter: "CHAPTER 1",
        character: "ERIC"
    },
    
    "Ch1-3-2.4S": { 
        id: "Ch1-3-2.4S",
        text: `You spot a yellow book on the ground. You pick it up and open it. In your mind, you see a vision:`,
        vision: "Eric is inside an old wrecked car. Something roars outside. Eric looks down, and picks up a wrench.",
        choices: [
            { text: "Continue", nextSection: "Ch1-3-2.4S-1"}
        ],
        chapter: "CHAPTER 1",
        character: "ERIC",
        effects: [
            {
                type: "discover-book",
                id: "yellow-1",
                discoveredBy: "eric",
                chapter: "Chapter 1",
                location: "Gas Station",
                title: "Yellow Book 1",
                description: "You've discovered a Book of Fate. Its vision has been added to your collection."
            }
        ]
    },
    
    "Ch1-3-2.4S-1": { 
        id: "Ch1-3-2.4S-1",
        text: `You shake your head, and set the book on a shelf. Maybe you should go pay for your drink.

You head towards the cashier. Mark is paying, while Cecelia and Paul are looking at keychains on a stand.

“Right, thank you.” Mark says, stepping back. You pay for your drink, and Cecelia comes up behind you. You head towards the door, when a loud crash sounds behind you. You spin to see that Paul knocked over the stand of keychains

“Crap!” He exclaims.`,
        choices: [
            { text: "Tease Paul", nextSection: "Ch1-3-2.5" },
            { text: "Help Paul", nextSection: "Ch1-3-2.6" }
        ],
        chapter: "CHAPTER 1",
        character: "ERIC"
    },
    
    "Ch1-3-2.4F": { 
        id: "Ch1-3-2.4F",
        text: `You find a large amount of cheap food and candy, but nothing interesting.

You head towards the cashier. Mark is paying, while Cecelia and Paul are looking at keychains on a stand.

“Right, thank you.” Mark says, stepping back. You pay for your drink, and Cecelia comes up behind you. You head towards the door, when a loud crash sounds behind you. You spin to see that Paul knocked over the stand of keychains

“Crap!” He exclaims.`,
        choices: [
            { text: "Pay For Alice", nextSection: "Ch1-3-2.5" },
            { text: "Head Out To Van", nextSection: "Ch1-3-2.6" }
        ],
        chapter: "CHAPTER 1",
        character: "ERIC"
    },
    
    "Ch1-3-2.5": { // End
        id: "Ch1-3-2.5",
        text: `“Yikes.” You and Mark start helping him pick up the keychains. The cashier is quietly chuckling.

The keychains are soon picked up, and the stand back in place. You all head out to the van. Alice has finished, and is waiting inside the van. Everyone climbs in.

“Took your time.” Alice says.

“Paul was admiring the displays.” Cecelia replies. You snort.

“Well, everyone ready?” Alice asks.

“Take it away!” Mark exclaims. “There's a whole day of road ahead of us.”

“Here goes!” Alice starts the van, and pulls out, driving back to the highway.`,
        choices: [
            { text: "Proceed", nextSection: "chapter1-part4" }
        ],
        relationshipChanges: [
            { from: "paul", to: "eric", amount: 1}
        ],
        chapter: "CHAPTER 1",
        character: "ERIC"
    },
    
    "Ch1-3-2.6": { // End
        id: "Ch1-3-2.6",
        text: `“Geez, Paul. Use your hands much?” You laugh. Paul sighs, and starts picking up the keychains. You and Mark help him. The cashier is quietly chuckling.
        
The keychains are soon picked up, and the stand back in place. You all head out to the van. Alice has finished, and is waiting inside the van. Everyone climbs in.

“Took your time.” Alice says.

“Paul was admiring the displays.” Cecelia replies. You snort.

“Well, everyone ready?” Alice asks.

“Take it away!” Mark exclaims. “There's a whole day of road ahead of us.”

“Here goes!” Alice starts the van, and pulls out, driving back to the highway.`,
        choices: [
            { text: "Proceed", nextSection: "chapter1-part4" }
        ],
        chapter: "CHAPTER 1",
        character: "ERIC"
    }
};

export const chapter1Part3: StoryPart = {
  id: "chapter1-part3",
  title: "Chapter 1: Road Trip - Part 3",
  introId: "chapter1-part3",

  startSection: (context: StoryStartContext): string => {
    return context.firstDriver === "paul"
      ? "Ch1-3-1.1"
      : "Ch1-3-2.1";
  },

  intro: {
    character: "Eric",
    location: "Gas Station",
    time: "9:33 AM, July 31, 2021"
  },

  sections
};
