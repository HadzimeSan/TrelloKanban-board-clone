import { columnHtml } from './templates.js';
import { attachDragAndDropListeners } from './dnd.js';
import { openCardModal } from './modals.js';

export function renderBoard(root, columns, state) {
    root.innerHTML = '';
    columns.forEach(col => {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = columnHtml(col);
        const columnEl = wrapper.firstElementChild;
        root.appendChild(columnEl);
    });

    attachColumnListeners(root, state);
    attachCardListeners(root, state);
    attachDragAndDropListeners(root, ({ cardId, fromColumnId, toColumnId, newIndex }) => {
        state.moveCard(cardId, fromColumnId, toColumnId, newIndex);
    });
}

function attachColumnListeners(root, state) {
    root.querySelectorAll('.btn-delete-column').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const columnId = e.currentTarget.dataset.columnId;
            if (confirm('Удалить колонку и все карточки?')) state.deleteColumn(columnId);
        });
    });

    root.querySelectorAll('.column-title').forEach(title => {
        title.addEventListener('blur', (e) => {
            const columnId = e.currentTarget.dataset.columnId;
            const newTitle = e.currentTarget.textContent.trim();
            if (newTitle) state.updateColumnTitle(columnId, newTitle);
            else state._emit();
        });
        title.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.blur(); }
        });
    });

    root.querySelectorAll('.add-card-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const columnId = e.currentTarget.dataset.columnId;
            openCardModal({ card: null, columnId });
        });
    });
}

function attachCardListeners(root, state) {
    root.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const cardId = e.currentTarget.dataset.cardId;
            const columnId = e.currentTarget.dataset.columnId;
            const column = state.columns.find(c => c.id === columnId);
            const card = column?.cards.find(c => c.id === cardId);
            openCardModal({ card, columnId });
        });
    });

    root.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const cardId = e.currentTarget.dataset.cardId;
            const columnId = e.currentTarget.dataset.columnId;
            if (confirm('Удалить карточку?')) state.deleteCard(columnId, cardId);
        });
    });
}


