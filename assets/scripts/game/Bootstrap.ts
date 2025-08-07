import { _decorator, Component, Vec2 } from 'cc';
import { Game } from 'db://assets/scripts/game/domain/Game';
import { CdbAdapter } from 'db://assets/scripts/shared/castledb/CdbAdapter';
import { CdbData } from 'db://assets/scripts/shared/castledb/CdbData';

const { ccclass, property } = _decorator;

@ccclass("Bootstrap")
export class Bootstrap extends Component {

    public game: Game;
    public ready: Promise<Game>;

    private cdbData: CdbData;

    protected onLoad(): void {

        this.ready = this.init();
    }

    private async init(): Promise<Game> {

        this.cdbData = await new CdbAdapter().init();
        this.game = new Game(this.cdbData.gameLevels.getById("one"));

        return this.game;
    }
}