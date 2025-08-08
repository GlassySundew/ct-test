import { Tile } from "db://assets/scripts/game/domain/blast/Tile";
import { IIdFactory, ITile } from "db://assets/scripts/game/domain/Contract";
import { BlastGroupConfig } from "db://assets/scripts/shared/castledb/storage/sheets/Blast";


export class TileFactory {

	private readonly idFactory: IIdFactory;

	constructor(idFactory: IIdFactory) {

		this.idFactory = idFactory;
	}

	public create(config: BlastGroupConfig): ITile {

		return new Tile(this.idFactory.newId(), config);
	}
}