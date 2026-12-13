import { trelloRequest } from './trelloClient.js';

    // Sin body #6 (GET): Obtener los checklists de una tarjeta
    export function getCardChecklists(cardId) {
    return trelloRequest(`/cards/${cardId}/checklists`);
    }

    // Con body #7 (POST): Crear un checklist dentro de una tarjeta
    export function createChecklist({ idCard, name }) {
    return trelloRequest('/checklists', {
        method: 'POST',
        body: { idCard, name },
    });
    }

    // Sin body #9 (DELETE): Eliminar un checklist
    export function deleteChecklist(checklistId) {
    return trelloRequest(`/checklists/${checklistId}`, {
        method: 'DELETE',
    });
}