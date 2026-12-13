import { trelloRequest } from './trelloClient.js';

// POST #3: Crear columna dentro de un tablero
    export function createList({ name, idBoard }) {
    return trelloRequest('/lists', {
        method: 'POST',
        body: { name, idBoard },
    });
    }

    // PUT #4: Renombrar o archivar (closed: true) una columna
    export function updateList(listId, data) {
    return trelloRequest(`/lists/${listId}`, {
        method: 'PUT',
        body: data,
    });
}