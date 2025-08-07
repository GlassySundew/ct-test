import { IEffectsPort, IGameState, IGravityResolver, IGrid, IIdFactory, IRefillService, IRng } from "db://assets/scripts/game/domain/Contract";
import { ILevelConfig } from "db://assets/scripts/shared/castledb/storage/sheets/Levels";


export class GameContext {

	constructor(
		public readonly cfg: ILevelConfig,
		public readonly grid: IGrid,
		public readonly effects: IEffectsPort,
		public readonly rng: IRng,
		public readonly gravity: IGravityResolver,
		public readonly refill: IRefillService,
		public readonly idFactory: IIdFactory,
		// onScored: (p: number) => void
		public readonly setState: (s: IGameState) => void
	) { }

}