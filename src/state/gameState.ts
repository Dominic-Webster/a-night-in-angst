
export interface GameState {
  currentSection: string;

  relationships: Record<string, Record<string, number | null>>;

  pendingRelationshipUpdates: RelationshipUpdate[];

  pendingDiscoveryNotification: DiscoveryNotification | null;

  clues: Discovery[];

  books: Discovery[];

  paths: Path[];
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

    relationships: {
      martin: {
        isabella: 21
      },

      isabella: {
        martin: 20
      }
    },

    pendingRelationshipUpdates: [],
    pendingDiscoveryNotification: null,
    clues: [],
    books: [],
    paths: []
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
