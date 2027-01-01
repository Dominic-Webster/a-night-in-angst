import { getStoryPart, getStoryPartForSection } from "./story/storyRegistry";
import "./style.css";
import { GameEngine } from "./engine/gameEngine";
import type { GameState } from "./state/gameState";
import { createInitialGameState } from "./state/gameState";

const SAVE_KEY = "a-night-in-angst-save";

type Screen = 
  | "menu"
  | "prelude"
  | "chapter1-opening"
  | "intro"
  | "story"
  | "prologue-complete"
  | "chapter1-complete";
type SaveScreen = Exclude<Screen, "menu">;

interface SaveData {
  state: GameState;
  screen: SaveScreen;
}

let game = new GameEngine();
let currentScreen: Screen = "menu";

type StatsTab = "relationships" | "clues" | "books" | "paths" | "characters";

let activeStatsTab: StatsTab = "relationships";
let selectedCharacter = "martin";

const characters = [
  { id: "paul", name: "Paul" },
  { id: "mark", name: "Mark" },
  { id: "alice", name: "Alice" },
  { id: "liz", name: "Liz" },
  { id: "eric", name: "Eric" },
  { id: "cecelia", name: "Cecelia" },
  { id: "martin", name: "Martin" },
  { id: "isabella", name: "Izzy" }
];

const app = document.querySelector<HTMLDivElement>("#app")!;

const bookVisions: Record<string, {
  title: string;
  meaning: string;
  vision: string;
}> = {
  "red-1": {
    title: "Red Book 1",
    meaning: "Warning",
    vision: "Izzy struggles with a hooded figure holding her. The figure holds a rag to Izzy's face. Izzy tries to fight, but slowly falls limp."
  },
  "red-2": {
    title: "Red Book 2",
    meaning: "Warning",
    vision: "The van is driving along an old back road, when suddenly, it swerves, falling on its side and crashing into a tree."
  },
  "black-1": {
    title: "Black Book 1",
    meaning: "Death",
    vision: "Paul is on a roof, trying to keep his balance. A gust of wind catches his clothes, and he slips. Paul flies off the roof and lands with a sickening thud."
  },
  "yellow-1": {
    title: "Yellow Book 1",
    meaning: "Uncertainty",
    vision: "Eric is inside an old wrecked car. Something roars outside. Eric looks down, and picks up a wrench."
  }
};

// -------------------------
// SAVE SYSTEM
// -------------------------

function saveGame(): void {
  if (currentScreen === "menu") return;

  const saveData: SaveData = {
    state: game.getState(),
    screen: currentScreen
  };

  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
  } catch {
    alert("Unable to save your game. Check your browser storage settings.");
  }
}

function loadGame(): SaveData | null {
  try {
    const saved = localStorage.getItem(SAVE_KEY);

    if (!saved) return null;

    const data = JSON.parse(saved) as SaveData;

    if (
      !data.state ||
      typeof data.state.currentSection !== "string" ||
      !data.state.relationships ||
      ![
        "prelude",
        "intro",
        "story",
        "prologue-complete",
        "chapter1-opening",
        "chapter1-complete"
      ].includes(data.screen)
    ) {
      return null;
    }

    const part = getStoryPartForSection(
      data.state.currentSection
    );

    if (!part) return null;

    // Restore the correct part from the current section.
    data.state.currentPart = part.title;

    // Restore default health values for older saves.
    data.state.characterHealth = {
      ...createInitialGameState().characterHealth,
      ...data.state.characterHealth
    };

    // Support saves created before activeIntro was added.
    if (data.screen === "intro" || data.screen === "prelude" || data.screen === "chapter1-opening") {
      const introId = data.state.activeIntro ?? part.introId;

      if (!getStoryPart(introId)) return null;

      data.state.activeIntro = introId;
    } else {
      data.state.activeIntro = null;
    }

    return data;
  } catch {
    return null;
  }
}

function hasSave(): boolean {
  return loadGame() !== null;
}

// -------------------------
// MAIN MENU
// -------------------------

