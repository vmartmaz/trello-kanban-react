import { useState } from 'react';
import Swal from 'sweetalert2';
import { Tag, Plus, Trash2, X } from 'lucide-react';
import { labelSchema } from '../utils/schemas';

const TRELLO_COLORS = ['green', 'yellow', 'orange', 'red', 'purple', 'blue', 'sky', 'lime', 'pink', 'black'];

function LabelManager({ labels, boardId, onCreateLabel, onDeleteLabel, onClose }) {
    const [name, setName] = useState('');
    const [color, setColor] = useState('blue');

    async function handleSubmit(e) {
        e.preventDefault();
        const validation = labelSchema.safeParse({ name, color });

        if (!validation.success) {
        Swal.fire('Revisa la etiqueta', validation.error.issues[0].message, 'warning');
        return;
        }

        const ok = await onCreateLabel({ ...validation.data, idBoard: boardId });
        if (ok) setName('');
    }

    async function confirmDelete(label) {
        const result = await Swal.fire({
        title: `¿Eliminar etiqueta "${label.name || label.color}"?`,
        text: 'Se borrará definitivamente de este tablero en Trello.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        confirmButtonText: 'Eliminar',
        cancelButtonText: 'Cancelar',
        });

        if (result.isConfirmed) {
        await onDeleteLabel(label.id);
        }
    }

    return (
        <div className="modal-backdrop" onClick={onClose}>
        <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal__header">
            <h3><Tag size={18} /> Etiquetas del tablero ({labels.length})</h3>
            <button className="btn" onClick={onClose} title="Cerrar"><X size={16} /></button>
            </div>

            <form onSubmit={handleSubmit} className="modal__form-row">
            <input
                className="input"
                type="text"
                placeholder="Nombre de la etiqueta..."
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <select className="input" value={color} onChange={(e) => setColor(e.target.value)}>
                {TRELLO_COLORS.map((c) => (
                <option key={c} value={c}>{c}</option>
                ))}
            </select>
            <button type="submit" className="btn btn--primary">
                <Plus size={16} /> Crear
            </button>
            </form>

            <ul className="label-list">
            {labels.map((label) => (
                <li key={label.id} className="label-list__item">
                <span className={`label-badge label-badge--${label.color || 'black'}`}>
                    {label.name || `(Sin nombre - ${label.color})`}
                </span>
                <button className="btn" onClick={() => confirmDelete(label)} title="Eliminar etiqueta">
                    <Trash2 size={14} />
                </button>
                </li>
            ))}
            </ul>
        </div>
        </div>
    );
}

export default LabelManager;