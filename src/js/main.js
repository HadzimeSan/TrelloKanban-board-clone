import { KanbanState } from './state.js';
import { renderBoard } from './ui.js';
import { openCardModal, closeCardModal, openColumnModal, closeColumnModal } from './modals.js';

document.addEventListener('DOMContentLoaded', () => {
    const state = new KanbanState();
    const boardContainer = document.getElementById('boardContainer');

    const rerender = () => renderBoard(boardContainer, state.columns, state);
    state.onChange(rerender);
    rerender();

    // Header actions
    document.getElementById('addColumnBtn').addEventListener('click', () => {
        openColumnModal();
    });

    // Card modal form
    document.getElementById('cardForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const modal = document.getElementById('cardModal');
        const title = document.getElementById('cardTitle').value.trim();
        const description = document.getElementById('cardDescription').value.trim();
        const columnId = modal.dataset.columnId;
        const cardId = modal.dataset.cardId;
        if (!title) return;
        if (cardId) state.updateCard(columnId, cardId, { title, description });
        else state.addCard(columnId, { title, description });
        closeCardModal();
    });

    // Column modal form
    document.getElementById('columnForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.getElementById('columnTitle').value.trim();
        if (!title) return;
        state.addColumn(title);
        closeColumnModal();
    });

    // Close modals
    document.getElementById('closeModal').addEventListener('click', () => closeCardModal());
    document.getElementById('cancelBtn').addEventListener('click', () => closeCardModal());
    document.getElementById('closeColumnModal').addEventListener('click', () => closeColumnModal());
    document.getElementById('cancelColumnBtn').addEventListener('click', () => closeColumnModal());

    // Click outside to close
    window.addEventListener('click', (e) => {
        const cardModal = document.getElementById('cardModal');
        const columnModal = document.getElementById('columnModal');
        if (e.target === cardModal) closeCardModal();
        if (e.target === columnModal) closeColumnModal();
    });
});


