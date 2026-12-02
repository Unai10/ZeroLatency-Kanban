/**
 * Expresión regular estricta para tokens criptográficos de al menos 128 bits
 */
export const TOKEN_REGEX = /^sec-[a-f0-9]{32,64}$/;

/**
 * Comprueba si una cadena tiene el formato válido de un token criptográfico seguro.
 */
export function isValidTokenFormat(token: unknown): token is string {
    return typeof token === "string" && TOKEN_REGEX.test(token);
}

export function generateSecureToken(prefix: string = "sec-"): string {
    if ( typeof globalThis !== "undefined" && globalThis.crypto && typeof globalThis.crypto.getRandomValues === "function"){
        const bytes = new Uint8Array(16);
        globalThis.crypto.getRandomValues(bytes);
        const hex = Array.from( bytes, b => b.toString(16).padStart(2, "0")).join("");
        return `${prefix}${hex}`;
    }

    throw new Error("No hay un generador criptográfico seguro (crypto.getRandomValues) disponible");
}

export function generateUuid(): string {
    if (typeof globalThis !== "undefined" && globalThis.crypto) {
        if (typeof globalThis.crypto.randomUUID === "function") {
            return globalThis.crypto.randomUUID();
        }
        if (typeof globalThis.crypto.getRandomValues === "function"){
            const bytes = new Uint8Array(16);
            globalThis.crypto.getRandomValues(bytes);
            bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x40;
            bytes[8] = ((bytes[8]?? 0) & 0x3f) | 0x80;
            const hex= Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
            return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
        }
    }

    throw new Error("NO hay un generador criptográfico seguro disponible para UUID");
}

export function generateSecureId(prefix: string = "tablero"): string {
    const token = generateSecureToken("").substring(0,10);
    return `${prefix}-${token}`;
}