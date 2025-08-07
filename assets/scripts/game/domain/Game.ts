import { Vec2 } from "cc";
import { IEffectsPort, IGameState, IGravityResolver, IGrid, IGridFactory, IRefillService, IRng } from "db://assets/scripts/game/domain/Contract";
import { GameContext } from "db://assets/scripts/game/domain/GameContext";
import { ReadyState } from "db://assets/scripts/game/domain/gameState/ReadyState";
import { GravityResolver } from "db://assets/scripts/game/domain/service/GravityResolver";
import { GridFactory } from "db://assets/scripts/game/domain/service/GridFactory";
import { SimpleIdFactory } from "db://assets/scripts/game/domain/service/IdService";
import { PieceFactory } from "db://assets/scripts/game/domain/service/PieceFactory";
import { RandomService } from "db://assets/scripts/game/domain/service/RandomService";
import { RefillService } from "db://assets/scripts/game/domain/service/RefillService";
import { ILevelConfig } from "db://assets/scripts/shared/castledb/storage/sheets/Levels";

export class Game {

	public readonly grid: IGrid;

	private ctx: GameContext;
	private state: IGameState;
	private randomService: IRng;
	private gridFactory: IGridFactory;
	private gravity: IGravityResolver;
	private refill: IRefillService;

	constructor(levelConfig: ILevelConfig, effects: IEffectsPort) {

		const idFactory = new SimpleIdFactory();
		const pieceFactory = new PieceFactory(idFactory);
		this.gridFactory = new GridFactory(pieceFactory);
		this.gravity = new GravityResolver();
		this.randomService = new RandomService(levelConfig);
		this.grid = this.gridFactory.create(levelConfig, this.randomService);
		this.refill = new RefillService();

		this.ctx = new GameContext(
			levelConfig,
			this.grid,
			effects,
			this.randomService,
			this.gravity,
			this.refill,
			idFactory,
			// onScored,
			this.setState.bind(this)
		);

		this.setState(new ReadyState(this.ctx));
	}

	public tap(tilePos: Vec2) {

		const cell = this.ctx.grid.getCell(tilePos.x, tilePos.y);
		this.state.handleTap?.(cell);
	}

	private async setState(next: IGameState) {

		this.state = next;

		if (this.state.enter)
			await this.state.enter();
	}
}