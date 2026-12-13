import { useState } from 'react';
import Swal from 'sweetalert2';
import { Plus, Pencil, Trash2, FolderKanban, Check, X } from 'lucide-react';
import { boardSchema } from '../utils/schemas';
import { formatLastActivity } from '../utils/formatters';

function BoardList({ boards, onCreateBoard, onUpdateBoard, onDeleteBoard, onSelectBoard }) {
  // Estado para el formulario de creación
    const [name, setName] = useState('');
    const [desc, setDesc] = useState('');

  // Estado para edición en línea
    const [editingId, setEditingId] = useState(null);
    const [editName, setEditName] = useState('');
    const [editDesc, setEditDesc] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();
        const validation = boardSchema.safeParse({ name, desc });

        if (!validation.success) {
        Swal.fire('Revisa los datos', validation.error.issues[0].message, 'warning');
        return;
        }

        const ok = await onCreateBoard(validation.data);
        if (ok) {
        setName('');
        setDesc('');
        }
    }

    function startEdit(board) {
        setEditingId(board.id);
        setEditName(board.name);
        setEditDesc(board.desc || '');
    }

    async function handleSaveEdit(boardId) {
        const validation = boardSchema.safeParse({ name: editName, desc: editDesc });

        if (!validation.success) {
        Swal.fire('Revisa los datos', validation.error.issues[0].message, 'warning');
        return;
        }

        const ok = await onUpdateBoard(boardId, validation.data);
        if (ok) setEditingId(null);
    }

    async function confirmDelete(board) {
        const result = await Swal.fire({
        title: `¿Eliminar "${board.name}"?`,
        text: 'Se borrará permanentemente de tu cuenta real de Trello.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar',
        });

        if (result.isConfirmed) {
        await onDeleteBoard(board.id);
        }
    }

    return (
        <section className="board-list">
        <form onSubmit={handleSubmit} className="board-list__form">
            <input
            className="input"
            type="text"
            placeholder="Nombre del nuevo tablero..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            />
            <input
            className="input"
            type="text"
            placeholder="Descripción (opcional)"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            />
            <button className="btn btn--primary" type="submit">
            <Plus size={16} /> Crear tablero
            </button>
        </form>

        <div className="board-list__grid">
            {boards.map((board) => (
            <article key={board.id} className="board-card">
                {editingId === board.id ? (
                <div className="board-card__edit">
                    <input className="input" value={editName} onChange={(e) => setEditName(e.target.value)} />
                    <input className="input" value={editDesc} onChange={(e) => setEditDesc(e.target.value)} placeholder="Descripción" />
                    <div className="board-card__actions">
                    <button className="btn btn--primary" onClick={() => handleSaveEdit(board.id)}><Check size={16} /> Guardar</button>
                    <button className="btn btn--secondary" onClick={() => setEditingId(null)}><X size={16} /> Cancelar</button>
                    </div>
                </div>
                ) : (
                <>
                    <h3 className="board-card__title">
                    <FolderKanban size={18} /> {board.name}
                    </h3>
                    <p className="board-card__desc">{board.desc || 'Sin descripción'}</p>
                    <small className="board-card__meta">
                    Actividad: {formatLastActivity(board.dateLastActivity)}
                    </small>
                    <div className="board-card__actions">
                    <button className="btn btn--primary" onClick={() => onSelectBoard(board)}>Abrir</button>
                    <button className="btn btn--icon" onClick={() => startEdit(board)} title="Editar"><Pencil size={16} /></button>
                    <button className="btn btn--icon btn--danger" onClick={() => confirmDelete(board)} title="Eliminar"><Trash2 size={16} /></button>
                    </div>
                </>
                )}
            </article>
            ))}
        </div>
        </section>
    );
}

export default BoardList;