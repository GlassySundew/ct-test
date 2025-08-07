import { IIdFactory } from "db://assets/scripts/game/domain/Contract";

export class SimpleIdFactory implements IIdFactory {

    private n = 0;

    newId(): string { return `p_${this.n++}`; }
}