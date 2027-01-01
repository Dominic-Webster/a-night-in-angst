import type { StoryPart, StorySection, StoryStartContext } from "../storyTypes";

const sections: Record<string, StorySection> = {
    "Ch1-2-1.1": { // FIRST DRIVER: PAUL
        id: "Ch1-2-1.1",
        text: `You pull out your phone, and open the directions to the cabin.

“Which way am I going?” Paul asks.

“Take I-80 East.” You reply. He nods, and drives in the direction of the highway.

“What time are we going to get there?” Cecelia asks from the back.

“Probably around midnight.” You answer.

“Yikes. Long drive.” Eric mutters. Alice elbows him.

“Not that you're driving much of it. Should have gotten your license before we left.” She teases.

“Nah, Eric knew he should wait until after all the long drives are done to get his license.” Mark adds.

“Hey. I'm working on it. I finished the lessons, just need to do the test.” Eric defends himself.`,
        choices: [
            { text: "Continue", nextSection: "Ch1-2-1.1A" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },
    
    "Ch1-2-1.1A": {
        id: "Ch1-2-1.1A",
        text: `“Don't worry, Eric.” Cecelia grins. “You can make up for not driving by carrying all our luggage into the cabin for us.”

“There you go.” Paul says.

Eric laughs. “Deal.”

Paul turns onto the highway. “Is there anything on the radio?”

You flick through the stations. “Nothing good.” You reply.

“Typical.” Cecelia mutters.

“I came prepared for just this situation.” Mark says. “Liz, open the glovebox, I packed some CD's.”

You open the glovebox, and see several CD's, alongside a red book.`,
        choices: [
            { text: "Pick Out CD", nextSection: "Ch1-2-1.2" },
            { text: "Pick Up Book", nextSection: "Ch1-2-1.3" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },
    
    "Ch1-2-1.2": {
        id: "Ch1-2-1.2",
        text: `“Well, we got several CD's, what does everyone want?” You ask.

“Go with Ice Nine Kills.” Mark answers

“Ugh, no. Is there, like, Michael Jackson, or something like that?” Alice says.

“Agreed.” Eric adds.

“Mark, did you pack Taylor Swift?” Cecelia asks.

“Personally, I'd like some heavy metal, but I'm fine with anything.” Paul says.`,
        choices: [
            { text: `'The Silver Scream' - Ice Nine Kills`, nextSection: "Ch1-2-1.2A" },
            { text: `'1989' - Taylor Swift`, nextSection: "Ch1-2-1.2B" },
            { text: `'Thriller' - Michael Jackson`, nextSection: "Ch1-2-1.2C" },
            { text: `'I Walk The Line' - Johnny Cash`, nextSection: "Ch1-2-1.2D" },
            { text: `'Black Album' - Metallica`, nextSection: "Ch1-2-1.2E" },
            { text: `'Abbey Road' - The Beatles`, nextSection: "Ch1-2-1.2F" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },
    
    "Ch1-2-1.2A": { //The Silver Scream
        id: "Ch1-2-1.2A",
        text: `“Okay Mark, here you go.” You say, putting in the CD. Alice groans.

“Relax, Alice. The torture will be over soon.” Eric says.

“You have no taste for music.” Mark teases.

“I don't think you've earned the right to say that, Mark.” Paul laughs.

The music plays, and in the backseats you hear conversations start. You smile, and lean back. This is going to be a good week.

Paul pulls onto the highway. “How long are we on here?”

“For a while. I'll let you know when we have to get off.” You reply.

He nods, then groans. “Lovely.”

You look ahead, and see that traffic has built up.

“Seriously?” Cecelia exclaims. You let out a sigh, and Paul looks over at you.`,
        choices: [
            { text: `"See Something You Like?"`, nextSection: "Ch1-2-1.4A" },
            { text: `"Eyes On The Road"`, nextSection: "Ch1-2-1.4B" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ",
        relationshipChanges: [
            { from: "mark", to: "liz", amount: 1 }
        ]
    },
    
    "Ch1-2-1.2B": { //1989
        id: "Ch1-2-1.2B",
        text: `“Okay, Ce', here you go.” You say, putting in the CD.

“Thanks!” She replies.

“Am I allowed to admit to liking Taylor Swift?” Eric asks.

“Only around us.” Mark replies.

The music plays, and in the backseats you hear conversations start. You smile, and lean back. This is going to be a good week.

Paul pulls onto the highway. “How long are we on here?”

“For a while. I'll let you know when we have to get off.” You reply.

He nods, then groans. “Lovely.”

You look ahead, and see that traffic has built up.

“Seriously?” Cecelia exclaims. You let out a sigh, and Paul looks over at you.`,
        choices: [
            { text: `"See Something You Like?"`, nextSection: "Ch1-2-1.4A" },
            { text: `"Eyes On The Road"`, nextSection: "Ch1-2-1.4B" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ",
        relationshipChanges: [
            { from: "cecelia", to: "liz", amount: 1 }
        ]
    },
    
    "Ch1-2-1.2C": { //Thriller
        id: "Ch1-2-1.2C",
        text: `“Here you are, Alice.” You say, putting in the CD.

“Thanks.” She replies.

“Now this is good music.” Eric says.

“I can't argue.” Cecelia shrugs.

The music plays, and in the backseats you hear conversations start. You smile, and lean back. This is going to be a good week.

Paul pulls onto the highway. “How long are we on here?”

“For a while. I'll let you know when we have to get off.” You reply.

He nods, then groans. “Lovely.”

You look ahead, and see that traffic has built up.

“Seriously?” Cecelia exclaims. You let out a sigh, and Paul looks over at you.`,
        choices: [
            { text: `"See Something You Like?"`, nextSection: "Ch1-2-1.4A" },
            { text: `"Eyes On The Road"`, nextSection: "Ch1-2-1.4B" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ",
        relationshipChanges: [
            { from: "eric", to: "liz", amount: 1 },
            { from: "alice", to: "liz", amount: 1 }
        ]
    },
    
    "Ch1-2-1.2D": { //I Walk The Line
        id: "Ch1-2-1.2D",
        text: `“You know what, since you guys aren't gonna agree on anything, let's just listen to some country.” You say, putting in the CD.

“Oh, I didn't know we had that. Good choice.” Paul replies.

The music plays, and in the backseats you hear conversations start. You smile, and lean back. This is going to be a good week.

Paul pulls onto the highway. “How long are we on here?”

“For a while. I'll let you know when we have to get off.” You reply.

He nods, then groans. “Lovely.”

You look ahead, and see that traffic has built up.

“Seriously?” Cecelia exclaims. You let out a sigh, and Paul looks over at you.`,
        choices: [
            { text: `"See Something You Like?"`, nextSection: "Ch1-2-1.4A" },
            { text: `"Eyes On The Road"`, nextSection: "Ch1-2-1.4B" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },
    
    "Ch1-2-1.2E": { //Black Album
        id: "Ch1-2-1.2E",
        text: `“Okay Paul, here you go.” You say, putting in the CD.

“Nice, thanks!” He replies.

“Why do you like this band? I can't stand them.” Cecelia asks.

“You can't choose what you like, Ce'. It just happens.” He answers.

“Truth.” Eric says.

The music plays, and in the backseats you hear conversations start. You smile, and lean back. This is going to be a good week.

Paul pulls onto the highway. “How long are we on here?”

“For a while. I'll let you know when we have to get off.” You reply.

He nods, then groans. “Lovely.”

You look ahead, and see that traffic has built up.

“Seriously?” Cecelia exclaims. You let out a sigh, and Paul looks over at you.`,
        choices: [
            { text: `"See Something You Like?"`, nextSection: "Ch1-2-1.4A" },
            { text: `"Eyes On The Road"`, nextSection: "Ch1-2-1.4B" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ",
        relationshipChanges: [
            { from: "paul", to: "liz", amount: 1 }
        ]
    },
    
    "Ch1-2-1.2F": { //Abbey Road
        id: "Ch1-2-1.2F",
        text: `“You guys aren't agreeing on anything, so here.” You put in the CD. “You can't go wrong with the Beatles.”

“Alright then, fair.” Eric answers.

The music plays, and in the backseats you hear conversations start. You smile, and lean back. This is going to be a good week.

Paul pulls onto the highway. “How long are we on here?”

“For a while. I'll let you know when we have to get off.” You reply.

He nods, then groans. “Lovely.”

You look ahead, and see that traffic has built up.

“Seriously?” Cecelia exclaims. You let out a sigh, and Paul looks over at you.`,
        choices: [
            { text: `"See Something You Like?"`, nextSection: "Ch1-2-1.4A" },
            { text: `"Eyes On The Road"`, nextSection: "Ch1-2-1.4B" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },
    
    "Ch1-2-1.3": {
        id: "Ch1-2-1.3",
        text: `You pull out the book, and open it up. In your mind, you see a vision:`,
        vision: 'The van is driving along an old back road, when suddenly, it swerves, falling on its side and crashing into a tree.',
        choices: [
            { text: "Continue", nextSection: "Ch1-2-1.3A" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ",
        effects: [
            {
                type: "discover-book",
                id: "red-2",
                discoveredBy: "liz",
                chapter: "Chapter 1",
                location: "Van",
                title: "Red Book 2",
                description: "You've discovered a Book of Fate. Its vision has been added to your collection."
            }
        ]
    },
    
    "Ch1-2-1.3A": {
        id: "Ch1-2-1.3A",
        text: `You shake your head, and place the book back.

“Well, we got several CD's, what does everyone want?” You ask.

“Go with Ice Nine Kills.” Mark answers

“Ugh, no. Is there, like, Michael Jackson, or something like that?” Alice says.

“Agreed.” Eric adds.

“Mark, did you pack Taylor Swift?” Cecelia asks.

“Personally, I'd like some heavy metal, but I'm fine with anything.” Paul says.`,
        choices: [
            { text: `'The Silver Scream' - Ice Nine Kills`, nextSection: "Ch1-2-1.2A" },
            { text: `'1989' - Taylor Swift`, nextSection: "Ch1-2-1.2B" },
            { text: `'Thriller' - Michael Jackson`, nextSection: "Ch1-2-1.2C" },
            { text: `'I Walk The Line' - Johnny Cash`, nextSection: "Ch1-2-1.2D" },
            { text: `'Black Album' - Metallica`, nextSection: "Ch1-2-1.2E" },
            { text: `'Abbey Road' - The Beatles`, nextSection: "Ch1-2-1.2F" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },
    
    "Ch1-2-1.4A": {
        id: "Ch1-2-1.4A",
        text: `“See something you like?” You tease. He blushes, and looks back to the road. You exchange a glance with Alice, who simply smiles and shakes her head.

“We're not going to be stuck here long, are we?” Eric asks.

You look at the GPS, and see almost no traffic on the road. “I don't think so. Just a small delay here.”

“Wonder what happened.” Alice mutters.

You keep on driving, and the traffic merges into one lane. You look out the window, and see everyone is driving around the recent wreck of two cars.

“Damn.” Mark comments.

“Poor suckers. That ruined their day.” Paul says.

“More like ruined their month. Think of the car repairs and bills they'll have to deal with.” Cecelia replies.

“Let's drive carefully today, okay.” Alice says.

“Yeah.” Paul nods.

Once you get past the wreck and back into two lanes, traffic disappears.

“Okay. Back on track.” Eric sighs.

“Um… Actually…” Paul shakes his head. “We're low on gas.”`,
        choices: [
            {
                text: "Continue",
                nextSection: "Ch1-2-1.6",
                conditionalNextSections: [
                    {
                    relationship: {
                        from: "cecelia",
                        to: "paul",
                        operator: "<",
                        value: 2
                    },
                    nextSection: "Ch1-2-1.5"
                    },
                    {
                    relationship: {
                        from: "cecelia",
                        to: "paul",
                        operator: ">",
                        value: 1
                    },
                    nextSection: "Ch1-2-1.6"
                    }
                ]
            }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ",
        relationshipChanges: [
            { from: "paul", to: "liz", amount: 1 },
            { from: "liz", to: "paul", amount: 1 }
        ]
    },
    
    "Ch1-2-1.4B": {
        id: "Ch1-2-1.4B",
        text: `“Eyes on the road, pal.” You say. He quickly looks back to the road.

“We're not going to be stuck here long, are we?” Eric asks.

You look at the GPS, and see almost no traffic on the road. “I don't think so. Just a small delay here.”

“Wonder what happened.” Alice mutters.

You keep on driving, and the traffic merges into one lane. You look out the window, and see everyone is driving around the recent wreck of two cars.

“Damn.” Mark comments.

“Poor suckers. That ruined their day.” Paul says.

“More like ruined their month. Think of the car repairs and bills they'll have to deal with.” Cecelia replies.

“Let's drive carefully today, okay.” Alice says.

“Yeah.” Paul nods.`,
        choices: [
            {
                text: "Continue",
                nextSection: "Ch1-2-1.6",
                conditionalNextSections: [
                    {
                    relationship: {
                        from: "cecelia",
                        to: "paul",
                        operator: "<",
                        value: 2
                    },
                    nextSection: "Ch1-2-1.5"
                    },
                    {
                    relationship: {
                        from: "cecelia",
                        to: "paul",
                        operator: ">",
                        value: 1
                    },
                    nextSection: "Ch1-2-1.6"
                    }
                ]
            }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },

    "Ch1-2-1.5": { //Cecelia-Paul < 2
        id: "Ch1-2-1.5",
        text: `Once you get past the wreck and back into two lanes, traffic disappears.

“Okay. Back on track.” Eric sighs.

“Um… Actually…” Paul shakes his head. “We're low on gas.”

“Wow, nice job, Paul. Couldn't have noticed that before we got on the highway, could you?” Cecelia scolds.`,
        choices: [
            { text: "Defend Paul", nextSection: "Ch1-2-1.5A" },
            { text: "Stay Silent", nextSection: "Ch1-2-1.5B" },
            { text: "Berate Paul", nextSection: "Ch1-2-1.5C" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },

    "Ch1-2-1.5A": { // End
        id: "Ch1-2-1.5A",
        text: `“Oh, shut up, Cecelia.” You reply.

Cecelia huffs. “Wow. You're really defending this guy?”

“Guys, can we calm down?” Alice asks. “Let's just get gas at the next possible turnoff.”

“Yeah, how far ahead is that?” Paul asks.

You look at the phone. “Two miles.”

“Right.” He replies. “We'll stop there.”

“While we're there, I'd like to run in and grab a drink.” Mark says.

“I'll come with.” Eric adds.

The van keeps driving down the highway.`,
        choices: [
            { text: "Proceed", nextSection: "chapter1-part3" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ",
        relationshipChanges: [
            { from: "paul", to: "liz", amount: 1},
            { from: "cecelia", to: "liz", amount: -1}
        ]
    },

    "Ch1-2-1.5B": { // End
        id: "Ch1-2-1.5B",
        text: `“Look, I'm sorry. I'll stop at the next gas station we come to.” Paul replies. “Liz, how far ahead is that?”

You look at the phone. “Two miles.”

“Right.” He replies. “We'll stop there.”

“While we're there, I'd like to run in and grab a drink.” Mark says.

“I'll come with.” Eric adds.

The van keeps driving down the highway.`,
        choices: [
            { text: "Proceed", nextSection: "chapter1-part3" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },

    "Ch1-2-1.5C": { // End
        id: "Ch1-2-1.5C",
        text: `“Paul doesn't have the time to pay attention to unimportant details.” You reply. “Such as whether we have enough fuel to even get anywhere.”

“Hey!” Paul complains. “I'm sorry.”

Cecelia sighs. “Can your apologies fill the gas tank? No. So quit yapping, and find the nearest gas station.”

“Yeesh.” Eric mutters.

“Liz, how far ahead is the nearest gas station?” Alice asks.

You look at the phone. “Two miles.”

“Right.” He replies. “We'll stop there.”

“While we're there, I'd like to run in and grab a drink.” Mark says.

“I'll come with.” Eric adds.

The van keeps driving down the highway.`,
        choices: [
            { text: "Proceed", nextSection: "chapter1-part3" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },

    "Ch1-2-1.6": { //Cecelia-Paul > 1 (End)
        id: "Ch1-2-1.6",
        text: `Once you get past the wreck and back into two lanes, traffic disappears.

“Okay. Back on track.” Eric sighs.

“Um… Actually…” Paul shakes his head. “We're low on gas.”

“Shoot.” Alice replies. “Liz, how far ahead is the nearest gas station.”

You look at the phone. “Two miles.”

“Right.” Paul replies. “We'll stop there.”

“While we're there, I'd like to run in and grab a drink.” Mark says.

“I'll come with.” Eric adds.

The van keeps driving down the highway.`,
        choices: [
            { text: "Proceed", nextSection: "chapter1-part3" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },

    "Ch1-2-2.1": { // FIRST DRIVER: ALICE
        id: "Ch1-2-2.1",
        text: `You pull out your phone, and open the directions to the cabin.

“Which way am I going?” Alice asks.

“Take I-80 East.” You reply. She nods, and drives in the direction of the highway.

“What time are we going to get there?” Cecelia asks from the back.

“Probably around midnight.” You answer.

“Yikes. Long drive.” Eric mutters. Alice snorts.

“Not that you're driving much of it. Should have gotten your license before we left.” She teases.

“Nah, Eric knew he should wait until after all the long drives are done to get his license.” Mark adds.

“Hey. I'm working on it. I finished the lessons, just need to do the test.” Eric defends himself.`,
        choices: [
            { text: "Continue", nextSection: "Ch1-2-2.1A" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },
    
    "Ch1-2-2.1A": {
        id: "Ch1-2-2.1A",
        text: `“Don't worry, Eric.” Cecelia grins. “You can make up for not driving by carrying all our luggage into the cabin for us.”

“There you go.” Paul says.

Eric laughs. “Deal.”

Alice turns onto the highway. “Is there anything on the radio?”

You flick through the stations. “Nothing good.” You reply.

“Typical.” Cecelia mutters.

“I came prepared for just this situation.” Mark says. “Liz, open the glovebox, I packed some CD's.”

You open the glovebox, and see several CD's, alongside a red book.`,
        choices: [
            { text: "Pick Out CD", nextSection: "Ch1-2-2.2" },
            { text: "Pick Up Book", nextSection: "Ch1-2-2.3" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },
    
    "Ch1-2-2.2": {
        id: "Ch1-2-2.2",
        text: `“Well, we got several CD's, what does everyone want?” You ask.

“Go with Ice Nine Kills.” Mark answers

“Ugh, no. Is there, like, Michael Jackson, or something like that?” Alice says.

“Agreed.” Eric adds.

“Mark, did you pack Taylor Swift?” Cecelia asks.

“Personally, I'd like some heavy metal, but I'm fine with anything.” Paul says.`,
        choices: [
            { text: `'The Silver Scream' - Ice Nine Kills`, nextSection: "Ch1-2-2.2A" },
            { text: `'1989' - Taylor Swift`, nextSection: "Ch1-2-2.2B" },
            { text: `'Thriller' - Michael Jackson`, nextSection: "Ch1-2-2.2C" },
            { text: `'I Walk The Line' - Johnny Cash`, nextSection: "Ch1-2-2.2D" },
            { text: `'Black Album' - Metallica`, nextSection: "Ch1-2-2.2E" },
            { text: `'Abbey Road' - The Beatles`, nextSection: "Ch1-2-2.2F" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },
    
    "Ch1-2-2.2A": { //The Silver Scream
        id: "Ch1-2-2.2A",
        text: `“Okay Mark, here you go.” You say, putting in the CD. Alice groans.

“Relax, Alice. The torture will be over soon.” Eric says.

“You have no taste for music.” Mark teases.

“I don't think you've earned the right to say that, Mark.” Paul laughs.

The music plays, and in the backseats you hear conversations start. You smile, and lean back. This is going to be a good week.

Alice pulls onto the highway. “How long are we on here?”

“For a while. I'll let you know when we have to get off.” You reply.

She nods, then groans. “Great.”

You look ahead, and see that traffic has built up.

“Seriously?” Cecelia exclaims.

“Where'd this traffic come from?” Alice asks. You look at your phone.

“I'm not even seeing any sign of traffic on the map.” You reply.

“Wonder what happened.” Paul mutters.`,
        choices: [
            { text: "Continue", nextSection: "Ch1-2-2.4" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ",
        relationshipChanges: [
            { from: "mark", to: "liz", amount: 1 }
        ]
    },
    
    "Ch1-2-2.2B": { //1989
        id: "Ch1-2-2.2B",
        text: `“Okay, Ce', here you go.” You say, putting in the CD.

“Thanks!” She replies.

“Am I allowed to admit to liking Taylor Swift?” Eric asks.

“Only around us.” Mark replies.

The music plays, and in the backseats you hear conversations start. You smile, and lean back. This is going to be a good week.

Alice pulls onto the highway. “How long are we on here?”

“For a while. I'll let you know when we have to get off.” You reply.

She nods, then groans. “Great.”

You look ahead, and see that traffic has built up.

“Seriously?” Cecelia exclaims.

“Where'd this traffic come from?” Alice asks. You look at your phone.

“I'm not even seeing any sign of traffic on the map.” You reply.

“Wonder what happened.” Paul mutters.`,
        choices: [
            { text: "Continue", nextSection: "Ch1-2-2.4" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ",
        relationshipChanges: [
            { from: "cecelia", to: "liz", amount: 1 }
        ]
    },
    
    "Ch1-2-2.2C": { //Thriller
        id: "Ch1-2-2.2C",
        text: `“Here you are, Alice.” You say, putting in the CD.

“Thanks.” She replies.

“Now this is good music.” Eric says.

The music plays, and in the backseats you hear conversations start. You smile, and lean back. This is going to be a good week.

Alice pulls onto the highway. “How long are we on here?”

“For a while. I'll let you know when we have to get off.” You reply.

She nods, then groans. “Great.”

You look ahead, and see that traffic has built up.

“Seriously?” Cecelia exclaims.

“Where'd this traffic come from?” Alice asks. You look at your phone.

“I'm not even seeing any sign of traffic on the map.” You reply.

“Wonder what happened.” Paul mutters.`,
        choices: [
            { text: "Continue", nextSection: "Ch1-2-2.4" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ",
        relationshipChanges: [
            { from: "eric", to: "liz", amount: 1 },
            { from: "alice", to: "liz", amount: 1 }
        ]
    },
    
    "Ch1-2-2.2D": { //I Walk The Line
        id: "Ch1-2-2.2D",
        text: `“You know what, since you guys aren't gonna agree on anything, let's just listen to some country.” You say, putting in the CD.

“Oh, I didn't know we had that. Good choice.” Paul replies.

The music plays, and in the backseats you hear conversations start. You smile, and lean back. This is going to be a good week.

Alice pulls onto the highway. “How long are we on here?”

“For a while. I'll let you know when we have to get off.” You reply.

She nods, then groans. “Great.”

You look ahead, and see that traffic has built up.

“Seriously?” Cecelia exclaims.

“Where'd this traffic come from?” Alice asks. You look at your phone.

“I'm not even seeing any sign of traffic on the map.” You reply.

“Wonder what happened.” Paul mutters.`,
        choices: [
            { text: "Continue", nextSection: "Ch1-2-2.4" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },
    
    "Ch1-2-2.2E": { //Black Album
        id: "Ch1-2-2.2E",
        text: `“Okay Paul, here you go.” You say, putting in the CD.

“Nice, thanks!” He replies.

“Why do you like this band? I can't stand them.” Cecelia asks.

“You can't choose what you like, Ce'. It just happens.” He answers.

“Truth.” Eric says.

The music plays, and in the backseats you hear conversations start. You smile, and lean back. This is going to be a good week.

Alice pulls onto the highway. “How long are we on here?”

“For a while. I'll let you know when we have to get off.” You reply.

She nods, then groans. “Great.”

You look ahead, and see that traffic has built up.

“Seriously?” Cecelia exclaims.

“Where'd this traffic come from?” Alice asks. You look at your phone.

“I'm not even seeing any sign of traffic on the map.” You reply.

“Wonder what happened.” Paul mutters.`,
        choices: [
            { text: "Continue", nextSection: "Ch1-2-2.4" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ",
        relationshipChanges: [
            { from: "paul", to: "liz", amount: 1 }
        ]
    },
    
    "Ch1-2-2.2F": { //Abbey Road
        id: "Ch1-2-2.2F",
        text: `“You guys aren't agreeing on anything, so here.” You put in the CD. “You can't go wrong with the Beatles.”

“Alright then, fair.” Eric answers.

The music plays, and in the backseats you hear conversations start. You smile, and lean back. This is going to be a good week.

Alice pulls onto the highway. “How long are we on here?”

“For a while. I'll let you know when we have to get off.” You reply.

She nods, then groans. “Great.”

You look ahead, and see that traffic has built up.

“Seriously?” Cecelia exclaims.

“Where'd this traffic come from?” Alice asks. You look at your phone.

“I'm not even seeing any sign of traffic on the map.” You reply.

“Wonder what happened.” Paul mutters.`,
        choices: [
            { text: "Continue", nextSection: "Ch1-2-2.4" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },
    
    "Ch1-2-2.3": {
        id: "Ch1-2-2.3",
        text: `You pull out the book, and open it up. In your mind, you see a vision:`,
        vision: 'The van is driving along an old back road, when suddenly, it swerves, falling on its side and crashing into a tree.',
        choices: [
            { text: "Continue", nextSection: "Ch1-2-2.3A" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ",
        effects: [
            {
                type: "discover-book",
                id: "red-2",
                discoveredBy: "liz",
                chapter: "Chapter 1",
                location: "Van",
                title: "Red Book 2",
                description: "You've discovered a Book of Fate. Its vision has been added to your collection."
            }
        ]
    },
    
    "Ch1-2-2.3A": {
        id: "Ch1-2-2.3A",
        text: `You shake your head, and place the book back.

“Well, we got several CD's, what does everyone want?” You ask.

“Go with Ice Nine Kills.” Mark answers

“Ugh, no. Is there, like, Michael Jackson, or something like that?” Alice says.

“Agreed.” Eric adds.

“Mark, did you pack Taylor Swift?” Cecelia asks.

“Personally, I'd like some heavy metal, but I'm fine with anything.” Paul says.`,
        choices: [
            { text: `'The Silver Scream' - Ice Nine Kills`, nextSection: "Ch1-2-2.2A" },
            { text: `'1989' - Taylor Swift`, nextSection: "Ch1-2-2.2B" },
            { text: `'Thriller' - Michael Jackson`, nextSection: "Ch1-2-2.2C" },
            { text: `'I Walk The Line' - Johnny Cash`, nextSection: "Ch1-2-2.2D" },
            { text: `'Black Album' - Metallica`, nextSection: "Ch1-2-2.2E" },
            { text: `'Abbey Road' - The Beatles`, nextSection: "Ch1-2-2.2F" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },
    
    "Ch1-2-2.4": {
        id: "Ch1-2-2.4",
        text: `You keep on driving, and the traffic merges into one lane. You look out the window, and see everyone is driving around the recent wreck of two cars.

“Damn.” Mark comments.

“Poor suckers. That ruined their day.” Paul says.

“More like ruined their month. Think of the car repairs and bills they'll have to deal with.” Cecelia replies.

“Let's drive carefully today, okay.” Eric says.

“Yeah.” Alice nods.

Once you get past the wreck and back into two lanes, traffic disappears.

“Okay. Back on track.” Eric sighs.

“Well…” Alice shakes her head. “Hate to bring this up, but we're low on gas.”`,
        choices: [
            { text: "Tease Alice", nextSection: "Ch1-2-2.5" },
            { text: "Look For Gas Station", nextSection: "Ch1-2-2.6" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },

    "Ch1-2-2.5": { // End
        id: "Ch1-2-2.5",
        text: `“Nice job, Alice.” You smile. “Setting out on a long drive, and not even checking the gas.”

“You'd do the same thing.” She says, keeping her eyes on the road. “Now shut up and look for a gas station.”

You look at your phone.

“How far ahead is the nearest one?” Paul asks.

“Two miles.” You reply.

“Be there in no time.” Alice says.

“While we're there, I'd like to run in and grab a drink.” Mark comments.

“I'll come with.” Eric replies.

The van keeps driving down the highway.`,
        choices: [
            { text: "Proceed", nextSection: "chapter1-part3" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    },

    "Ch1-2-2.6": { // End
        id: "Ch1-2-2.6",
        text: `“Typical. Can anything go right?” You mutter. “I'll look for a gas station.”

You look at your phone.

“How far ahead is the nearest one?” Paul asks.

“Two miles.” You reply.

“Be there in no time.” Alice says.

“While we're there, I'd like to run in and grab a drink.” Mark comments.

“I'll come with.” Eric replies.

The van keeps driving down the highway.`,
        choices: [
            { text: "Proceed", nextSection: "chapter1-part3" }
        ],
        chapter: "CHAPTER 1",
        character: "LIZ"
    }
};

export const chapter1Part2: StoryPart = {
  id: "chapter1-part2",
  title: "Chapter 1: Road Trip - Part 2",
  introId: "chapter1-part2",

  startSection: (context: StoryStartContext): string => {
    return context.firstDriver === "paul"
      ? "Ch1-2-1.1"
      : "Ch1-2-2.1";
  },

  intro: {
    character: "Liz",
    location: "On The Road",
    time: "9:12 AM, July 31, 2021"
  },

  sections
};