function renderMenu(): void {
  const continueAvailable = hasSave();

  app.innerHTML = `
    <main class="menu-container">
      <div class="menu-content">

        <header class="menu-header">
          <p class="menu-eyebrow">THE BOOKS OF FATE</p>
          <h1>A Night In Angst</h1>
          <div class="title-divider"></div>
          <p class="menu-subtitle">A branching survival horror story</p>
        </header>

        <div class="menu-buttons">
          <button class="menu-button primary" id="new-game">
            New Game
          </button>

          <button
            class="menu-button"
            id="continue"
            ${continueAvailable ? "" : "disabled"}
          >
            Continue
          </button>
        </div>

        <footer class="menu-footer">
          <p>Written by Interactive Woozle</p>
        </footer>

      </div>
    </main>
  `;

  document.querySelector("#new-game")!.addEventListener("click", () => {
    if (
      hasSave() &&
      !confirm("Starting a new game will overwrite your current progress. Continue?")
    ) {
      return;
    }

    game = new GameEngine();
    currentScreen = "prelude";

    saveGame();
    render();
  });

  document.querySelector("#continue")!.addEventListener("click", () => {
    const saved = loadGame();

    if (!saved) return;

    game = new GameEngine(saved.state);
    currentScreen = saved.screen;

    render();
  });
}

// -------------------------
// CHARACTER INTRODUCTION
// -------------------------

function renderPrelude(): void {
  app.innerHTML = `
    <main class="game-container">
      <section class="intro-panel">

        <p class="chapter-label">THE BOOKS OF FATE</p>

        <h1 class="character-name">A Night In Angst</h1>

        <div class="title-divider"></div>

        <div class="intro-description">
          <p>
            It has been dark for several hours. An old red car
            is driving down Shadow Rd. In the front sit two
            teenagers, on their way to Scarlet Woods Campgrounds
            to spend a week with their friends.
          </p>

          <p>
            Martin is driving, while his girlfriend, Isabella,
            looks at the map on her phone. Both are starting
            to realize they are somewhat lost.
          </p>
        </div>

        <button class="proceed-button" id="proceed">
          Continue
        </button>

      </section>
    </main>
  `;

  document.querySelector("#proceed")!.addEventListener("click", () => {
    currentScreen = "intro";
    saveGame();
    render();
  });
}

function renderOpeningNarration(): void {
  const part = getStoryPart(game.getState().activeIntro ?? "");

  if (!part?.openingNarration) {
    app.innerHTML = "<h1>Opening narration not found.</h1>";
    return;
  }

  const paragraphs = part.openingNarration
    .split("\n\n")
    .map(paragraph => `<p>${escapeHtml(paragraph)}</p>`)
    .join("");

  app.innerHTML = `
    <main class="game-container">
      <section class="intro-panel">

        <p class="chapter-label">${part.title}</p>

        <div class="intro-description">
          ${paragraphs}
        </div>

        <button class="proceed-button" id="proceed">
          Continue
        </button>

      </section>
    </main>
  `;

  document.querySelector("#proceed")!.addEventListener("click", () => {
    currentScreen = "intro";
    saveGame();
    render();
  });
}

function renderIntro(): void {
  const introId = game.getState().activeIntro;

  if (!introId) {
    app.innerHTML = "<h1>Introduction not found.</h1>";
    return;
  }

  const part = getStoryPart(introId);

  if (!part) {
    app.innerHTML = "<h1>Introduction not found.</h1>";
    return;
  }

  const intro = part.intro;

  app.innerHTML = `
    <main class="game-container">
      <section class="intro-panel">

        <p class="chapter-label">${part.title}</p>

        <h1 class="character-name">${intro.character}</h1>

        <div class="title-divider"></div>

        <div class="intro-details">
          <p>${intro.location}</p>
          <p>${intro.time}</p>
        </div>

        <button class="proceed-button" id="proceed">
          Continue
        </button>

      </section>
    </main>
  `;

  document.querySelector("#proceed")!.addEventListener("click", () => {
    game.getState().activeIntro = null;
    currentScreen = "story";

    saveGame();
    render();
  });
}

// -------------------------
// STORY
// -------------------------

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, character => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return entities[character];
  });
}

