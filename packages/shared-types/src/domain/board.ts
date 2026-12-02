import type {UUID} from "./common.js";

/**
 * Columna de un tablero Kanban ordenada mediante clave fraccionaria
 */
export interface Column {
    id: UUID;
    boardId: UUID;
    title: string;
    orderKey: string;
    color?: string;
    createdAt: number;
    updatedAt?: number;
    deleted?: boolean;
    deletedAt?: number;
}
