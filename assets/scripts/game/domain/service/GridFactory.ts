import { ICell, IGrid, IGridFactory, IRng } from "db://assets/scripts/game/domain/Contract";
import { Grid } from "db://assets/scripts/game/domain/Grid";
import { Cell } from "db://assets/scripts/game/domain/blast/Cell";
import { TileFactory } from "db://assets/scripts/game/domain/service/TileFactory";
import { ILevelConfig } from "db://assets/scripts/shared/castledb/storage/sheets/Levels";

export class GridFactory implements IGridFactory {

	private readonly tileFactory: TileFactory;

	constructor(tileFactory: TileFactory) {

		this.tileFactory = tileFactory;
	}

	public create(config: ILevelConfig, random: IRng): IGrid {

		const height = config.blast.gridSize.y;
		const width = config.blast.gridSize.x;
		const cells: ICell[] = [];

		for (let y = 0; y < height; y++) {

			for (let x = 0; x < width; x++) {

				const tileConfig = random.next();
				const tile = this.tileFactory.create(tileConfig);
				cells[y * width + x] = new Cell(x, y, tile);
			}
		}

		return new Grid(width, height, cells);
	}
}