function renderStory(): void {
  const section = game.getCurrentSection();

  if (!section) {
    app.innerHTML = "<h1>Section not found.</h1>";
    return;
  }

  const wrenchPathStarted = game.getState().paths.some(
      path => path.id === "wrench"
  );

  const pistolPathStarted = game.getState().paths.some(
      path => path.id === "pistol"
  );

  const choiceTutorial =
    ((section?.id === "Ch1-1.2H.1" || section?.id === "Ch1-1.2H.2") && !wrenchPathStarted) ||
    ((section?.id === "Ch1-1.7" || section?.id === "Ch1-1.8") && !wrenchPathStarted && !pistolPathStarted)
        ? "Some choices are more impactful than others. When such a choice is made, future events will be heavily influenced by the path chosen."
        : null;

  const relationshipUpdates = game.getState().pendingRelationshipUpdates;

  const discoveryNotification = game.getState().pendingDiscoveryNotification;

  const pathNotifications = game.getState().pendingPathNotifications;

  const paragraphs = section.text
    .split("\n\n")
    .map(paragraph => `<p>${escapeHtml(paragraph)}</p>`)
    .join("");

  app.innerHTML = `
    <main class="game-container">

      <header class="story-header">
        <div>
          <h1>A Night In Angst</h1>
          <p class="subtitle">The Books of Fate</p>
        </div>

        <div class="header-buttons">
          <button class="menu-return-button" id="open-stats">
            Stats
          </button>

          <button class="menu-return-button" id="return-menu">
            Menu
          </button>
        </div>
      </header>

      <section class="story-panel">

        <div class="chapter-label">${section.chapter} - ${section.character}</div>

        ${relationshipUpdates.map(update => {
          const from = update.from === "isabella"
            ? "Izzy"
            : update.from.charAt(0).toUpperCase() + update.from.slice(1);

          const to = update.to === "isabella"
            ? "Izzy"
            : update.to.charAt(0).toUpperCase() + update.to.slice(1);

          const improved = update.amount > 0;

          return `
            <div class="relationship-notification ${improved ? "improved" : "worsened"}">
              <div class="relationship-heading">
                <span>Relationship Update</span>
                <span class="relationship-indicator">
                  ${improved ? "Improved" : "Worsened"}
                </span>
              </div>

              <div class="relationship-characters">
                ${from} → ${to}
              </div>

              <p>
                ${from}'s relationship with ${to}
                has ${improved ? "improved" : "worsened"}.
              </p>
            </div>
          `;
        }).join("")}

        ${discoveryNotification ? `
          <div class="book-notification">
            <div class="book-notification-heading">
              <span>
                ${discoveryNotification.type === "book"
                  ? "Book of Fate Discovered"
                  : "Clue Discovered"}
              </span>

              <span class="book-notification-type">
                ${discoveryNotification.type === "book" ? "Discovery" : "Clue"}
              </span>
            </div>

            <div class="book-notification-title">
              ${escapeHtml(discoveryNotification.title)}
            </div>

            <p>
              ${escapeHtml(discoveryNotification.description)}
            </p>
          </div>
        ` : ""}

        ${pathNotifications.map(notification => {
            const heading = notification.startsWith("Path Chosen:")
                ? "Path Chosen"
                : notification.startsWith("Path Updated")
                    ? "Path Updated"
                    : "Important Decision";

            return `
                <div class="path-notification">
                    <div class="path-notification-heading">
                        ${heading}
                    </div>

                    <div class="path-notification-title">
                        ${escapeHtml(notification)}
                    </div>
                </div>
            `;
        }).join("")}

        <div class="story-text">
          ${paragraphs}
        </div>

        ${section.vision ? `
          <div class="vision-box">
            <div class="vision-heading">A Vision of Fate</div>
            <div class="vision-content">
              ${escapeHtml(section.vision)}
            </div>
          </div>
        ` : ""}

        ${section.tutorial || choiceTutorial ? `
          <div class="tutorial-box">
            <div class="tutorial-icon">i</div>
            <p>${escapeHtml(section.tutorial || choiceTutorial!)}</p>
          </div>
        ` : ""}

        ${section.action ? `
          <div class="exploration-controls">
            <h3>
              ${section.action.type === "explore" ? "EXPLORE" : section.action.type === "react" ? "REACT" : "ACTION"}
            </h3>
            
            <p>
              ${section.action.type === "explore"
                ? "Pick a number from 1-0."
                : section.action.type === "react"
                  ? "React! Pick a number from 1-10."
                  : "Action! Pick a number from 1-10."}
            </p>

            <div class="exploration-input">
              <input
                type="number"
                id="exploration-number"
                min="1"
                max="10"
                placeholder="1-10"
              />

              <button class="choice-button" id="explore-button">
                 ${section.action.type === "explore" ? "Explore" : section.action.type === "react" ? "React" : "Action"}
              </button>
            </div>
          </div>
        ` : `
          <div class="choices">
            ${section.choices
              .map((choice, index) => `
                <button class="choice-button" data-choice="${index}">
                  ${escapeHtml(choice.text)}
                </button>
              `)
              .join("")}
          </div>
        `}

      </section>

      <footer class="game-footer">
        <p>The Books of Fate: A Night In Angst</p>
        <p>Written by Interactive Woozle</p>
      </footer>

    </main>
  `;

  document.querySelector("#return-menu")!.addEventListener("click", () => {
    currentScreen = "menu";
    render();
  });

  document.querySelector("#open-stats")!.addEventListener("click", () => {
    const currentCharacter = game.getCurrentSection()?.character.toLowerCase();

    selectedCharacter = currentCharacter === "izzy"
        ? "isabella"
        : currentCharacter ?? "martin";
    
    activeStatsTab = "relationships";
    renderStatsOverlay();
  });

  app.querySelectorAll<HTMLButtonElement>("[data-choice]")
    .forEach(button => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.choice);
            const choice = game.getCurrentSection()?.choices[index];

            if (!choice) return;

            if (game.choose(index)) {
                if (choice.nextScreen) {
                    currentScreen = choice.nextScreen;
                } else if (game.getState().activeIntro) {
                    currentScreen = "intro";
                }

                saveGame();
                render();
            } else {
                alert("That section hasn't been added yet.");
            }
        });
    });
  
  const exploreButton =
    document.querySelector<HTMLButtonElement>("#explore-button");

  if (exploreButton) {
    exploreButton.addEventListener("click", () => {
      const input =
        document.querySelector<HTMLInputElement>("#exploration-number");

      if (!input) return;

      const number = Number(input.value);

      if (
        !Number.isInteger(number) ||
        number < 1 ||
        number > 10 ||
        input.value.trim() === ""
      ) {
        alert("Please enter a number between 1 and 10.");
        return;
      }

      game.performAction(number);
      saveGame();
      render();
    });
  }
}

