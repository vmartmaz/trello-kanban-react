import { trelloRequest } from './trelloClient.js';

// POST #5: Crear tarjeta en una columna
    export function createCard({ name, desc = '', idList }) {
    return trelloRequest('/cards', {
        method: 'POST',
        body: { name, desc, idList },
    });
    }

    // PUT #6: Editar tarjeta o moverla a otra columna cambiando idList
    export function updateCard(cardId, data) {
    return trelloRequest(`/cards/${cardId}`, {
        method: 'PUT',
        body: data,
    });
    }

    // DELETE #8: Eliminar tarjeta definitivamente
    export function deleteCard(cardId) {
    return trelloRequest(`/cards/${cardId}`, {
        method: 'DELETE',
    });
}