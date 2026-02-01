let input = document.querySelector('#todo-input');
let btn = document.querySelector('#add-btn');
let list = document.querySelector('#todo-list');

const saved = localStorage.getItem('todos');
let todos = saved ? JSON.parse(saved) : []; // todos is array of objects

function saveToDos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function createTodoNode(todo, index) {
    let li = document.createElement('li');

    // complete checkbox
    let checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;

    checkbox.addEventListener('change', () => {
        todo.completed = checkbox.checked;

        textSpan.style.textDecoration = todo.completed ? 'line-through' : "";
        saveToDos();
    });

    // edit on double click on text
    let textSpan = document.createElement('span');
    textSpan.textContent = todo.text;

    if (todo.completed) {
        textSpan.style.textDecoration = 'line-through';
    }

    textSpan.addEventListener('dblclick', () => {
        let newText = prompt('Edit todo:', todo.text);
        if (newText !== null) {
            todo.text = newText.trim();
            textSpan.textContent = todo.text;
            saveToDos();
        }
    });
    
    // delete button
    let delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => {
        todos.splice(index, 1);
        render();
        saveToDos();
    });

    li.append(textSpan);
    li.append(delBtn);
    li.prepend(checkbox);
    
    return li;
}

function render() {
    list.innerHTML = '';
    todos.forEach((todo, index) => {
        let node = createTodoNode(todo, index);
        list.appendChild(node);
    });
}

function addTodo() {
    let Text = input.value.trim();
    if (Text === '') return;

    todos.push({ text: Text, completed: false });
    render();
    saveToDos();
}

btn.addEventListener('click', addTodo);