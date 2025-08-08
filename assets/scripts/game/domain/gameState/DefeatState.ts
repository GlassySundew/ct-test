import { ICell, IGameState } from "db://assets/scripts/game/domain/Contract";
import { GameContext } from "db://assets/scripts/game/domain/GameContext";

export class DefeatState implements IGameState {

	constructor(private ctx: GameContext) { }

	async enter() {
		await this.ctx.view.showDefeat?.();
	}

	handleTap(cell: ICell): Promise<void> | void { }
}
