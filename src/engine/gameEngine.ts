import {
  getStoryPart,
  getStorySection,
  getStoryPartForSection
} from "../story/storyRegistry";

import type { StorySection } from "../story/storyTypes";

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
                currentPart: initialState.currentPart ?? "Prologue - Part 1",
                activeIntro: initialState.activeIntro ?? null,
                pendingRelationshipUpdates:
                    initialState.pendingRelationshipUpdates ?? [],
                pendingDiscoveryNotification:
                    initialState.pendingDiscoveryNotification ?? null,
                pendingPathNotifications:
                    initialState.pendingPathNotifications ?? [],
                clues: initialState.clues ?? [],
                books: initialState.books ?? [],
                paths: initialState.paths ?? [],

                roomArrangement: initialState.roomArrangement ?? null,
            }
            : defaults;
        
        const currentPart = getStoryPartForSection(
            this.state.currentSection
        );

        if (currentPart) {
            this.state.currentPart = currentPart.title;
        }
    }

    getCurrentSection(): StorySection | undefined {
        return getStorySection(this.state.currentSection);
    }

    getState(): GameState {
        return this.state;
    }

    choose(choiceIndex: number): boolean {
        const section = this.getCurrentSection();

        if (!section) return false;

        const choice = section.choices[choiceIndex];

        if (!choice) return false;

        // Check whether the destination is another story part.
        const nextPart = getStoryPart(choice.nextSection);

        if (nextPart) {
            const startSection =
                typeof nextPart.startSection === "function"
                    ? nextPart.startSection({
                        roomArrangement: this.state.roomArrangement
                      })
                    : nextPart.startSection;

            if (!nextPart.sections[startSection]) {
                console.warn(
                    `Starting section ${startSection} was not found in ${nextPart.title}.`
                );
                return false;
            }

            this.state.currentPart = nextPart.title;
            this.state.currentSection = startSection;
            this.state.activeIntro = nextPart.introId;
        } else {
            const nextSection = getStorySection(choice.nextSection);

            if (!nextSection) {
                console.warn(
                    `Section ${choice.nextSection} has not been implemented yet.`
                );
                return false;
            }

            this.state.currentSection = choice.nextSection;
            this.state.activeIntro = null;
        }

        this.state.pendingDiscoveryNotification = null;
        this.state.pendingPathNotifications = [];

        this.applySectionEffects(this.state.currentSection);

        this.state.pendingRelationshipUpdates = [];

        const nextSectionData = this.getCurrentSection();

        for (const change of nextSectionData?.relationshipChanges ?? []) {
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

    performAction(number: number): void {
        const section = this.getCurrentSection();

        if (!section) return;

        if (!section.action) {
            throw new Error("Current section does not support actions.");
        }

        if (!Number.isInteger(number) || number < 1 || number > 10) {
            throw new Error("Exploration number must be between 1 and 10.");
        }

        const action = section.action;

        if (
            !Number.isInteger(action.successPercent) ||
            action.successPercent < 1 ||
            action.successPercent > 10
        ) {
            throw new Error("Success percentage must be between 1 and 10.");
        }

        const roll = Math.floor(Math.random() * 10) + 1;
        const successful = roll <= action.successPercent;

        const nextSectionId = successful
            ? action.successSection
            : action.failureSection;

        const nextSection = getStorySection(nextSectionId);

        if (!nextSection) {
            console.warn(`Section ${nextSectionId} has not been implemented yet.`);
            return;
        }

        this.state.currentSection = nextSectionId;
        this.state.activeIntro = null;

        this.state.pendingDiscoveryNotification = null;
        this.state.pendingPathNotifications = [];
        this.state.pendingRelationshipUpdates = [];

        this.applySectionEffects(nextSectionId);

        for (const change of nextSection.relationshipChanges ?? []) {
            changeRelationship(
                this.state,
                change.from,
                change.to,
                change.amount
            );

            this.state.pendingRelationshipUpdates.push(change);
        }
    }

    private applySectionEffects(sectionId: string): void {
        const section = getStorySection(sectionId);

        if (!section?.effects) return;

        for (const effect of section.effects) {
            switch (effect.type) {
            case "discover-book": {
                const discovered = discoverBook(
                    this.state,
                    effect.id,
                    effect.discoveredBy,
                    effect.chapter,
                    effect.location
                );

                if (discovered) {
                    this.state.pendingDiscoveryNotification = {
                        type: "book",
                        title: effect.title,
                        description: effect.description
                    };
                }

                break;
            }

            case "discover-clue": {
                const discovered = discoverClue(
                    this.state,
                    effect.id,
                    effect.discoveredBy,
                    effect.chapter,
                    effect.location
                );

                if (discovered) {
                    this.state.pendingDiscoveryNotification = {
                        type: "clue",
                        title: effect.title,
                        description: effect.description
                    };
                }

                break;
            }

            case "activate-path":
                activatePath(
                    this.state,
                    effect.id,
                    effect.title,
                    effect.description,
                    effect.chapter
                );

                this.state.pendingPathNotifications = [
                    `Path Chosen: ${effect.title}`,
                    "This Will Have Consequences"
                ];

                break;

            case "set-room-arrangement":
                this.state.roomArrangement = effect.arrangement;

                this.state.pendingPathNotifications = [
                    "This Will Have Consequences"
                ];

                break;
            }
        }
    }
}
