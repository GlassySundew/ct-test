import { ITile } from "db://assets/scripts/game/domain/Contract";
import { BlastGroupConfig } from "db://assets/scripts/shared/castledb/storage/sheets/Blast";


export class Tile implements ITile {

	readonly id: string;
	readonly type: BlastGroupConfig;

	constructor(id: string, type: BlastGroupConfig) {

		this.id = id;
		this.type = type;
	}
}