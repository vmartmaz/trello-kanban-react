# Kanban Trello

Cliente Kanban web desarrollado con **React**, **Vite** y **Sass (SCSS)** que consume la **API REST v1 de Trello** con persistencia real sobre tu cuenta de Trello. Permite gestionar tableros, columnas (listas), tarjetas, checklists y etiquetas en tiempo real desde una interfaz limpia en tema oscuro.

## Stack tecnológico y librerías

- **React 19 + Vite**: desarrollo rápido con HMR y compilación optimizada en JavaScript (ESM).
- **Sass (SCSS)**: hoja de estilos modular con variables de tema oscuro, clases BEM y diseño responsive.
- **Zod** (`zod`): validación declarativa de formularios (tableros, columnas, tarjetas, checklists y etiquetas) antes de enviar peticiones a la API.
- **SweetAlert2** (`sweetalert2`): alertas visuales, confirmaciones de borrado/archivado y notificaciones de éxito o error.
- **Day.js** (`dayjs`): formateo ligero de fechas (como la última actividad de cada tablero) sin sobrecargar el bundle.
- **Lucide React** (`lucide-react`): iconos SVG ligeros y consistentes para acciones de edición, creación, archivado y borrado.

## Estructura del proyecto

```text
src/
├── components/
│   ├── BoardList.jsx        # Listado, creación, edición en línea y borrado de tableros
│   ├── BoardView.jsx        # Vista principal del tablero Kanban y conexión de modales
│   ├── ListColumn.jsx       # Columna Kanban con tarjetas, movimiento entre columnas y alta rápida
│   ├── CardModal.jsx        # Modal de detalle de tarjeta y gestión de checklists
│   └── LabelManager.jsx     # Modal para listar, crear y eliminar etiquetas de colores
├── services/
│   ├── trelloClient.js      # Cliente HTTP base con autenticación (key y token) y gestión de errores
│   ├── member.service.js    # Endpoints del perfil de usuario y sus tableros
│   ├── boards.service.js    # CRUD de tableros y lectura de listas, tarjetas y etiquetas
│   ├── lists.service.js     # Creación, renombrado y archivado de columnas
│   ├── cards.service.js     # Creación, edición, movimiento y eliminación de tarjetas
│   ├── checklists.service.js# Lectura, creación y eliminación de checklists en tarjetas
│   └── labels.service.js    # Creación y eliminación de etiquetas de tablero
├── styles/
│   ├── _variables.scss      # Variables de color, espaciado, radios, sombras y dimensiones
│   └── main.scss            # Reset, layout Kanban, modales y colores de etiquetas
├── utils/
│   ├── schemas.js           # Esquemas de validación con Zod
│   └── formatters.js        # Utilidades de formateo con Day.js
├── App.jsx
└── main.jsx
```

## Endpoints de la API REST v1 de Trello (18 implementados)

Todas las peticiones pasan por `src/services/trelloClient.js` contra `https://api.trello.com/1`.

### 1. Peticiones sin body — 10 endpoints (6 `GET` + 4 `DELETE`)

| # | Método | Endpoint | Función | Archivo | Descripción |
|---|--------|----------|---------|---------|-------------|
| 1 | `GET` | `/members/me` | `getMe()` | `member.service.js` | Obtiene los datos del usuario autenticado |
| 2 | `GET` | `/members/me/boards` | `getMyBoards()` | `member.service.js` | Lista todos los tableros del usuario |
| 3 | `GET` | `/boards/{id}/lists` | `getBoardLists(boardId)` | `boards.service.js` | Obtiene las columnas de un tablero |
| 4 | `GET` | `/boards/{id}/cards` | `getBoardCards(boardId)` | `boards.service.js` | Obtiene las tarjetas de un tablero |
| 5 | `GET` | `/boards/{id}/labels` | `getBoardLabels(boardId)` | `boards.service.js` | Obtiene las etiquetas de un tablero |
| 6 | `GET` | `/cards/{id}/checklists` | `getCardChecklists(cardId)` | `checklists.service.js` | Obtiene los checklists de una tarjeta |
| 7 | `DELETE` | `/boards/{id}` | `deleteBoard(boardId)` | `boards.service.js` | Elimina un tablero permanentemente |
| 8 | `DELETE` | `/cards/{id}` | `deleteCard(cardId)` | `cards.service.js` | Elimina una tarjeta permanentemente |
| 9 | `DELETE` | `/checklists/{id}` | `deleteChecklist(checklistId)` | `checklists.service.js` | Elimina un checklist de una tarjeta |
| 10 | `DELETE` | `/labels/{id}` | `deleteLabel(labelId)` | `labels.service.js` | Elimina una etiqueta de un tablero |

### 2. Peticiones con body JSON — 8 endpoints (5 `POST` + 3 `PUT`)

| # | Método | Endpoint | Función | Archivo | Descripción |
|---|--------|----------|---------|---------|-------------|
| 1 | `POST` | `/boards/` | `createBoard({ name, desc })` | `boards.service.js` | Crea un nuevo tablero |
| 2 | `PUT` | `/boards/{id}` | `updateBoard(boardId, { name, desc })` | `boards.service.js` | Actualiza el nombre y la descripción de un tablero |
| 3 | `POST` | `/lists` | `createList({ name, idBoard })` | `lists.service.js` | Crea una columna dentro de un tablero |
| 4 | `PUT` | `/lists/{id}` | `updateList(listId, data)` | `lists.service.js` | Renombra una columna o la archiva (`{ "closed": true }`) |
| 5 | `POST` | `/cards` | `createCard({ name, desc, idList })` | `cards.service.js` | Crea una tarjeta dentro de una columna |
| 6 | `PUT` | `/cards/{id}` | `updateCard(cardId, data)` | `cards.service.js` | Edita una tarjeta o la mueve de columna cambiando `idList` |
| 7 | `POST` | `/checklists` | `createChecklist({ idCard, name })` | `checklists.service.js` | Crea un checklist dentro de una tarjeta |
| 8 | `POST` | `/labels` | `createLabel({ name, color, idBoard })` | `labels.service.js` | Crea una etiqueta de color en un tablero |

> **Nota técnica sobre la API v1 de Trello:**
> La API REST v1 de Trello utiliza exclusivamente el verbo `PUT` para modificaciones parciales o completas de recursos y **no expone `PATCH`**. Además, Trello no permite eliminar listas definitivamente mediante `DELETE`; en su lugar, las columnas se archivan enviando una petición `PUT` a `/lists/{id}` con el cuerpo `{ "closed": true }`.

## Instalación y ejecución local

1. **Instala las dependencias:**
   ```bash
   npm install
   ```

2. **Configura las variables de entorno:**
   Copia el archivo `.env.example` a `.env` en la raíz del proyecto:
   ```bash
   cp .env.example .env
   ```
   *(En Windows PowerShell: `Copy-Item .env.example .env`)*

   Rellena `VITE_TRELLO_API_KEY` y `VITE_TRELLO_TOKEN` con tus credenciales personales de la API de Trello:
   ```env
   VITE_TRELLO_BASE_URL=https://api.trello.com/1
   VITE_TRELLO_API_KEY=tu_api_key
   VITE_TRELLO_TOKEN=tu_token
   ```

3. **Arranca el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

## Scripts disponibles

- `npm run dev` — Inicia el entorno de desarrollo con Vite.
- `npm run build` — Genera el build de producción en `dist/`.
- `npm run preview` — Previsualiza el build de producción en local.
- `npm run lint` — Ejecuta ESLint sobre el proyecto.
