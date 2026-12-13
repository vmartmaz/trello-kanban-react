import { trelloRequest } from "./trelloClient.js";

// GET #1: Datos del usuario
export function getMe() {
    return trelloRequest ('/members/me');
}

// GET #2  Tableros del ususario listados
export function getMyBoards() {
    return trelloRequest('/members/me/boards');
}