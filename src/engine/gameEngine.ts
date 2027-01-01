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
                lovebirds: initialState.lovebirds ?? 0,
                firstDriver: initialState.firstDriver ?? null,
                paulStayedWithLiz: initialState.paulStayedWithLiz ?? true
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

    startPart(partId: string): boolean {
        const part = getStoryPart(partId);

        if (!part) return false;

        const startSection =
            typeof part.startSection === "function"
                ? part.startSection({
                    roomArrangement: this.state.roomArrangement,
                    firstDriver: this.state.firstDriver,
                    paulStayedWithLiz: this.state.paulStayedWithLiz
                })
                : part.startSection;

        if (!part.sections[startSection]) return false;

        this.state.currentPart = part.title;
        this.state.currentSection = startSection;
        this.state.activeIntro = part.introId;

        if (partId === "chapter1-part1") {
            this.state.relationships = {
                ...this.state.relationships,

                paul: {
                    alice: 12,
                    mark: 16,
                    cecelia: 6,
                    eric: 12,
                    liz: 20,
                    martin: null,
                    isabella: null
                },

                alice: {
                    paul: 10,
                    mark: 10,
                    cecelia: 9,
                    eric: 18,
                    liz: 16,
                    martin: null,
                    isabella: null
                },

                mark: {
                    paul: 16,
                    alice: 11,
                    cecelia: 19,
                    eric: 14,
                    liz: 11,
                    martin: null,
                    isabella: null
                },

                cecelia: {
                    paul: 2,
                    alice: 10,
                    mark: 22,
                    eric: 11,
                    liz: 6,
                    martin: null,
                    isabella: null
                },

                eric: {
                    paul: 13,
                    alice: 20,
                    mark: 12,
                    cecelia: 10,
                    liz: 11,
                    martin: null,
                    isabella: null
                },

                liz: {
                    paul: 20,
                    alice: 17,
                    mark: 11,
                    cecelia: 10,
                    eric: 10,
                    martin: null,
                    isabella: null
                }
            };
        }

        this.state.pendingRelationshipUpdates = [];
        this.state.pendingDiscoveryNotification = null;
        this.state.pendingPathNotifications = [];

        return true;
    }

    choose(choiceIndex: number): boolean {
        const section = this.getCurrentSection();

        if (!section) return false;

        const choice = section.choices[choiceIndex];

        if (!choice) return false;

        if (choice.nextScreen) {
            this.state.pendingDiscoveryNotification = null;
            this.state.pendingPathNotifications = [];
            this.state.pendingRelationshipUpdates = [];

            return true;
        }

        // Resolve conditional destination.
        let destination = choice.nextSection;

        for (const condition of choice.conditionalNextSections ?? []) {
            let matches = false;

            if (condition.relationship) {
                const { from, to, operator, value } = condition.relationship;
                const relationship = this.state.relationships[from]?.[to];

                if (relationship !== null && relationship !== undefined) {
                    switch (operator) {
                        case "<":
                            matches = relationship < value;
                            break;
                        case ">":
                            matches = relationship > value;
                            break;
                        case "<=":
                            matches = relationship <= value;
                            break;
                        case ">=":
                            matches = relationship >= value;
                            break;
                        case "===":
                            matches = relationship === value;
                            break;
                    }
                }
            } else if (condition.pathId && condition.description) {
                const path = this.state.paths.find(
                    path => path.id === condition.pathId
                );

                matches = path?.updates.some(
                    update => update.description === condition.description
                ) ?? false;
            }

            if (matches) {
                destination = condition.nextSection;
                break;
            }
        }

        // Check whether the destination is another story part.
        const nextPart = getStoryPart(destination);

        if (nextPart) {
            const startSection =
                typeof nextPart.startSection === "function"
                    ? nextPart.startSection({
                        roomArrangement: this.state.roomArrangement,
                        firstDriver: this.state.firstDriver,
                        paulStayedWithLiz: this.state.paulStayedWithLiz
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
            console.log("Attempting destination:", destination);
            console.log("Registered section:", getStorySection(destination));
            const nextSection = getStorySection(destination);

            if (!nextSection) {
                console.warn(
                    `Section ${destination} has not been implemented yet.`
                );
                return false;
            }

            this.state.currentSection = destination;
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
            
            case "set-first-driver":
                this.state.firstDriver = effect.driver;

                break;

            case "update-lovebirds":
                this.state.lovebirds += effect.amount;

                break;
            
            case "update-path":
                activatePath(
                    this.state,
                    effect.id,
                    effect.title,
                    effect.description,
                    effect.chapter
                );

                this.state.pendingPathNotifications = [
                    `Path Updated - ${effect.title}`
                ];

                break;

            case "change-health":
                this.state.characterHealth[effect.character] =
                    (this.state.characterHealth[effect.character] ?? 0) + effect.amount;

                break;
            }
        }
    }
}
