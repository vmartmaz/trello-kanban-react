import { useState } from 'react';
import Swal from 'sweetalert2';
import { Plus, Pencil, Archive, Trash2, Check, X } from 'lucide-react';
import { listSchema, cardSchema } from '../utils/schemas';

function ListColumn({
    list,
    cards,
    allLists,
    onRenameList,
    onArchiveList,
    onCreateCard,
    onMoveCard,
    onDeleteCard,
    onSelectCard,
    }) {
    const [isEditingName, setIsEditingName] = useState(false);
    const [listName, setListName] = useState(list.name);

    const [newCardName, setNewCardName] = useState('');

    async function handleSaveListName() {
        const validation = listSchema.safeParse({ name: listName });
        if (!validation.success) {
        Swal.fire('Revisa el nombre', validation.error.issues[0].message, 'warning');
        return;
        }

        const ok = await onRenameList(list.id, validation.data.name);
        if (ok) setIsEditingName(false);
    }

    async function confirmArchiveList() {
        const result = await Swal.fire({
        title: `¿Archivar columna "${list.name}"?`,
        text: 'Se ocultará de tu tablero en Trello.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sí, archivar',
        cancelButtonText: 'Cancelar',
        });

        if (result.isConfirmed) {
        await onArchiveList(list.id);
        }
    }

    async function handleAddCard(e) {
        e.preventDefault();
        const validation = cardSchema.safeParse({ name: newCardName });
        if (!validation.success) {
        Swal.fire('Revisa la tarjeta', validation.error.issues[0].message, 'warning');
        return;
        }

        const ok = await onCreateCard({ name: validation.data.name, idList: list.id });
        if (ok) setNewCardName('');
    }

    async function confirmDeleteCard(card) {
        const result = await Swal.fire({
        title: `¿Eliminar "${card.name}"?`,
        text: 'Esta acción borra la tarjeta permanentemente.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        confirmButtonText: 'Eliminar',
        cancelButtonText: 'Cancelar',
        });

        if (result.isConfirmed) {
        await onDeleteCard(card.id);
        }
    }

    return (
        <div className="list-column">
        {/* Cabecera de columna */}
        <div className="list-column__header">
            {isEditingName ? (
            <>
                <input
                className="input input--compact"
                value={listName}
                onChange={(e) => setListName(e.target.value)}
                />
                <button className="btn btn--icon btn--primary" onClick={handleSaveListName} title="Guardar"><Check size={15} /></button>
                <button className="btn btn--icon" onClick={() => setIsEditingName(false)} title="Cancelar"><X size={15} /></button>
            </>
            ) : (
            <>
                <h3 className="list-column__title">{list.name} ({cards.length})</h3>
                <div className="list-column__header-actions">
                <button className="btn btn--icon" onClick={() => setIsEditingName(true)} title="Renombrar columna"><Pencil size={14} /></button>
                <button className="btn btn--icon btn--danger" onClick={confirmArchiveList} title="Archivar columna"><Archive size={14} /></button>
                </div>
            </>
            )}
        </div>

        {/* Lista de tarjetas */}
        <div className="list-column__cards">
            {cards.map((card) => (
            <div key={card.id} className="kanban-card">
                <p className="kanban-card__title">{card.name}</p>
                {card.desc && <p className="kanban-card__desc">{card.desc}</p>}

                <div className="kanban-card__footer">
                <select
                    className="kanban-card__select"
                    value={card.idList}
                    onChange={(e) => onMoveCard(card.id, e.target.value)}
                >
                    {allLists.map((otraLista) => (
                    <option key={otraLista.id} value={otraLista.id}>
                        Mover a: {otraLista.name}
                    </option>
                    ))}
                </select>

                <button className="btn btn--icon btn--danger" onClick={() => confirmDeleteCard(card)} title="Eliminar tarjeta">
                    <Trash2 size={14} />
                </button>
                <button className="btn btn--icon" onClick={() => onSelectCard(card)} title="Editar tarjeta y checklists">
                    <Pencil size={14} />
                </button>
                </div>
            </div>
            ))}
        </div>

        {/* Formulario para añadir tarjeta */}
        <form onSubmit={handleAddCard} className="list-column__form">
            <input
            className="input input--compact"
            type="text"
            placeholder="Nueva tarjeta..."
            value={newCardName}
            onChange={(e) => setNewCardName(e.target.value)}
            />
            <button className="btn btn--icon btn--primary" type="submit" title="Añadir tarjeta"><Plus size={16} /></button>
        </form>
        </div>
    );
}

export default ListColumn;