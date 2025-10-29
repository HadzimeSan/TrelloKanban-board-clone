export function openCardModal({ card, columnId }) {
    const modal = document.getElementById('cardModal');
    const titleInput = document.getElementById('cardTitle');
    const descriptionInput = document.getElementById('cardDescription');
    const modalTitle = document.getElementById('modalTitle');

    modal.dataset.columnId = columnId || '';
    modal.dataset.cardId = card?.id || '';

    if (card) {
        modalTitle.textContent = 'Редактировать карточку';
        titleInput.value = card.title || '';
        descriptionInput.value = card.description || '';
    } else {
        modalTitle.textContent = 'Новая карточка';
        titleInput.value = '';
        descriptionInput.value = '';
    }
    modal.classList.add('show');
}

export function closeCardModal() {
    const modal = document.getElementById('cardModal');
    modal.classList.remove('show');
    modal.dataset.cardId = '';
    modal.dataset.columnId = '';
}

export function openColumnModal() {
    const modal = document.getElementById('columnModal');
    const titleInput = document.getElementById('columnTitle');
    titleInput.value = '';
    modal.classList.add('show');
}

export function closeColumnModal() {
    const modal = document.getElementById('columnModal');
    modal.classList.remove('show');
}


