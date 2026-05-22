const list = document.getElementById('todo-list')
const itemCountSpan = document.getElementById('item-count')
const uncheckedCountSpan = document.getElementById('unchecked-count')

let todos = JSON.parse(localStorage.getItem('todos')) || [];

function saveToLocalStorage() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function newTodo() {
  const todoText = prompt('Введіть нову справу:');
  
  if (!todoText || todoText.trim() === '') {
    return;
  }

  const newTodoItem = {
    id: Date.now(), 
    text: todoText.trim(),
    completed: false
  };

  todos.push(newTodoItem);
  console.log('Поточний масив справ:', todos); 
  
  saveToLocalStorage();
  render();
  updateCounter();
}

function renderTodo(todo) {
  return `
    <li class="list-group-item">
      <input 
        type="checkbox" 
        class="form-check-input me-2" 
        id="todo-${todo.id}" 
        ${todo.completed ? 'checked' : ''} 
        onChange="checkTodo(${todo.id})"
      />
      <label for="todo-${todo.id}">
        <span class="${todo.completed ? 'text-success text-decoration-line-through' : ''}">
          ${todo.text}
        </span>
      </label>
      <button class="btn btn-danger btn-sm float-end" onClick="deleteTodo(${todo.id})">delete</button>
    </li>
  `;
}

function render() {
  const todoHtmlArray = todos.map(todo => renderTodo(todo)); 
  list.innerHTML = todoHtmlArray.join(''); 
}

function updateCounter() {
  const totalCount = todos.length; 
  
  const uncheckedCount = todos.filter(todo => !todo.completed).length;

  itemCountSpan.textContent = totalCount;
  uncheckedCountSpan.textContent = uncheckedCount;
}

function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id); 
  saveToLocalStorage();
  render();         
  updateCounter(); 
}

function checkTodo(id) {
  todos = todos.map(todo => {
    if (todo.id === id) {
      return { ...todo, completed: !todo.completed }; 
    }
    return todo;
  });

  saveToLocalStorage();
  render();         
  updateCounter();  
}

render();
updateCounter();