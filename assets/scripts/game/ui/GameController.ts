import { _decorator, Component, input, Input, EventTouch, log } from 'cc';
import { Bootstrap } from 'db://assets/scripts/game/Bootstrap';
import { Game } from 'db://assets/scripts/game/domain/Game';
import { BlastBoardView } from 'db://assets/scripts/game/ui/blast/BlastBoardView';
import { StatsView } from 'db://assets/scripts/game/ui/stats/StatsView';

const { ccclass, property, requireComponent } = _decorator;

@ccclass("GameController")
// @requireComponent(StatsView)
@requireComponent(BlastBoardView)
export class GameController extends Component {

	@property(BlastBoardView)
	private gridView: BlastBoardView;

	@property(Bootstrap)
	private bootstrap: Bootstrap;

	private game: Awaited<Game>;

	async start() {

		await this.bootstrap.ready;
		this.game = this.bootstrap.game;

		const grid = this.game.grid;
		await this.gridView.initGrid(grid.width, grid.height, grid.cells);

		input.on(Input.EventType.TOUCH_END, this.onTouchEnd, this);
	}

	onDestroy() {

		input.off(Input.EventType.TOUCH_END, this.onTouchEnd, this);
	}

	private onTouchEnd(e: EventTouch) {

		const p = e.getUILocation();
		const vec = this.gridView.worldToGridPosition(p.x, p.y);

		if (!this.gridView.isCoordinateValid(vec))
			return;

		this.game.tap(vec);
	}
}