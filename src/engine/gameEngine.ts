import {
    prologueSections,
    type StorySection
} from "../story/prologue/sections";

import {
    createInitialGameState,
    changeRelationship,
    discoverBook,
    discoverClue,
    activatePath,
    type GameState
} from "../state/gameState";

export class GameEngine {
    private state: GameState;

    constructor(initialState?: GameState) {
        const defaults = createInitialGameState();

        this.state = initialState
            ? {
                ...defaults,
                ...JSON.parse(JSON.stringify(initialState)),
                pendingRelationshipUpdates:
                    initialState.pendingRelationshipUpdates ?? [],
                pendingDiscoveryNotification:
                    initialState.pendingDiscoveryNotification ?? null,
                pendingPathNotifications:
                    initialState.pendingPathNotifications ?? [],
                clues: initialState.clues ?? [],
                books: initialState.books ?? [],
                paths: initialState.paths ?? []
            }
            : defaults;
    }

    getCurrentSection(): StorySection | undefined {
        return prologueSections[this.state.currentSection];
    }

    getState(): GameState {
        return this.state;
    }

    choose(choiceIndex: number): boolean {
        const section = this.getCurrentSection();

        if (!section) return false;

        const choice = section.choices[choiceIndex];

        if (!choice) return false;

        const nextSection = prologueSections[choice.nextSection];

        if (!nextSection) {
            console.warn(
                `Section ${choice.nextSection} has not been implemented yet.`
            );
            return false;
        }

        this.state.currentSection = choice.nextSection;

        this.state.pendingDiscoveryNotification = null;
        this.state.pendingPathNotifications = [];

        this.checkDiscoveries(this.state.currentSection)

        this.state.pendingRelationshipUpdates = [];

        for (const change of nextSection.relationshipChanges ?? []) {
        changeRelationship(
            this.state,
            change.from,
            change.to,
            change.amount
        );

        this.state.pendingRelationshipUpdates.push(change);
        }

        return true;
    }

    explore(number: number): void {
        const section = this.getCurrentSection();

        if (!section) return;

        if (!section.exploration) {
            throw new Error("Current section does not support exploration.");
        }

        if (!Number.isInteger(number) || number < 1 || number > 10) {
            throw new Error("Exploration number must be between 1 and 10.");
        }

        const exploration = section.exploration;

        if (
            !Number.isInteger(exploration.successPercent) ||
            exploration.successPercent < 1 ||
            exploration.successPercent > 10
        ) {
            throw new Error("Success percentage must be between 1 and 10.");
        }

        const roll = Math.floor(Math.random() * 10) + 1;

        const successful = roll <= exploration.successPercent;

        this.state.currentSection = successful
            ? exploration.successSection
            : exploration.failureSection;
        
        this.state.pendingDiscoveryNotification = null;
        this.state.pendingPathNotifications = [];

        this.checkDiscoveries(this.state.currentSection)

        this.state.pendingRelationshipUpdates = [];
    }

    private checkDiscoveries(section: string): void {
        switch (section) {
            case "Pr.9.2":
                const discovered = discoverBook(
                    this.state,
                    "red-1",
                    "martin",
                    "Prologue",
                    "Shadow Road"
                );

                if (discovered) {
                    this.state.pendingDiscoveryNotification = {
                        type: "book",
                        title: "Red Book 1",
                        description: "You've discovered a Book of Fate. Its vision has been added to your collection."
                    };
                }

                break;
            
            case "Pr.13":
                activatePath(
                    this.state,
                    "wrench",
                    "WRENCH",
                    "Martin chose to keep the wrench.",
                    "Prologue"
                );

                this.state.pendingPathNotifications = [
                    "Path Chosen: WRENCH",
                    "This Will Have Consequences"
                ];
                break;

            case "Pr.14":
                activatePath(
                    this.state,
                    "wrench",
                    "WRENCH",
                    "Martin chose to leave the wrench in the car.",
                    "Prologue"
                );

                this.state.pendingPathNotifications = [
                    "Path Chosen: WRENCH",
                    "This Will Have Consequences"
                ];
                break;
        }
    }
}
