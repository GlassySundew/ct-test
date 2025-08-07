import { ICell, IPiece } from "db://assets/scripts/game/domain/Contract";

export class Cell implements ICell {

    public readonly x: number;
    public readonly y: number;
    public readonly piece: IPiece;

    constructor(x: number, y: number, piece: IPiece) {
        this.x = x;
        this.y = y;
        this.piece = piece;
    }
}