// -------------------------
// STATS OVERLAY
// -------------------------

function renderStatsOverlay(): void {
  const existingOverlay = document.querySelector("#stats-overlay");
  existingOverlay?.remove();

  const overlay = document.createElement("div");
  overlay.id = "stats-overlay";
  overlay.className = "stats-overlay";

  overlay.innerHTML = `
    <div class="stats-panel">

      <header class="stats-header">
        <div>
          <p class="chapter-label">PLAYER RECORD</p>
          <h2>Statistics</h2>
        </div>

        <button class="stats-close" id="close-stats">
          X
        </button>
      </header>

      <nav class="stats-tabs">
        <button data-tab="relationships">Relationships</button>
        <button data-tab="characters">Characters</button>
        <button data-tab="clues">Clues</button>
        <button data-tab="books">Books of Fate</button>
        <button data-tab="paths">Paths</button>
      </nav>

      <div id="stats-content"></div>

    </div>
  `;

  app.appendChild(overlay);

  overlay.querySelector("#close-stats")!
    .addEventListener("click", closeStats);

  overlay.querySelectorAll<HTMLButtonElement>("[data-tab]")
    .forEach(button => {
      button.addEventListener("click", () => {
        activeStatsTab = button.dataset.tab as StatsTab;
        renderStatsContent();
      });
    });

  renderStatsContent();
}

function closeStats(): void {
  document.querySelector("#stats-overlay")?.remove();
}

function renderStatsContent(): void {
  const content = document.querySelector<HTMLDivElement>(
    "#stats-content"
  );

  if (!content) return;

  document.querySelectorAll<HTMLButtonElement>("[data-tab]")
    .forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.tab === activeStatsTab
      );
    });

  switch (activeStatsTab) {
    case "relationships":
      content.innerHTML = renderRelationships();

      content.querySelectorAll<HTMLButtonElement>("[data-character]")
        .forEach(button => {
          button.addEventListener("click", () => {
            selectedCharacter = button.dataset.character!;
            renderStatsContent();
          });
        });
      break;

    case "clues":
      content.innerHTML = renderClues();
      break;

    case "books":
      content.innerHTML = renderBooks();

      content.querySelectorAll<HTMLButtonElement>("[data-book-id]")
        .forEach(button => {
          button.addEventListener("click", () => {
            const bookId = button.dataset.bookId;

            if (bookId) {
              showBookVision(bookId);
            }
          });
        });
      break;

    case "paths":
      content.innerHTML = renderPaths();
      break;
    
    case "characters":
      content.innerHTML = renderCharacters();
      break;
  }
}


