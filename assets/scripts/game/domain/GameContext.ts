import { IViewPort, IGameState, IGravityResolver, IGrid, IIdFactory, IRefillService, IRng } from "db://assets/scripts/game/domain/Contract";
import { GameProgress } from "db://assets/scripts/game/domain/service/GameProgress";
import { ILevelConfig } from "db://assets/scripts/shared/castledb/storage/sheets/Levels";


export class GameContext {

	constructor(
		public readonly cfg: ILevelConfig,
		public readonly grid: IGrid,
		public readonly view: IViewPort,
		public readonly rng: IRng,
		public readonly gravity: IGravityResolver,
		public readonly refill: IRefillService,
		public readonly idFactory: IIdFactory,
		public readonly progress: GameProgress,
		public readonly setState: (s: IGameState) => void
	) { }

}