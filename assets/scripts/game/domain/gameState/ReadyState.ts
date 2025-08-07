import { ICell, IGameState } from "db://assets/scripts/game/domain/Contract";
import { GameContext } from "db://assets/scripts/game/domain/GameContext";
import { TilesFallingState } from "db://assets/scripts/game/domain/gameState/TilesFallingState";
import { FloodFillGroupFinder } from "db://assets/scripts/game/domain/service/FloodFillGroupFinder";

export class ReadyState implements IGameState {

	constructor(
		private ctx: GameContext,
		private clusters = new FloodFillGroupFinder()
	) { }

	enter() { }

	handleTap(cell: ICell) {

		const cluster = this.clusters.find(this.ctx.grid, cell);

		if (cluster.length < 2) return;

		cluster.forEach(c => c.piece = null);
		// this.ctx.onScored(cluster.length * 10);

		this.ctx.effects.clear(cluster).then(() =>
			this.ctx.setState(new TilesFallingState(this.ctx))
		);
	}
}