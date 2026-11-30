let currentEdit = null;

export function closeAllEdits() {
    if (currentEdit) {
        saveEdit(currentEdit);
    }
}

function saveEdit(task) {
    if (!task) return;

    let editInput = task.querySelector('.edit-input');
    let oldText = task.dataset.oldText || '';
    let newText = editInput ? editInput.value.trim() : '';

    if (newText === '') {
        newText = oldText;
    }

    showTaskText(task, newText);
}

function cancelEdit(task) {
    if (!task) return;

    let oldText = task.dataset.oldText || '';
    showTaskText(task, oldText);
}

function showTaskText(task, text) {
    let textContainer = task.querySelector('.task-text-cont');
    let edit = task.querySelector('.edit-btn');
    let del = task.querySelector('.del-btn');
    let check = task.querySelector('.checkbox');

    textContainer.innerHTML = `<p class="task-text"></p>`;

    let taskText = task.querySelector('.task-text');
    taskText.textContent = text;

    edit.style.display = 'inline-block';
    del.style.display = 'inline-block';

    delete task.dataset.oldText;

    if (currentEdit === task) {
        currentEdit = null;
    }

    if (check.checked) {
        taskText.style.textDecoration = 'line-through';
        taskText.style.opacity = '0.7';
    }
}

function startEdit(task) {
    if (currentEdit && currentEdit !== task) {
        saveEdit(currentEdit);
    }

    if (currentEdit === task) return;

    let taskText = task.querySelector('.task-text');
    if (!taskText) return;

    let oldText = taskText.textContent;
    let textContainer = task.querySelector('.task-text-cont');
    let edit = task.querySelector('.edit-btn');
    let del = task.querySelector('.del-btn');

    currentEdit = task;
    task.dataset.oldText = oldText;

    edit.style.display = 'none';
    del.style.display = 'none';

    textContainer.innerHTML = `
        <input type="text" class="edit-input">
        <button class="save-btn">✓</button>
        <button class="cancel-btn">✗</button>
    `;

    let editInput = task.querySelector('.edit-input');
    let saveBtn = task.querySelector('.save-btn');
    let cancelBtn = task.querySelector('.cancel-btn');

    editInput.value = oldText;
    editInput.placeholder = oldText;

    editInput.focus();
    editInput.setSelectionRange(editInput.value.length, editInput.value.length);

    saveBtn.addEventListener('click', () => {
        saveEdit(task);
    });

    cancelBtn.addEventListener('click', () => {
        cancelEdit(task);
    });

    editInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            saveEdit(task);
        }
        if (e.key === 'Escape') {
            cancelEdit(task);
        }
    });
}

function addTaskListeners(task, tuple, func) {
    let check = task.querySelector('.checkbox');
    let edit = task.querySelector('.edit-btn');
    let del = task.querySelector('.del-btn');

    check.addEventListener('change', () => {
        let taskText = task.querySelector('.task-text');

        if (check.checked) {
            tuple[1] += 1;

            if (taskText) {
                taskText.style.textDecoration = 'line-through';
                taskText.style.opacity = '0.7';
            }
        } else {
            tuple[1] -= 1;

            if (taskText) {
                taskText.style.textDecoration = 'none';
                taskText.style.opacity = '1';
            }
        }

        func();
    });

    del.addEventListener('click', () => {
        if (currentEdit === task) {
            currentEdit = null;
        }

        if (check.checked) {
            tuple[1] -= 1;
        }

        tuple[0] -= 1;

        task.remove();
        func();
    });

    edit.addEventListener('click', () => {
        startEdit(task);
    });
}

export function create_new_task(text, task_list, tuple, func) {
    if (!text) return;

    let new_task = document.createElement('div');
    new_task.classList.add('onetask');

    new_task.innerHTML = `
        <input type="checkbox" class="checkbox">
        <span class="task-text-cont">
            <p class="task-text"></p>
        </span>
        <button class="edit-btn">edit</button>
        <button class="del-btn">del</button>
    `;

    new_task.querySelector('.task-text').textContent = text;

    addTaskListeners(new_task, tuple, func);

    task_list.append(new_task);

    tuple[0] += 1;
    func();
}