/* =======================
   LOGIN & REGISTER
======================= */
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e){
        e.preventDefault();
        const username = document.getElementById('username').value.trim().toLowerCase();
        const password = document.getElementById('password').value.trim();
        let users = JSON.parse(localStorage.getItem('users') || '{}');
        if(users[username] && users[username] === password){
            localStorage.setItem('currentUser', username);
            window.location.href = 'dashboard.html';
        } else {
            document.getElementById('loginError').textContent = 'Invalid username or password';
        }
    });
}

const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e){
        e.preventDefault();
        const username = document.getElementById('regUsername').value.trim().toLowerCase();
        const password = document.getElementById('regPassword').value.trim();
        let users = JSON.parse(localStorage.getItem('users') || '{}');
        if(users[username]){
            document.getElementById('registerError').textContent='Username exists';
        } else {
            users[username] = password;
            localStorage.setItem('users', JSON.stringify(users));
            alert('Registered successfully! Login now.');
            window.location.href='index.html';
        }
    });
}

/* =======================
   DASHBOARD
======================= */
const currentUser = localStorage.getItem('currentUser');
if(currentUser){
    const usernameDisplay = document.getElementById('usernameDisplay');
    if(usernameDisplay) usernameDisplay.textContent = currentUser;

    const sidebar = document.getElementById('sidebar');
    const todoForm = document.getElementById('todoForm');
    const todoListContainer = document.getElementById('todoList');
    const archiveListContainer = document.getElementById('archiveList');
    const trashListContainer = document.getElementById('trashList');

    let todos = JSON.parse(localStorage.getItem('todos_'+currentUser) || '[]');
    let archive = JSON.parse(localStorage.getItem('archive_'+currentUser) || '[]');
    let trash = JSON.parse(localStorage.getItem('trash_'+currentUser) || '[]');

    function saveTodos(){
        localStorage.setItem('todos_'+currentUser, JSON.stringify(todos));
        localStorage.setItem('archive_'+currentUser, JSON.stringify(archive));
        localStorage.setItem('trash_'+currentUser, JSON.stringify(trash));
    }

    function renderTodos(){
        todoListContainer.innerHTML = '';
        todos.forEach((todo,index)=>{
            const card = document.createElement('div');
            card.className = 'task-card '+todo.priority.toLowerCase();
            card.innerHTML = `<strong>${todo.text}</strong><br>[${todo.noteType}] Priority: ${todo.priority}`;

            // Buttons
            const btnDiv = document.createElement('div');
            btnDiv.className = 'task-buttons';

            const completeBtn = document.createElement('button');
            completeBtn.textContent = 'Complete';
            completeBtn.addEventListener('click',()=>{
                archive.push(todo); 
                todos.splice(index,1); 
                saveTodos(); 
                renderTodos();
            });

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Delete';
            deleteBtn.addEventListener('click',()=>{
                trash.push(todo); 
                todos.splice(index,1); 
                saveTodos(); 
                renderTodos();
            });

            btnDiv.appendChild(completeBtn);
            btnDiv.appendChild(deleteBtn);
            card.appendChild(btnDiv);

            todoListContainer.appendChild(card);
        });

        archiveListContainer.innerHTML='';
        archive.forEach(t=>{
            const li = document.createElement('li');
            li.textContent = t.text;
            archiveListContainer.appendChild(li);
        });

        trashListContainer.innerHTML='';
        trash.forEach(t=>{
            const li = document.createElement('li');
            li.textContent = t.text;
            trashListContainer.appendChild(li);
        });
    }

    renderTodos();

    todoForm.addEventListener('submit', e=>{
        e.preventDefault();
        const text = document.getElementById('todoInput').value.trim();
        const noteType = document.getElementById('noteType').value;
        const priority = document.getElementById('priority').value;
        if(text){
            todos.push({text, noteType, priority});
            saveTodos();
            renderTodos();
            todoForm.reset();
        }
    });

    // Sidebar buttons
    const archiveBtn = document.getElementById('archiveBtn');
    const trashBtn = document.getElementById('trashBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const toggleSidebarBtn = document.getElementById('toggleSidebarBtn');

    archiveBtn.addEventListener('click', ()=>{
        const c=document.querySelector('.archive-container');
        c.style.display=c.style.display==='block'?'none':'block';
    });

    trashBtn.addEventListener('click', ()=>{
        const c=document.querySelector('.trash-container');
        c.style.display=c.style.display==='block'?'none':'block';
    });

    logoutBtn.addEventListener('click', ()=>{
        localStorage.removeItem('currentUser');
        window.location.href='index.html';
    });

    toggleSidebarBtn.addEventListener('click', ()=> sidebar.classList.toggle('collapsed'));
} else {
    // redirect to login if no user
    if(window.location.href.indexOf('dashboard.html') > -1) window.location.href='index.html';
}
