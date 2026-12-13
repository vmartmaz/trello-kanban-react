import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { Plus, Tag } from 'lucide-react';
import { getBoardLists, getBoardCards, getBoardLabels } from '../services/boards.service';
import { createList, updateList } from '../services/lists.service';
import { createCard, updateCard, deleteCard } from '../services/cards.service';
import { createLabel, deleteLabel } from '../services/labels.service';
import { listSchema } from '../utils/schemas';
import ListColumn from './ListColumn';
import CardModal from './CardModal';
import LabelManager from './LabelManager';

function BoardView({ board }) {
    const [lists, setLists] = useState([]);
    const [cards, setCards] = useState([]);
    const [labels, setLabels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newListName, setNewListName] = useState('');
    const [selectedCard, setSelectedCard] = useState(null);
    const [showLabels, setShowLabels] = useState(false);

    useEffect(() => {
        async function cargarTablero() {
        setLoading(true);
        try {
            const [listasData, tarjetasData, etiquetasData] = await Promise.all([
            getBoardLists(board.id),
            getBoardCards(board.id),
            getBoardLabels(board.id),
            ]);
            setLists(listasData.filter((l) => !l.closed));
            setCards(tarjetasData);
            setLabels(etiquetasData);
        } catch (err) {
            Swal.fire('Error al cargar el tablero', err.message, 'error');
        } finally {
            setLoading(false);
        }
        }
        cargarTablero();
    }, [board.id]);

    async function handleCreateList(e) {
        e.preventDefault();
        const validation = listSchema.safeParse({ name: newListName });
        if (!validation.success) {
        Swal.fire('Revisa los datos', validation.error.issues[0].message, 'warning');
        return;
        }

        try {
        const nuevaLista = await createList({ name: validation.data.name, idBoard: board.id });
        setLists((prev) => [...prev, nuevaLista]);
        setNewListName('');
        } catch (err) {
        Swal.fire('Error', err.message, 'error');
        }
    }

    async function handleRenameList(listId, name) {
        try {
        const actualizada = await updateList(listId, { name });
        setLists((prev) => prev.map((l) => (l.id === listId ? actualizada : l)));
        return true;
        } catch (err) {
        Swal.fire('Error', err.message, 'error');
        return false;
        }
    }

    async function handleArchiveList(listId) {
        try {
        await updateList(listId, { closed: true });
        setLists((prev) => prev.filter((l) => l.id !== listId));
        setCards((prev) => prev.filter((c) => c.idList !== listId));
        } catch (err) {
        Swal.fire('Error', err.message, 'error');
        }
    }

    async function handleCreateCard({ name, idList }) {
        try {
        const nuevaTarjeta = await createCard({ name, idList });
        setCards((prev) => [...prev, nuevaTarjeta]);
        return true;
        } catch (err) {
        Swal.fire('Error', err.message, 'error');
        return false;
        }
    }

    async function handleMoveCard(cardId, newListId) {
        try {
        const actualizada = await updateCard(cardId, { idList: newListId });
        setCards((prev) => prev.map((c) => (c.id === cardId ? actualizada : c)));
        } catch (err) {
        Swal.fire('Error al mover tarjeta', err.message, 'error');
        }
    }

    async function handleDeleteCard(cardId) {
        try {
        await deleteCard(cardId);
        setCards((prev) => prev.filter((c) => c.id !== cardId));
        } catch (err) {
        Swal.fire('Error al eliminar tarjeta', err.message, 'error');
        }
    }

    async function handleUpdateCard(cardId, data) {
        try {
        const actualizada = await updateCard(cardId, data);
        setCards((prev) => prev.map((c) => (c.id === cardId ? actualizada : c)));
        setSelectedCard(actualizada);
        Swal.fire('Actualizada', 'Cambios guardados en Trello', 'success');
        } catch (err) {
        Swal.fire('Error al actualizar tarjeta', err.message, 'error');
        }
    }

    async function handleCreateLabel(data) {
        try {
        const nuevaEtiqueta = await createLabel(data);
        setLabels((prev) => [...prev, nuevaEtiqueta]);
        return true;
        } catch (err) {
        Swal.fire('Error al crear etiqueta', err.message, 'error');
        return false;
        }
    }

    async function handleDeleteLabel(labelId) {
        try {
        await deleteLabel(labelId);
        setLabels((prev) => prev.filter((l) => l.id !== labelId));
        } catch (err) {
        Swal.fire('Error al eliminar etiqueta', err.message, 'error');
        }
    }

    if (loading) return <p className="app-status">Cargando columnas y tarjetas...</p>;

    return (
        <section className="board-view">
        <div className="board-view__toolbar">
            <div className="board-view__info">
            <h2 className="board-view__title">{board.name}</h2>
            <small className="board-view__stats">
                {lists.length} columnas · {cards.length} tarjetas · {labels.length} etiquetas
            </small>
            </div>

            <div className="board-view__actions">
            <button
                type="button"
                className="btn btn--secondary"
                onClick={() => setShowLabels(true)}
            >
                <Tag size={16} /> Etiquetas ({labels.length})
            </button>

            <form onSubmit={handleCreateList} className="board-view__form">
            <input
                className="input"
                type="text"
                placeholder="Nueva columna..."
                value={newListName}
                onChange={(e) => setNewListName(e.target.value)}
            />
            <button className="btn btn--primary" type="submit"><Plus size={16} /> Añadir columna</button>
            </form>
            </div>
        </div>

        <div className="kanban-board">
            {lists.map((list) => (
            <ListColumn
                key={list.id}
                list={list}
                cards={cards.filter((c) => c.idList === list.id)}
                allLists={lists}
                onRenameList={handleRenameList}
                onArchiveList={handleArchiveList}
                onCreateCard={handleCreateCard}
                onMoveCard={handleMoveCard}
                onDeleteCard={handleDeleteCard}
                onSelectCard={setSelectedCard}
            />
            ))}
        </div>

        {selectedCard && (
            <CardModal
            card={selectedCard}
            onClose={() => setSelectedCard(null)}
            onUpdateCard={handleUpdateCard}
            />
        )}

        {showLabels && (
            <LabelManager
            labels={labels}
            boardId={board.id}
            onCreateLabel={handleCreateLabel}
            onDeleteLabel={handleDeleteLabel}
            onClose={() => setShowLabels(false)}
            />
        )}
        </section>
    );
}

export default BoardView;