import { DropMove } from "db://assets/scripts/game/domain/service/GravityResolver";
import { SpawnMove } from "db://assets/scripts/game/domain/service/RefillService";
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

	applyGravity(grid: IGrid): DropMove[];
}

export interface IRefillService {

	refill(grid: IGrid, rng: IRng, idf: IIdFactory): SpawnMove[];
}

export interface ISwapValidator {

	isLegalSwap(grid: IGrid, a: ICell, b: ICell, minMatch: number): boolean;
}

export interface IScoreService {

	score(matches: ICell[][]): number;
}

export interface IGroupFindService {

	find(grid: IGrid, start: ICell): ICell[];
}

export interface IGameState {

	enter(): Promise<void> | void;
	handleTap(cell: ICell): Promise<void> | void;
}

export interface IViewPort {

	initGrid(width: number, height: number, cells: ReadonlyArray<ICell>): Promise<void>;
	clear(cells: ReadonlyArray<ICell>): Promise<void>;
	dropGravity(moves: ReadonlyArray<DropMove>): Promise<void>;
	refill(moves: ReadonlyArray<SpawnMove>, cells: ReadonlyArray<ICell>): Promise<void>;

	updateTurns(value: number): Promise<void>;
	updateScore(value: number, target: number): Promise<void>;
	showDefeat(): Promise<void>;
	showVictory(): Promise<void>;
}