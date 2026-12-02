import type { UUID } from "./common.js";

/**
 * Etiqueta visual coloreada asociada a una tarjeta
 */
export interface Label{
    id: UUID;
    name: string;
    color: string;
}

export interface Card {
    id: UUID;
    boardId: UUID;
    columnId: UUID;
    title: string;
    description: string;
    orderKey: string;
    labels: Label[];
    createdAt: number;
    updatedAt?: number;
    deleted?: boolean;
    deletedAt?: number;
}