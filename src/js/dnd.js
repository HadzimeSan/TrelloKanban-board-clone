export function attachDragAndDropListeners(root, onDrop) {
    const cards = root.querySelectorAll('.card');
    const columns = root.querySelectorAll('.cards-container');

    cards.forEach(card => {
        card.addEventListener('dragstart', (e) => {
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('card-id', card.dataset.cardId);
            e.dataTransfer.setData('column-id', card.dataset.columnId);
            card.classList.add('dragging');
        });

        card.addEventListener('dragend', () => {
            card.classList.remove('dragging');
            columns.forEach(col => col.classList.remove('drag-over'));
        });
    });

    columns.forEach(column => {
        column.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            const afterElement = getDragAfterElement(column, e.clientY);
            const dragging = root.querySelector('.dragging');
            if (!dragging) return;
            if (afterElement == null) column.appendChild(dragging);
            else column.insertBefore(dragging, afterElement);
        });

        column.addEventListener('drop', (e) => {
            e.preventDefault();
            const cardId = e.dataTransfer.getData('card-id');
            const fromColumnId = e.dataTransfer.getData('column-id');
            const toColumnId = column.dataset.columnId;
            if (!cardId || !fromColumnId) return;
            const cards = Array.from(column.querySelectorAll('.card'));
            const draggedCard = root.querySelector(`[data-card-id="${cardId}"]`);
            if (!draggedCard) return;
            const newIndex = draggedCard.parentElement === column ? cards.indexOf(draggedCard) : cards.length;
            onDrop({ cardId, fromColumnId, toColumnId, newIndex });
            column.classList.remove('drag-over');
        });

        column.addEventListener('dragenter', (e) => {
            e.preventDefault();
            column.classList.add('drag-over');
        });

        column.addEventListener('dragleave', (e) => {
            if (!column.contains(e.relatedTarget)) column.classList.remove('drag-over');
        });
    });
}

export function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.card:not(.dragging)')];
    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
            return { offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}


