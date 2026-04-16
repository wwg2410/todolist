// const addTodoInput = document.querySelector('#todo-add-input');
// const addtodoButton = document.querySelector('#todo-add-button');
// const todoList = document.querySelector('.todo-list');


// const addTodoFunc = (e) =>{
//     e.preventDefault();
//     const inputValue = addTodoFuncTodiInput.value;

//     const newTodo = document.createElement('div');
//     const checkbox =document.createElement('input');
//     checkbox.type ='checkbox'
//     checkbox.addEventListener ('click')

//     newTodo.innerHTML = `
//     <input type="checkbox" name="" />
//     ${inputValue}
//     <button> Удалить</button>
//      <button> Редактировать</button>
//     `
//     newTodo.className = 'todo';

//     todoList.appendChild(newTodo);
//     addTodoInput.value = '';
// }

// addtodoButton.addEventListener('click',addTodoFunc);



const addTodoInput = document.querySelector("#todo-add-input");
const addTodoButton = document.querySelector("#todo-add-button");
const todoList = document.querySelector(".todo-list");

let todos = [];

const completeTodo = (todo, checkbox) => {
    todo.completed = checkbox.checked;
    render();
};

const delTodo = (todo) => {
    todos = todos.filter((el) => el.id !== todo.id);
    render();
};

const editTodo = (todo, newTitle) => {

    todo.title = newTitle;

    render();
};

const render = () => {
    todoList.innerHTML = "";
    todos.forEach((todo) => {
        const newTodo = document.createElement("div");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;
        checkbox.addEventListener("change", (e) => {
            e.preventDefault();
            completeTodo(todo, checkbox);
        });
        const text = document.createElement("span");
        text.textContent = todo.title;
        if (todo.completed) {
            text.className = "completed";
        }

        const btnsDiv   = document.createElement('div')
        const btnEdit = document.createElement("button");
        btnEdit.textContent = "Редактировать";
        const btnDel = document.createElement("button");
        btnDel.textContent = "Удалить";

        btnDel.addEventListener("click", (e) => {
            e.preventDefault();
            delTodo(todo);
        });

        btnEdit.addEventListener('click', (e) => {
            e.preventDefault();
            const inputEdit = document.createElement('input');
            inputEdit.value = todo.title;
            const saveBtn = document.createElement('button')
            saveBtn.textContent = 'Сохранить';
            newTodo.replaceChild(inputEdit, text)
            newTodo.replaceChild(saveBtn,btnsDiv)
           saveBtn.addEventListener('click', (e)=>{
            e.preventDefault();
            editTodo(todo,inputEdit.value)

           })
        });

        btnsDiv.appendChild(btnDel);
        btnsDiv.appendChild(btnEdit);

        newTodo.appendChild(checkbox);
        newTodo.appendChild(text);
        newTodo.appendChild(btnsDiv);
        newTodo.className = "todo";

        todoList.appendChild(newTodo);
    });
};

const addTodoFunc = (e) => {
    e.preventDefault();
    const inputValue = addTodoInput.value;
    if (inputValue) {
        const newTodo = {
            id: new Date(),
            title: inputValue,
            completed: false,
        };

        todos.push(newTodo);
        addTodoInput.value = "";

        render();
    }
};

addTodoButton.addEventListener("click", addTodoFunc);

