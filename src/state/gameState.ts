
export interface GameState {
  currentSection: string;
  currentPart: string;

  activeIntro: string | null;

  relationships: Record<string, Record<string, number | null>>;

  characterHealth: Record<string, number>;

  pendingRelationshipUpdates: RelationshipUpdate[];

  pendingDiscoveryNotification: DiscoveryNotification | null;

  pendingPathNotifications: string[];

  clues: Discovery[];

  books: Discovery[];

  paths: Path[];

  roomArrangement: "one-room" | "two-rooms" | null;
  lovebirds: number;
  firstDriver: "paul" | "alice" | null;
  paulStayedWithLiz: boolean;
}

export interface RelationshipUpdate {
  from: string;
  to: string;
  amount: number;
}

export interface Discovery {
  id: string;
  discoveredBy: string;
  chapter: string;
  location: string;
}

export interface DiscoveryNotification {
  type: "book" | "clue";
  title: string;
  description: string;
}

export interface Path {
  id: string;
  title: string;
  updates: PathUpdate[];
}

export interface PathUpdate {
  description: string;
  chapter: string;
  timestamp?: string;
}

export function createInitialGameState(): GameState {
  return {
    currentSection: "opening",
    currentPart: "Prologue - Part 1",
    activeIntro: "prologue-part1",

    relationships: {
      martin: {
        isabella: 21
      },

      isabella: {
        martin: 20
      }
    },

    characterHealth: {
        paul: 10,
        mark: 10,
        alice: 8,
        liz: 8,
        eric: 8,
        cecelia: 9,
        martin: 10,
        isabella: 10
    },

    pendingRelationshipUpdates: [],
    pendingDiscoveryNotification: null,
    pendingPathNotifications: [],
    clues: [],
    books: [],
    paths: [],

    roomArrangement: null,
    lovebirds: 0,
    firstDriver: null,
    paulStayedWithLiz: true
  };
}

export function changeRelationship(
  state: GameState,
  from: string,
  to: string,
  amount: number
): void {
  state.relationships[from] ??= {};

  const current = state.relationships[from][to];

  state.relationships[from][to] =
    (current ?? 0) + amount;
}

export function discoverBook(
  state: GameState,
  id: string,
  discoveredBy: string,
  chapter: string,
  location: string
): boolean {
  const alreadyDiscovered = state.books.some(
    book => book.id === id
  );

  if (alreadyDiscovered) return false;

  state.books.push({
    id,
    discoveredBy,
    chapter,
    location
  });

  return true;
}

export function discoverClue(
  state: GameState,
  id: string,
  discoveredBy: string,
  chapter: string,
  location: string
): boolean {
  const alreadyDiscovered = state.clues.some(
    clue => clue.id === id
  );

  if (alreadyDiscovered) return false;

  state.clues.push({
    id,
    discoveredBy,
    chapter,
    location
  });

  return true;
}

export function activatePath(
  state: GameState,
  id: string,
  title: string,
  description: string,
  chapter: string
): void {
  let path = state.paths.find(path => path.id === id);

  if (!path) {
    path = {
      id,
      title,
      updates: []
    };

    state.paths.push(path);
  }

  path.updates.push({
    description,
    chapter,
    timestamp: new Date().toISOString()
  });
}
