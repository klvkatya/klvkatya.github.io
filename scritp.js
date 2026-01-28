document.addEventListener('DOMContentLoaded', function() {
    const todoInput = document.getElementById('todoInput');
    const addBtn = document.getElementById('addBtn');
    const todoList = document.getElementById('todoList');
    const plusIcon = document.querySelector('.plus');

    // Загружаем сохраненные задачи при загрузке страницы
    loadTodos();

    // Добавление задачи при клике на кнопку Add
    addBtn.addEventListener('click', addTodo);
    
    // Добавление задачи при нажатии Enter
    todoInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTodo();
        }
    });
    
    // Добавление задачи при клике на плюс
    plusIcon.addEventListener('click', addTodo);

    function addTodo() {
        const todoText = todoInput.value.trim();
        
        if (todoText === '') {
            alert('Please enter a todo item');
            return;
        }
        
        // Создаем элемент списка
        const li = document.createElement('li');
        li.className = 'todo-item';
        
        // Создаем чекбокс (невидимый, для логики)
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'complete-checkbox';
        checkbox.style.display = 'none';
        
        // Создаем текст задачи
        const span = document.createElement('span');
        span.className = 'todo-text';
        span.textContent = todoText;
        
        // Создаем кнопки действий
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'todo-actions';
        
        const completeBtn = document.createElement('button');
        completeBtn.innerHTML = '<i class="fas fa-check"></i>';
        completeBtn.className = 'complete-btn';
        completeBtn.title = 'Mark as complete';
        
        const deleteBtn = document.createElement('button');
        deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
        deleteBtn.className = 'delete-btn';
        deleteBtn.title = 'Delete todo';
        
        actionsDiv.appendChild(completeBtn);
        actionsDiv.appendChild(deleteBtn);
        
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(actionsDiv);
        
        // Добавляем в список
        todoList.appendChild(li);
        
        // Очищаем поле ввода
        todoInput.value = '';
        todoInput.focus();
        
        // Сохраняем задачи
        saveTodos();
        
        // Добавляем обработчики событий для кнопок
        completeBtn.addEventListener('click', function() {
            li.classList.toggle('completed');
            checkbox.checked = li.classList.contains('completed');
            saveTodos();
        });
        
        deleteBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to delete this todo?')) {
                li.remove();
                saveTodos();
            }
        });
    }

    // Сохранение задач в localStorage
    function saveTodos() {
        const todos = [];
        const todoItems = document.querySelectorAll('.todo-item');
        
        todoItems.forEach(item => {
            const text = item.querySelector('.todo-text').textContent;
            const completed = item.classList.contains('completed');
            todos.push({ text, completed });
        });
        
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    // Загрузка задач из localStorage
    function loadTodos() {
        const savedTodos = localStorage.getItem('todos');
        
        if (savedTodos) {
            const todos = JSON.parse(savedTodos);
            
            todos.forEach(todo => {
                // Временно устанавливаем текст в поле ввода
                todoInput.value = todo.text;
                // Добавляем задачу
                addTodo();
                
                // Если задача была завершена, отмечаем её
                const lastItem = todoList.lastChild;
                if (lastItem && todo.completed) {
                    lastItem.classList.add('completed');
                    lastItem.querySelector('.complete-checkbox').checked = true;
                }
            });
            
            // Очищаем поле ввода после загрузки
            todoInput.value = '';
        } else {
            // Добавляем примеры задач если нет сохраненных
            const exampleTodos = ['Cook Food', 'Study Math', 'Play Carroms'];
            exampleTodos.forEach(todo => {
                todoInput.value = todo;
                addTodo();
            });
        }
    }
});