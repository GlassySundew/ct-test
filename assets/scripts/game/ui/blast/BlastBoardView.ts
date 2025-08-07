import { _decorator, Component, instantiate, log, Node, Prefab, UITransform, Vec2, Vec3 } from 'cc';
import { ICell, IPiece } from 'db://assets/scripts/game/domain/Contract';
import { BlastGroupKeyId } from 'db://assets/scripts/shared/castledb/storage/sheets/Blast';

const { ccclass, property, requireComponent } = _decorator;

type CellNode = { node: Node; pieceNode?: Node | null; piece?: IPiece | null };

@ccclass("BlastBoardView")
export class BlastBoardView extends Component {

    @property({ visible: true })
    public readonly cellSize: Vec2 = new Vec2(200, 200);

    @property({ visible: true })
    public readonly cellSpacing: Vec2 = new Vec2(10, 10);

    @property(Node)
    public boardRoot: Node;

    @property(Prefab)
    private redPiece: Prefab;

    @property(Prefab)
    private pinkPiece: Prefab;

    @property(Prefab)
    private bluePiece: Prefab;

    @property(Prefab)
    private greenPiece: Prefab;

    @property(Prefab)
    private yellowPiece: Prefab;

    private width = 0;
    private height = 0;
    private cells: CellNode[] = [];

    public async initGrid(width: number, height: number, cells: ReadonlyArray<ICell>) {

        this.width = width; this.height = height;
        this.boardRoot.removeAllChildren();
        this.cells = new Array(width * height);

        for (let y = 0; y < height; y++) {

            for (let x = 0; x < width; x++) {

                const holder = new Node(`c_${x}_${y}`);
                holder.setPosition(this.cellToWorld(x, y));
                this.boardRoot.addChild(holder);
                this.cells[y * width + x] = { node: holder, pieceNode: null, piece: null };
            }
        }

        for (const cell of cells)
            this.setPiece(cell.x, cell.y, cell.piece);

        await Promise.resolve();
    }

    public worldToGridPosition(x: number, y: number): Vec2 {

        const local = this.boardRoot
            .getComponent(UITransform)
            .convertToNodeSpaceAR(new Vec3(x, y, 0));

        return this.localToGridPosition(new Vec2(local.x, local.y));
    }

    private setPiece(x: number, y: number, p: IPiece | null) {

        const slot = this.cells[y * this.width + x];

        if (!p)
            return;

        const prefab = this.prefabForType(p.type.id);
        const node = instantiate(prefab);

        slot.node.addChild(node);
        slot.pieceNode = node;
        slot.piece = p;
    }

    private prefabForType(id: BlastGroupKeyId): Prefab {

        switch (id) {
            case BlastGroupKeyId.BLUE: return this.bluePiece;
            case BlastGroupKeyId.GREEN: return this.greenPiece;
            case BlastGroupKeyId.PINK: return this.pinkPiece;
            case BlastGroupKeyId.RED: return this.redPiece;
            case BlastGroupKeyId.YELLOW: return this.yellowPiece;
            default: return this.yellowPiece;
        }
    }

    private localToGridPosition(localPosition: Vec2): Vec2 {

        const cellSizeX = this.cellSize.x + this.cellSpacing.x;
        const cellSizeY = this.cellSize.y + this.cellSpacing.y;

        const localOffsetX = 0.5 * cellSizeX * this.width;
        const localOffsetY = 0.5 * cellSizeY * this.height;

        const originPositionX = localPosition.x + localOffsetX;
        const originPositionY = localPosition.y + localOffsetY;

        const gridPositionX = Math.floor(originPositionX / cellSizeX);
        const gridPositionY = Math.floor(originPositionY / cellSizeY);

        const gridPosition = new Vec2(gridPositionX, gridPositionY);

        log(`${localPosition.x} ${localPosition.y} ${gridPosition.x}, ${gridPosition.y}`);

        return gridPosition;
    }

    private cellToWorld(x: number, y: number) {

        const cellSizeX = this.cellSize.x + this.cellSpacing.x;
        const cellSizeY = this.cellSize.y + this.cellSpacing.y;

        const originPositionX = cellSizeX * (0.5 + x);
        const originPositionY = cellSizeY * (0.5 + y);

        const localOffsetX = 0.5 * cellSizeX * this.width;
        const localOffsetY = 0.5 * cellSizeY * this.height;

        return new Vec3(originPositionX - localOffsetX, originPositionY - localOffsetY);
    }
}