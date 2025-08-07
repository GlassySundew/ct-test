import { BlastGroupConfig } from "db://assets/scripts/shared/castledb/storage/sheets/Blast";
import { ILevelConfig } from "db://assets/scripts/shared/castledb/storage/sheets/Levels";

export interface IPiece {

    readonly id: string;
    readonly type: BlastGroupConfig;
}


export interface ICell {

    readonly x: number;
    readonly y: number;
    piece: IPiece | null;
}


export interface IGrid {

    readonly width: number;
    readonly height: number;
    readonly cells: ICell[];

    getCell(x: number, y: number): ICell;
}

export interface IRng {

    next(): BlastGroupConfig;
}


export interface IIdFactory {

    newId(): string;
}

export interface IGridFactory {

    create(config: ILevelConfig, rng: IRng): IGrid;
}

export interface IMatchFinder {

    findAllMatches(grid: IGrid, minMatch: number): ICell[][];
}


export interface IGravityResolver {

    applyGravity(grid: IGrid): void;
}

export interface IRefillService {

    refill(grid: IGrid, allowedTypes: BlastGroupConfig[], rng: IRng, idf: IIdFactory): void;
}

export interface ISwapValidator {

    isLegalSwap(grid: IGrid, a: ICell, b: ICell, minMatch: number): boolean;
}

export interface IScoreService {

    score(matches: ICell[][]): number;
}