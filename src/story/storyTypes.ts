export interface StoryChoice {
  text: string;
  nextSection: string;
}

export interface ActionConfig {
  type: "explore" | "react";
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

  action?: ActionConfig;
  effects?: StoryEffect[];

  relationshipChanges?: {
    from: string;
    to: string;
    amount: number;
  }[];
}

export interface CharacterIntro {
  character: string;
  location: string;
  time: string;
}

export interface StoryStartContext {
  roomArrangement: "one-room" | "two-rooms" | null;
}

export interface StoryPart {
  id: string;
  title: string;
  introId: string;
  startSection: string | ((context: StoryStartContext) => string);
  intro: CharacterIntro;
  sections: Record<string, StorySection>;
}

export type StoryEffect =
  | {
      type: "discover-book";
      id: string;
      discoveredBy: string;
      chapter: string;
      location: string;
      title: string;
      description: string;
    }
  | {
      type: "discover-clue";
      id: string;
      discoveredBy: string;
      chapter: string;
      location: string;
      title: string;
      description: string;
    }
  | {
      type: "activate-path";
      id: string;
      title: string;
      description: string;
      chapter: string;
    }
  | {
      type: "set-room-arrangement";
      arrangement: "one-room" | "two-rooms";
    };