function renderRelationships(): string {
  const relationships =
    game.getState().relationships[selectedCharacter] ?? {};

  const characterButtons = characters.map(character => `
    <button
      class="character-tab ${selectedCharacter === character.id ? "active" : ""}"
      data-character="${character.id}"
    >
      ${character.name}
    </button>
  `).join("");

  const relationshipRows = characters
    .filter(character => character.id !== selectedCharacter)
    .map(character => {
      const value = relationships[character.id];

      if (value === null || value === undefined) {
        return `
          <div class="relationship-entry unknown">
            <div class="relationship-entry-header">
              <span>${character.name}</span>
              <span class="relationship-status">Unknown</span>
            </div>

            <p>No established relationship.</p>
          </div>
        `;
      }

      // Visual range: -10 to 30.
      // Actual relationship value is never modified.
      const percentage = Math.max(
        0,
        Math.min(100, ((value + 10) / 40) * 100)
      );

      return `
        <div class="relationship-entry">
          <div class="relationship-entry-header">
            <span>${character.name}</span>
          </div>

          <div class="relationship-bar">
            <div
              class="relationship-fill"
              style="width: ${percentage}%"
            ></div>
          </div>
        </div>
      `;
    }).join("");

  return `
    <section class="stats-section">

      <h3>Character Relationships</h3>

      <div class="character-tabs">
        ${characterButtons}
      </div>

      <div class="relationship-list">
        ${relationshipRows}
      </div>

    </section>
  `;
}

function renderCharacters(): string {
    const characterDetails = [
        {
            name: "Paul",
            traits: ["Brave", "Strong", "Unobservant"],
            relationships: "Cecelia's brother, Mark's best friend, has a crush on Liz"
        },
        {
            name: "Mark",
            traits: ["Hardy", "Quick", "Leader"],
            relationships: "Paul's best friend"
        },
        {
            name: "Alice",
            traits: ["Calm", "Smart", "Independent"],
            relationships: "Liz's best friend"
        },
        {
            name: "Liz",
            traits: ["Quiet", "Helpful", "Dependent"],
            relationships: "Alice's best friend, has a crush on Paul"
        },
        {
            name: "Eric",
            traits: ["Goofy", "Loyal", "Cautious"],
            relationships: "Has a crush on Alice"
        },
        {
            name: "Cecelia",
            traits: ["Intelligent", "Argumentative", "Observant"],
            relationships: "Paul's sister"
        },
        {
            name: "Martin",
            traits: ["Kind", "Slow", "Unambitious"],
            relationships: "Izzy's boyfriend"
        },
        {
            name: "Isabella",
            traits: ["Driven", "Helpful", "Witty"],
            relationships: "Martin's girlfriend"
        }
    ];

    return `
        <section class="stats-section">
            <h3>Character Profiles</h3>

            <div class="character-profile-list">
                ${characterDetails.map(character => `
                    <article class="character-profile">
                        <h4>${character.name}</h4>

                        <div class="character-traits">
                            ${character.traits.map(trait => `
                                <span class="character-trait">
                                    ${trait}
                                </span>
                            `).join("")}
                        </div>

                        <p>${character.relationships}</p>
                    </article>
                `).join("")}
            </div>
        </section>
    `;
}

function renderClues(): string {
  const clues = game.getState().clues;

  // These are the currently defined clue slots.
  const totalSlots = 4;

  let slots = "";

  for (let i = 1; i <= totalSlots; i++) {
    const clue = clues.find(item => item.id === String(i));

    slots += `
      <div class="collection-slot ${clue ? "discovered" : "undiscovered"}">
        ${clue
          ? `
            <span class="slot-number">CLUE ${i}</span>
            <span class="slot-status">Discovered</span>
          `
          : `
            <span class="slot-number">CLUE ${i}</span>
            <span class="slot-status">Undiscovered</span>
          `
        }
      </div>
    `;
  }

  return `
    <section class="stats-section">
      <h3>Clue Journal</h3>
      <p class="stats-description">
        Discover clues throughout your journey.
      </p>

      <div class="collection-grid">
        ${slots}
      </div>
    </section>
  `;
}

