import { _decorator, Component, input, Input, EventTouch, log } from 'cc';
import { Bootstrap } from 'db://assets/scripts/game/Bootstrap';
import { Game } from 'db://assets/scripts/game/domain/Game';
import { BlastBoardView } from 'db://assets/scripts/game/ui/blast/BlastBoardView';

const { ccclass, property, requireComponent } = _decorator;

@ccclass("BlastBoardController")
@requireComponent(BlastBoardView)
export class BlastBoardController extends Component {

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

        // call domain
        // this.game.trySwap(prev.x, prev.y, x, y);
    }
}