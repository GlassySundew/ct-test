import { ICell, IGameState } from "db://assets/scripts/game/domain/Contract";
import { GameContext } from "db://assets/scripts/game/domain/GameContext";

export class VictoryState implements IGameState {

	constructor(private ctx: GameContext) { }

	async enter() {
		await this.ctx.view.showVictory?.();
	}

	handleTap(cell: ICell): Promise<void> | void { }
}
