import { IGrid, IGridFactory, IRng } from "db://assets/scripts/game/domain/Contract";
import { GridFactory } from "db://assets/scripts/game/domain/service/GridFactory";
import { SimpleIdFactory } from "db://assets/scripts/game/domain/service/IdService";
import { PieceFactory } from "db://assets/scripts/game/domain/service/PieceFactory";
import { RandomService } from "db://assets/scripts/game/domain/service/RandomService";
import { ILevelConfig } from "db://assets/scripts/shared/castledb/storage/sheets/Levels";


export class Game {

    public readonly grid: IGrid;

    private randomService: IRng;
    private gridFactory: IGridFactory;

    constructor(levelConfig: ILevelConfig) {

        this.randomService = new RandomService(levelConfig);

        const idFactory = new SimpleIdFactory();
        const pieceFactory = new PieceFactory(idFactory);
        this.gridFactory = new GridFactory(pieceFactory);

        this.grid = this.gridFactory.create(levelConfig, this.randomService);
    }
}