import type { UUID } from "./common.js";

/**
 * Identidad local del usuario almacenada en el navegador
 */
export interface UserProfile {
    id: UUID;
    name: string;
    color: string;
}
