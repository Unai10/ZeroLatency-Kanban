/**
 * Roles soportados en un tablero Kanban colaborativo
 */
export type BoardRole = 'owner' | 'member';

/**
 * Códigos de tipo de mensaje binario
 */
export const WS_MESSAGE_TYPE = {
    SYNC: 0
} as const;

/**
 * Códigos de cierre WebSocket específicos de dominio para autorización y ciclo de vida
 */
export const WS_CLOSE_CODE = {
    BAD_REQUEST: 4400,
    UNAUTHORIZED: 4401,
    FORBIDDEN: 4403,
    RATE_LIMITED: 4429
} as const;
