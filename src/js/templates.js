import { escapeHtml } from './utils.js';

export function columnHtml(column) {
    return `
        <div class="column" data-column-id="${column.id}">
            <div class="column-header">
                <div class="column-title" contenteditable="true" data-column-id="${column.id}">${escapeHtml(column.title)}</div>
                <button class="btn-delete-column" data-column-id="${column.id}">✕</button>
            </div>
            <div class="cards-container" data-column-id="${column.id}">
                ${column.cards.map(card => cardHtml(card, column.id)).join('')}
            </div>
            <button class="add-card-btn" data-column-id="${column.id}">+ Добавить карточку</button>
        </div>
    `;
}

export function cardHtml(card, columnId) {
    return `
        <div class="card" draggable="true" data-card-id="${card.id}" data-column-id="${columnId}">
            <div class="card-title">${escapeHtml(card.title)}</div>
            ${card.description ? `<div class=\"card-description\">${escapeHtml(card.description)}</div>` : ''}
            <div class="card-actions">
                <button class="btn-edit" data-card-id="${card.id}" data-column-id="${columnId}">✏️ Редактировать</button>
                <button class="btn-delete" data-card-id="${card.id}" data-column-id="${columnId}">🗑️ Удалить</button>
            </div>
        </div>
    `;
}


