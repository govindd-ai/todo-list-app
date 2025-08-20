(() => {
  const STORAGE_KEY = "todo_items_v2";
  const THEME_KEY = "todo_theme";
  const AUTH_KEY = "todo_auth";

  // Check authentication first
  function checkAuth() {
    const auth = localStorage.getItem(AUTH_KEY);
    if (!auth) {
      window.location.href = 'login.html';
      return;
    }
    
    try {
      const userData = JSON.parse(auth);
      if (!userData.username || !userData.timestamp) {
        localStorage.removeItem(AUTH_KEY);
        window.location.href = 'login.html';
        return;
      }
      
      // Check if session is still valid (24 hours)
      const now = Date.now();
      const sessionAge = now - userData.timestamp;
      const maxSessionAge = 24 * 60 * 60 * 1000; // 24 hours
      
      if (sessionAge >= maxSessionAge) {
        localStorage.removeItem(AUTH_KEY);
        window.location.href = 'login.html';
        return;
      }
      
      // Update session timestamp
      userData.timestamp = now;
      localStorage.setItem(AUTH_KEY, JSON.stringify(userData));
      
      // Display user info
      displayUserInfo(userData);
      
    } catch (e) {
      localStorage.removeItem(AUTH_KEY);
      window.location.href = 'login.html';
      return;
    }
  }

  function displayUserInfo(userData) {
    // Add user info to the header
    const headerTop = document.querySelector('.header-top');
    if (headerTop) {
      const userInfo = document.createElement('div');
      userInfo.className = 'user-info';
      userInfo.innerHTML = `
        <span class="username">Welcome, ${userData.username}</span>
        <button id="logoutBtn" class="btn logout-btn">Logout</button>
      `;
      headerTop.appendChild(userInfo);
    }
  }

  function logout() {
    localStorage.removeItem(AUTH_KEY);
    window.location.href = 'login.html';
  }

  /** @type {Array<{id:string,title:string,completed:boolean,due?:string,priority:'low'|'normal'|'high',created:number}>} */
  let items = load();

  const els = {
    title: document.getElementById('taskTitle'),
    due: document.getElementById('taskDue'),
    priority: document.getElementById('taskPriority'),
    add: document.getElementById('addBtn'),
    list: document.getElementById('list'),
    filterChips: [...document.querySelectorAll('.chip')],
    search: document.getElementById('search'),
    sortBy: document.getElementById('sortBy'),
    count: document.getElementById('count'),
    clearCompleted: document.getElementById('clearCompleted'),
    exportJson: document.getElementById('exportJson'),
    template: document.getElementById('itemTemplate'),
    themeToggle: document.getElementById('themeToggle'),
    themeIcon: document.querySelector('.theme-icon'),
    totalTasks: document.getElementById('totalTasks'),
    activeTasks: document.getElementById('activeTasks'),
    completedTasks: document.getElementById('completedTasks'),
    overdueTasks: document.getElementById('overdueTasks'),
    progressFill: document.getElementById('progressFill'),
  };

  let ui = {
    filter: 'all', // all | active | completed | overdue
    search: '',
    sortBy: 'created', // created | due | priority | title
    theme: localStorage.getItem(THEME_KEY) || 'dark',
  };

  // Initialize theme
  function initTheme() {
    document.documentElement.setAttribute('data-theme', ui.theme);
    els.themeIcon.textContent = ui.theme === 'dark' ? '🌙' : '☀️';
  }

  function toggleTheme() {
    ui.theme = ui.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(THEME_KEY, ui.theme);
    initTheme();
  }

  function load() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
    catch { return []; }
  }
  
  function persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }
  
  function uid() { return Math.random().toString(36).slice(2) + Date.now().toString(36); }

  function addItem() {
    const title = els.title.value.trim();
    if (!title) {
      els.title.focus();
      return;
    }
    const due = els.due.value || undefined;
    const priority = /** @type {'low'|'normal'|'high'} */(els.priority.value);
    
    items.unshift({ 
      id: uid(), 
      title, 
      completed: false, 
      due, 
      priority, 
      created: Date.now() 
    });
    
    els.title.value = '';
    els.due.value = '';
    els.priority.value = 'normal';
    
    persist();
    render();
  }

  function removeItem(id) {
    items = items.filter(i => i.id !== id);
    persist();
    render();
  }

  function toggleCompleted(id, done) {
    const it = items.find(i => i.id === id);
    if (it) { 
      it.completed = done; 
      persist(); 
      render(); 
    }
  }

  function updateTitle(id, title) {
    const it = items.find(i => i.id === id);
    if (it) { 
      it.title = title.trim(); 
      persist(); 
      render(); 
    }
  }

  function clearCompleted() {
    items = items.filter(i => !i.completed);
    persist(); 
    render();
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'todos.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  function exportCsv() {
    // Create CSV header
    const headers = ['Title', 'Completed', 'Due Date', 'Priority', 'Created Date'];
    
    // Convert items to CSV rows
    const csvRows = [headers];
    
    items.forEach(item => {
      const row = [
        `"${item.title.replace(/"/g, '""')}"`, // Escape quotes in title
        item.completed ? 'Yes' : 'No',
        item.due ? new Date(item.due).toLocaleDateString() : 'No due date',
        item.priority,
        new Date(item.created).toLocaleDateString()
      ];
      csvRows.push(row);
    });
    
    // Join rows with commas and newlines
    const csvContent = csvRows.map(row => row.join(',')).join('\n');
    
    // Create and download CSV file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'todos.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  function isOverdue(item) {
    if (!item.due || item.completed) return false;
    return new Date(item.due) < new Date().setHours(0, 0, 0, 0);
  }

  function applyFilterSearchSort(arr) {
    let r = [...arr];
    
    // Apply filters
    if (ui.filter === 'active') r = r.filter(i => !i.completed);
    if (ui.filter === 'completed') r = r.filter(i => i.completed);
    if (ui.filter === 'overdue') r = r.filter(i => isOverdue(i));
    
    // Apply search
    if (ui.search) {
      const q = ui.search.toLowerCase();
      r = r.filter(i => 
        i.title.toLowerCase().includes(q)
      );
    }
    
    // Apply sorting
    const cmp = {
      created: (a,b) => b.created - a.created,
      due: (a,b) => (a.due? new Date(a.due).getTime(): 9e15) - (b.due? new Date(b.due).getTime(): 9e15),
      priority: (a,b) => ['high','normal','low'].indexOf(a.priority) - ['high','normal','low'].indexOf(b.priority),
      title: (a,b) => a.title.localeCompare(b.title),
    }[ui.sortBy];
    
    r.sort(cmp);
    return r;
  }

  function updateStats() {
    const total = items.length;
    const active = items.filter(i => !i.completed).length;
    const completed = items.filter(i => i.completed).length;
    const overdue = items.filter(i => isOverdue(i)).length;
    const progress = total > 0 ? (completed / total) * 100 : 0;

    els.totalTasks.textContent = total;
    els.activeTasks.textContent = active;
    els.completedTasks.textContent = completed;
    els.overdueTasks.textContent = overdue;
    els.progressFill.style.width = `${progress}%`;
  }

  function render() {
    const data = applyFilterSearchSort(items);
    els.list.innerHTML = '';
    
    if (data.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty';
      empty.textContent = ui.filter === 'all' ? 'No tasks yet. Add one above!' : `No ${ui.filter} tasks found.`;
      els.list.appendChild(empty);
    } else {
      for (const it of data) {
        const node = /** @type {HTMLLIElement} */ (els.template.content.firstElementChild.cloneNode(true));
        const toggle = node.querySelector('.toggle');
        const title = node.querySelector('.title');
        const due = node.querySelector('.due');
        const pr = node.querySelector('.priority');
        const edit = node.querySelector('.edit');
        const del = node.querySelector('.delete');

        // Set priority styling
        node.setAttribute('data-priority', it.priority);
        
        // Check if overdue
        if (isOverdue(it)) {
          node.classList.add('overdue');
        }

        toggle.checked = !!it.completed;
        title.value = it.title;
        title.classList.add('readonly');
        
        // Format due date
        if (it.due) {
          const dueDate = new Date(it.due);
          const today = new Date();
          const diffTime = dueDate.getTime() - today.getTime();
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          
          if (diffDays < 0) {
            due.textContent = `Overdue: ${dueDate.toLocaleDateString()}`;
            due.style.color = 'var(--danger)';
          } else if (diffDays === 0) {
            due.textContent = `Due: Today`;
            due.style.color = 'var(--warning)';
          } else if (diffDays === 1) {
            due.textContent = `Due: Tomorrow`;
            due.style.color = 'var(--warning)';
          } else {
            due.textContent = `Due: ${dueDate.toLocaleDateString()}`;
          }
        } else {
          due.textContent = 'No due date';
        }

        // Priority styling
        pr.textContent = `Priority: ${it.priority}`;
        if (it.priority === 'high') pr.style.color = 'var(--danger)';
        else if (it.priority === 'low') pr.style.color = 'var(--ok)';

        // Event listeners
        toggle.addEventListener('change', e => toggleCompleted(it.id, e.target.checked));
        
        edit.addEventListener('click', () => {
          if (title.classList.contains('readonly')) {
            title.classList.remove('readonly');
            title.focus();
            title.selectionStart = title.value.length;
            edit.textContent = 'Save';
          } else {
            title.classList.add('readonly');
            updateTitle(it.id, title.value);
            edit.textContent = 'Edit';
          }
        });
        
        title.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && !title.classList.contains('readonly')) {
            title.classList.add('readonly');
            updateTitle(it.id, title.value);
            edit.textContent = 'Edit';
          }
        });
        
        del.addEventListener('click', () => removeItem(it.id));

        if (it.completed) node.style.opacity = .7;

        els.list.appendChild(node);
      }
    }
    
    // Update stats and count
    updateStats();
    const active = items.filter(i => !i.completed).length;
    const total = items.length;
    els.count.textContent = `${active} active / ${total} total`;
  }

  // Event wiring
  els.add.addEventListener('click', addItem);
  els.title.addEventListener('keydown', (e) => { if (e.key === 'Enter') addItem(); });
  els.themeToggle.addEventListener('click', toggleTheme);
  
  els.filterChips.forEach(chip => chip.addEventListener('click', () => {
    els.filterChips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    ui.filter = chip.dataset.filter;
    render();
  }));
  
  els.search.addEventListener('input', () => { ui.search = els.search.value; render(); });
  els.sortBy.addEventListener('change', () => { ui.sortBy = els.sortBy.value; render(); });
  els.clearCompleted.addEventListener('click', clearCompleted);
  els.exportJson.addEventListener('click', exportCsv);

  // Add logout event listener
  document.addEventListener('click', (e) => {
    if (e.target.id === 'logoutBtn') {
      logout();
    }
  });

  // Initialize
  checkAuth(); // Check authentication first
  initTheme();
  render();
})();