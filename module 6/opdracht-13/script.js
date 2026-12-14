let todos = [];

function addTodo() {
    const input = document.getElementById("todoInput");
    todos.push(input.value);
    input.value = "";
    toonTodos();
}

function toonTodos() {
    let html = "";
    for (let i = 0; i < todos.length; i++) {
        html += `<li>${todos[i]} <button onclick="verwijderTodo(${i})">Verwijder</button></li>`;
    }
    document.getElementById("todoList").innerHTML = html;
}

function verwijderTodo(index) {
    todos.splice(index, 1);
    toonTodos();
}
