import { ICell, ITile } from "db://assets/scripts/game/domain/Contract";

export class Cell implements ICell {

	public readonly x: number;
	public readonly y: number;
	public readonly tile: ITile;

	constructor(x: number, y: number, tile: ITile) {
		this.x = x;
		this.y = y;
		this.tile = tile;
	}
}