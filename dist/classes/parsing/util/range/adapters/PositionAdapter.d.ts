export interface IAcornPosition {
    line: number;
    column: number;
}
export interface IPosition {
    line: number;
    column: number;
}
export declare class PositionAdapter {
    static offsetToPosition(content: string, position: number): IPosition | null;
    static acornPositionToPosition(position: IAcornPosition): IPosition;
}
