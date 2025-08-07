
export enum BlastGroupKeyId {

    YELLOW = "yellow",
    RED = "red",
    GREEN = "green",
    PINK = "pink",
    BLUE = "blue",

}

export interface BlastGroupConfig {

    id: BlastGroupKeyId;
}

export interface IElementAnimations {

    createDuration: number;
    moveDuration: number;
}
