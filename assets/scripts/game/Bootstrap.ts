import { _decorator, Component, Vec2 } from 'cc';
import { IEffectsPort } from 'db://assets/scripts/game/domain/Contract';
import { Game } from 'db://assets/scripts/game/domain/Game';
import { BlastBoardView } from 'db://assets/scripts/game/ui/blast/BlastBoardView';
import { CdbAdapter } from 'db://assets/scripts/shared/castledb/CdbAdapter';
import { CdbData } from 'db://assets/scripts/shared/castledb/CdbData';

const { ccclass, property } = _decorator;

@ccclass("Bootstrap")
export class Bootstrap extends Component {

    @property(BlastBoardView)
    public boardView: IEffectsPort;

    public game: Game;
    public ready: Promise<Game>;

    private cdbData: CdbData;

    protected onLoad(): void {

        this.ready = this.init();
    }

    private async init(): Promise<Game> {

        this.cdbData = await new CdbAdapter().init();
        this.game = new Game(
            this.cdbData.gameLevels.getById("one"),
            this.boardView
        );

        return this.game;
    }
}