function renderBooks(): string {
  const books = game.getState().books;

  const colors = [
    { id: "black", name: "Black", meaning: "Death" },
    { id: "white", name: "White", meaning: "Survival" },
    { id: "red", name: "Red", meaning: "Warning" },
    { id: "blue", name: "Blue", meaning: "Fortune" },
    { id: "yellow", name: "Yellow", meaning: "Uncertainty" }
  ];

  return `
    <section class="stats-section">
      <h3>Books of Fate</h3>
      <p class="stats-description">
        Discover the books and uncover their visions.
      </p>

      <div class="books-grid">
        ${colors.map(color => {
          const discovered = books.filter(
            book => book.id.toLowerCase().startsWith(color.id)
          );

          return `
            <div class="book-slot ${color.id} ${discovered.length ? "discovered" : ""}">
              <div class="book-cover">
                <span>${discovered.length || "?"}</span>
              </div>

              <strong>${color.name}</strong>
              <span>${color.meaning}</span>

              ${discovered.map(book => {
                const details = bookVisions[book.id];

                if (!details) return "";

                return `
                  <button
                    class="discovered-book-button"
                    data-book-id="${escapeHtml(book.id)}"
                  >
                    ${escapeHtml(details.title)}
                  </button>
                `;
              }).join("")}
            </div>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function showBookVision(bookId: string): void {
  const book = bookVisions[bookId];

  if (!book) return;

  const overlay = document.createElement("div");
  overlay.className = "vision-overlay";

  overlay.innerHTML = `
    <div class="vision-modal">
      <div class="vision-heading">
        ${escapeHtml(book.title)}
      </div>

      <div class="vision-meaning">
        ${escapeHtml(book.meaning)}
      </div>

      <div class="vision-box">
        <div class="vision-content">
          ${escapeHtml(book.vision)}
        </div>
      </div>

      <button class="choice-button" id="close-vision">
        Close
      </button>
    </div>
  `;

  document.body.appendChild(overlay);

  overlay.querySelector("#close-vision")!
    .addEventListener("click", () => {
      overlay.remove();
    });
}

function renderPaths(): string {
  const paths = game.getState().paths;

  if (paths.length === 0) {
    return `
      <section class="stats-section">
        <h3>Paths</h3>
        <div class="empty-state">
          <p>No paths have been discovered yet.</p>
        </div>
      </section>
    `;
  }

  return `
    <section class="stats-section">
      <h3>Paths</h3>

      <div class="path-list">
        ${paths.map(path => `
          <article class="path-entry">
            <h4>${path.title}</h4>

            <div class="path-updates">
              ${path.updates.map(update => `
                <div class="path-update">
                  <span class="path-chapter">${update.chapter}</span>
                  <p>${update.description}</p>
                </div>
              `).join("")}
            </div>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

// -------------------------
// COMPLETION SCREENS
// -------------------------

function renderPrologueComplete(): void {
    app.innerHTML = `
        <main class="game-container">
            <section class="story-panel">
                <div class="chapter-label">THE BOOKS OF FATE</div>

                <div class="story-text">
                    <h1>PROLOGUE COMPLETE</h1>
                </div>

                <div class="choices">
                    <button class="choice-button" id="start-chapter-1">
                        Start Chapter 1
                    </button>
                </div>
            </section>
        </main>
    `;

    document.querySelector("#start-chapter-1")!
      .addEventListener("click", () => {
          const started = game.startPart("chapter1-part1");

          if (started) {
              const part = getStoryPart("chapter1-part1");

              currentScreen = part?.openingNarration
                ? "chapter1-opening"
                : "intro";
              saveGame();
              render();
          }
      });
}

function renderChapter1Complete(): void {
    app.innerHTML = `
        <main class="game-container">
            <section class="story-panel">
                <div class="chapter-label">THE BOOKS OF FATE</div>

                <div class="story-text">
                    <h1>CHAPTER 1 COMPLETE</h1>
                </div>

                <div class="choices">
                    <button class="choice-button" id="start-chapter-2">
                        Start Chapter 2
                    </button>
                </div>
            </section>
        </main>
    `;

    document.querySelector("#start-chapter-2")!
      .addEventListener("click", () => {
          const started = game.startPart("chapter2-part1");

          if (started) {
              currentScreen = "story";
              saveGame();
              render();
          }
      });
}

// -------------------------
// SCREEN NAVIGATION
// -------------------------

function render(): void {
  switch (currentScreen) {
    case "menu":
      renderMenu();
      break;

    case "prelude":
      renderPrelude();
      break;

    case "intro":
      renderIntro();
      break;

    case "story":
      renderStory();
      break;
    
    case "chapter1-opening":
      renderOpeningNarration();
      break;
    
    case "prologue-complete":
      renderPrologueComplete();
      break;
    
    case "chapter1-complete":
      renderChapter1Complete();
      break;
  }
}

render();
