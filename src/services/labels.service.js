import { trelloRequest } from './trelloClient.js';

    // Con body #8 (POST): Crear una etiqueta en el tablero
    export function createLabel({ name, color, idBoard }) {
    return trelloRequest('/labels', {
        method: 'POST',
        body: { name, color, idBoard },
    });
    }

    // Sin body #10 (DELETE): Eliminar una etiqueta del tablero
    export function deleteLabel(labelId) {
    return trelloRequest(`/labels/${labelId}`, {
        method: 'DELETE',
    });
}