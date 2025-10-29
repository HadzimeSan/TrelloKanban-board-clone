// State management (data only, no DOM)
import { loadFromStorage, saveToStorage } from './storage.js';
import { generateId } from './utils.js';

export class KanbanState {
    constructor(storageKey = 'kanbanBoard') {
        this.storageKey = storageKey;
        this.columns = loadFromStorage(this.storageKey);
        this._listeners = new Set();

        if (this.columns.length === 0) {
            this.columns = [
                { id: generateId(), title: 'К выполнению', cards: [] },
                { id: generateId(), title: 'В процессе', cards: [] },
                { id: generateId(), title: 'Выполнено', cards: [] }
            ];
            this._commit();
        }
    }

    onChange(listener) {
        this._listeners.add(listener);
        return () => this._listeners.delete(listener);
    }

    _emit() {
        for (const listener of this._listeners) listener(this.getSnapshot());
    }

    _commit() {
        saveToStorage(this.storageKey, this.columns);
        this._emit();
    }

    getSnapshot() {
        return JSON.parse(JSON.stringify(this.columns));
    }

    // Column Operations
    addColumn(title) {
        this.columns.push({ id: generateId(), title, cards: [] });
        this._commit();
    }

    deleteColumn(columnId) {
        this.columns = this.columns.filter(c => c.id !== columnId);
        this._commit();
    }

    updateColumnTitle(columnId, newTitle) {
        const col = this.columns.find(c => c.id === columnId);
        if (!col) return;
        col.title = newTitle;
        this._commit();
    }

    // Card Operations
    addCard(columnId, { title, description = '' }) {
        const col = this.columns.find(c => c.id === columnId);
        if (!col) return;
        col.cards.push({ id: generateId(), title, description });
        this._commit();
    }

    updateCard(columnId, cardId, { title, description = '' }) {
        const col = this.columns.find(c => c.id === columnId);
        if (!col) return;
        const card = col.cards.find(c => c.id === cardId);
        if (!card) return;
        card.title = title;
        card.description = description;
        this._commit();
    }

    deleteCard(columnId, cardId) {
        const col = this.columns.find(c => c.id === columnId);
        if (!col) return;
        col.cards = col.cards.filter(c => c.id !== cardId);
        this._commit();
    }

    moveCard(cardId, fromColumnId, toColumnId, newIndex) {
        const fromCol = this.columns.find(c => c.id === fromColumnId);
        const toCol = this.columns.find(c => c.id === toColumnId);
        if (!fromCol || !toCol) return;

        const idx = fromCol.cards.findIndex(c => c.id === cardId);
        if (idx === -1) return;
        const [card] = fromCol.cards.splice(idx, 1);
        toCol.cards.splice(Math.max(0, Math.min(newIndex, toCol.cards.length)), 0, card);
        this._commit();
    }
}


