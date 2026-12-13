import { trelloRequest } from './trelloClient.js';

// GET #3, #4 y #5 (los usaremos en el Bloque 2 al abrir un tablero)
export function getBoardLists(boardId) {
    return trelloRequest(`/boards/${boardId}/lists`);
}

export function getBoardCards(boardId) {
    return trelloRequest(`/boards/${boardId}/cards`);
}

export function getBoardLabels(boardId) {
    return trelloRequest(`/boards/${boardId}/labels`);
}

// POST #1: Crear tablero
export function createBoard({ name, desc = '' }) {
    return trelloRequest('/boards/', {
        method: 'POST',
        body: { name, desc },
    });
}

// PUT #2: Editar tablero
export function updateBoard(boardId, { name, desc }) {
    return trelloRequest(`/boards/${boardId}`, {
        method: 'PUT',
        body: { name, desc },
    });
}

// DELETE #7: Eliminar tablero
export function deleteBoard(boardId) {
    return trelloRequest(`/boards/${boardId}`, {
        method: 'DELETE',
    });
}