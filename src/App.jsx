import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { getMe, getMyBoards } from './services/member.service';
import { createBoard, updateBoard, deleteBoard } from './services/boards.service';
import BoardList from './components/BoardList';
import BoardView from './components/BoardView';

function App() {
  const [user, setUser] = useState(null);
  const [boards, setBoards] = useState([]);
  const [selectedBoard, setSelectedBoard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function cargarDatos() {
      try {
        const [perfil, tableros] = await Promise.all([getMe(), getMyBoards()]);
        setUser(perfil);
        setBoards(tableros);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    cargarDatos();
  }, []);

  async function handleCreateBoard(data) {
    try {
      const nuevoTablero = await createBoard(data);
      setBoards((prev) => [...prev, nuevoTablero]);
      Swal.fire('Creado', `Tablero "${nuevoTablero.name}" creado en Trello`, 'success');
      return true;
    } catch (err) {
      Swal.fire('Error', err.message, 'error');
      return false;
    }
  }

  async function handleUpdateBoard(boardId, data) {
    try {
      const actualizado = await updateBoard(boardId, data);
      setBoards((prev) => prev.map((b) => (b.id === boardId ? actualizado : b)));
      Swal.fire('Actualizado', 'Cambios guardados en Trello', 'success');
      return true;
    } catch (err) {
      Swal.fire('Error', err.message, 'error');
      return false;
    }
  }

  async function handleDeleteBoard(boardId) {
    try {
      await deleteBoard(boardId);
      setBoards((prev) => prev.filter((b) => b.id !== boardId));
      Swal.fire('Eliminado', 'El tablero ha sido borrado', 'success');
    } catch (err) {
      Swal.fire('Error', err.message, 'error');
    }
  }

  if (loading) return <p className="app-status">Conectando con Trello...</p>;
  if (error) return <p className="app-status app-status--error">Fallo de conexión: {error}</p>;

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__info">
          <h1 className="app-header__title">Kanban Trello</h1>
          <small className="app-header__user">Conectado como {user.fullName} (@{user.username})</small>
        </div>
        {selectedBoard && (
          <button className="btn btn--secondary" onClick={() => setSelectedBoard(null)}>
            ← Volver a mis tableros
          </button>
        )}
      </header>

      <main className="app-main">
        {selectedBoard ? (
          <BoardView board={selectedBoard} />
        ) : (
          <BoardList
            boards={boards}
            onCreateBoard={handleCreateBoard}
            onUpdateBoard={handleUpdateBoard}
            onDeleteBoard={handleDeleteBoard}
            onSelectBoard={setSelectedBoard}
          />
        )}
      </main>
    </div>
  );
}

export default App;
