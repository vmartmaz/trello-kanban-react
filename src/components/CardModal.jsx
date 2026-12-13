import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { X, Save, Plus, Trash2, CheckSquare } from 'lucide-react';
import { getCardChecklists, createChecklist, deleteChecklist } from '../services/checklists.service';
import { cardSchema, checklistSchema } from '../utils/schemas';

function CardModal({ card, onClose, onUpdateCard }) {
    const [name, setName] = useState(card.name);
    const [desc, setDesc] = useState(card.desc || '');

    const [checklists, setChecklists] = useState([]);
    const [loadingChecklists, setLoadingChecklists] = useState(true);
    const [newChecklistName, setNewChecklistName] = useState('');

    useEffect(() => {
        async function cargarChecklists() {
        setLoadingChecklists(true);
        try {
            const data = await getCardChecklists(card.id);
            setChecklists(data);
        } catch (err) {
            Swal.fire('Error', err.message, 'error');
        } finally {
            setLoadingChecklists(false);
        }
        }
        cargarChecklists();
    }, [card.id]);

    async function handleSaveCard(e) {
        e.preventDefault();
        const validation = cardSchema.safeParse({ name, desc });

        if (!validation.success) {
        Swal.fire('Revisa la tarjeta', validation.error.issues[0].message, 'warning');
        return;
        }

        await onUpdateCard(card.id, validation.data);
    }

    async function handleAddChecklist(e) {
        e.preventDefault();
        const validation = checklistSchema.safeParse({ name: newChecklistName });

        if (!validation.success) {
        Swal.fire('Revisa el checklist', validation.error.issues[0].message, 'warning');
        return;
        }

        try {
        const nuevo = await createChecklist({ idCard: card.id, name: validation.data.name });
        setChecklists((prev) => [...prev, nuevo]);
        setNewChecklistName('');
        } catch (err) {
        Swal.fire('Error al crear checklist', err.message, 'error');
        }
    }

    async function confirmDeleteChecklist(checklist) {
        const result = await Swal.fire({
        title: `¿Eliminar checklist "${checklist.name}"?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        confirmButtonText: 'Eliminar',
        cancelButtonText: 'Cancelar',
        });

        if (!result.isConfirmed) return;

        try {
        await deleteChecklist(checklist.id);
        setChecklists((prev) => prev.filter((c) => c.id !== checklist.id));
        } catch (err) {
        Swal.fire('Error al eliminar checklist', err.message, 'error');
        }
    }

    return (
        <div className="modal-backdrop" onClick={onClose}>
        <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal__header">
            <h3>Detalle de tarjeta</h3>
            <button className="btn" onClick={onClose} title="Cerrar"><X size={16} /></button>
            </div>

            <form onSubmit={handleSaveCard} className="modal__section">
            <label>Título</label>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} />

            <label>Descripción</label>
            <textarea
                className="input"
                rows={4}
                placeholder="Añade una descripción..."
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
            />

            <button type="submit" className="btn btn--primary">
                <Save size={16} /> Guardar cambios
            </button>
            </form>

            <hr className="modal__divider" />

            <div className="modal__section">
            <h4><CheckSquare size={16} /> Checklists ({checklists.length})</h4>

            <form onSubmit={handleAddChecklist} className="modal__form-row">
                <input
                className="input"
                type="text"
                placeholder="Nuevo checklist (ej. Pasos)..."
                value={newChecklistName}
                onChange={(e) => setNewChecklistName(e.target.value)}
                />
                <button type="submit" className="btn btn--primary">
                <Plus size={16} /> Añadir
                </button>
            </form>

            {loadingChecklists ? (
                <p>Cargando checklists...</p>
            ) : checklists.length === 0 ? (
                <p className="modal__empty">Esta tarjeta todavía no tiene checklists.</p>
            ) : (
                <ul className="checklist-list">
                {checklists.map((cl) => (
                    <li key={cl.id} className="checklist-list__item">
                    <span>{cl.name} ({cl.checkItems?.length || 0} ítems)</span>
                    <button className="btn" onClick={() => confirmDeleteChecklist(cl)} title="Eliminar checklist">
                        <Trash2 size={14} />
                    </button>
                    </li>
                ))}
                </ul>
            )}
            </div>
        </div>
        </div>
    );
}

export default CardModal;