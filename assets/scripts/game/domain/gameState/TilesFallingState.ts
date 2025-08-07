import { ICell, IGameState } from "db://assets/scripts/game/domain/Contract";
import { GameContext } from "db://assets/scripts/game/domain/GameContext";
import { ReadyState } from "db://assets/scripts/game/domain/gameState/ReadyState";

export class TilesFallingState implements IGameState {

	constructor(
		private ctx: GameContext
	) { }

	async enter(): Promise<void> {

		const moves = this.ctx.gravity.applyGravity(this.ctx.grid);
		const spawnMoves = this.ctx.refill.refill(this.ctx.grid, this.ctx.rng, this.ctx.idFactory);

		await this.ctx.effects.dropGravity(moves.concat(spawnMoves));

		this.ctx.setState(new ReadyState(this.ctx));
	}

	handleTap(cell: ICell): Promise<void> | void { }
}