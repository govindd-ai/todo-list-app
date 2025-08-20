(() => {
  const AUTH_KEY = "todo_auth";
  const THEME_KEY = "todo_theme";
  
  // Demo users (in a real app, this would be server-side)
  const demoUsers = [
    { username: "demo", password: "demo123", email: "demo@example.com" },
    { username: "admin", password: "admin123", email: "admin@example.com" },
    { username: "user", password: "user123", email: "user@example.com" }
  ];

  const els = {
    loginForm: document.getElementById('loginForm'),
    registerForm: document.getElementById('registerForm'),
    username: document.getElementById('username'),
    password: document.getElementById('password'),
    regUsername: document.getElementById('regUsername'),
    regEmail: document.getElementById('regEmail'),
    regPassword: document.getElementById('regPassword'),
    confirmPassword: document.getElementById('confirmPassword'),
    showRegister: document.getElementById('showRegister'),
    showLogin: document.getElementById('showLogin'),
    loginCard: document.querySelector('.login-card'),
    registerCard: document.querySelector('.register-card'),
    themeToggle: document.getElementById('themeToggle'),
    themeToggleReg: document.getElementById('themeToggleReg'),
    themeIcon: document.querySelector('.theme-icon'),
    themeIconReg: document.querySelector('#themeToggleReg .theme-icon')
  };

  let ui = {
    theme: localStorage.getItem(THEME_KEY) || 'dark',
    currentForm: 'login'
  };

  // Initialize
  function init() {
    initTheme();
    checkAuth();
    setupEventListeners();
  }

  // Check if user is already authenticated
  function checkAuth() {
    const auth = localStorage.getItem(AUTH_KEY);
    if (auth) {
      try {
        const userData = JSON.parse(auth);
        if (userData.username && userData.timestamp) {
          // Check if session is still valid (24 hours)
          const now = Date.now();
          const sessionAge = now - userData.timestamp;
          const maxSessionAge = 24 * 60 * 60 * 1000; // 24 hours
          
          if (sessionAge < maxSessionAge) {
            // Valid session, redirect to main app
            window.location.href = 'index.html';
            return;
          } else {
            // Expired session, clear it
            localStorage.removeItem(AUTH_KEY);
          }
        }
      } catch (e) {
        localStorage.removeItem(AUTH_KEY);
      }
    }
  }

  // Initialize theme
  function initTheme() {
    document.documentElement.setAttribute('data-theme', ui.theme);
    updateThemeIcons();
  }

  function toggleTheme() {
    ui.theme = ui.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(THEME_KEY, ui.theme);
    initTheme();
  }

  function updateThemeIcons() {
    const icon = ui.theme === 'dark' ? '🌙' : '☀️';
    if (els.themeIcon) els.themeIcon.textContent = icon;
    if (els.themeIconReg) els.themeIconReg.textContent = icon;
  }

  // Form switching
  function showRegister() {
    els.loginCard.style.display = 'none';
    els.registerCard.style.display = 'block';
    ui.currentForm = 'register';
  }

  function showLogin() {
    els.registerCard.style.display = 'none';
    els.loginCard.style.display = 'block';
    ui.currentForm = 'login';
  }

  // Form validation
  function validateLoginForm() {
    const username = els.username.value.trim();
    const password = els.password.value.trim();
    
    if (!username || !password) {
      showError('Please fill in all fields');
      return false;
    }
    
    return true;
  }

  function validateRegisterForm() {
    const username = els.regUsername.value.trim();
    const email = els.regEmail.value.trim();
    const password = els.regPassword.value;
    const confirmPassword = els.confirmPassword.value;
    
    if (!username || !email || !password || !confirmPassword) {
      showError('Please fill in all fields');
      return false;
    }
    
    if (password.length < 6) {
      showError('Password must be at least 6 characters long');
      return false;
    }
    
    if (password !== confirmPassword) {
      showError('Passwords do not match');
      return false;
    }
    
    if (demoUsers.some(user => user.username === username)) {
      showError('Username already exists');
      return false;
    }
    
    if (demoUsers.some(user => user.email === email)) {
      showError('Email already exists');
      return false;
    }
    
    return true;
  }

  // Authentication
  function authenticateUser(username, password) {
    const user = demoUsers.find(u => 
      u.username === username && u.password === password
    );
    
    if (user) {
      // Store authentication data
      const authData = {
        username: user.username,
        email: user.email,
        timestamp: Date.now()
      };
      localStorage.setItem(AUTH_KEY, JSON.stringify(authData));
      
      // Redirect to main app
      window.location.href = 'index.html';
    } else {
      showError('Invalid username or password');
    }
  }

  function registerUser(username, email, password) {
    // In a real app, this would be sent to a server
    const newUser = { username, email, password };
    demoUsers.push(newUser);
    
    showSuccess('Account created successfully! Please sign in.');
    
    // Switch back to login form
    setTimeout(() => {
      showLogin();
      els.username.value = username;
      els.password.focus();
    }, 2000);
  }

  // UI helpers
  function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
      color: var(--danger);
      font-size: 14px;
      margin-top: 8px;
      text-align: center;
      padding: 8px;
      background: rgba(239, 68, 68, 0.1);
      border-radius: 8px;
      border: 1px solid rgba(239, 68, 68, 0.2);
    `;
    
    // Remove any existing error messages
    document.querySelectorAll('.error-message').forEach(el => el.remove());
    
    // Add error message to current form
    if (ui.currentForm === 'login') {
      els.loginForm.appendChild(errorDiv);
    } else {
      els.registerForm.appendChild(errorDiv);
    }
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
      if (errorDiv.parentNode) {
        errorDiv.remove();
      }
    }, 5000);
  }

  function showSuccess(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = message;
    successDiv.style.cssText = `
      color: var(--ok);
      font-size: 14px;
      margin-top: 8px;
      text-align: center;
      padding: 8px;
      background: rgba(34, 197, 94, 0.1);
      border-radius: 8px;
      border: 1px solid rgba(34, 197, 94, 0.2);
    `;
    
    // Remove any existing success messages
    document.querySelectorAll('.success-message').forEach(el => el.remove());
    
    // Add success message to current form
    if (ui.currentForm === 'login') {
      els.loginForm.appendChild(successDiv);
    } else {
      els.registerForm.appendChild(successDiv);
    }
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
      if (successDiv.parentNode) {
        successDiv.remove();
      }
    }, 5000);
  }

  function setLoading(loading) {
    const btn = ui.currentForm === 'login' ? 
      els.loginForm.querySelector('.login-btn') : 
      els.registerForm.querySelector('.login-btn');
    
    if (loading) {
      btn.classList.add('loading');
      btn.textContent = ui.currentForm === 'login' ? 'Signing In...' : 'Creating Account...';
    } else {
      btn.classList.remove('loading');
      btn.textContent = ui.currentForm === 'login' ? 'Sign In' : 'Create Account';
    }
  }

  // Event handlers
  function handleLogin(e) {
    e.preventDefault();
    
    if (!validateLoginForm()) return;
    
    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const username = els.username.value.trim();
      const password = els.password.value;
      
      authenticateUser(username, password);
      setLoading(false);
    }, 1000);
  }

  function handleRegister(e) {
    e.preventDefault();
    
    if (!validateRegisterForm()) return;
    
    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const username = els.regUsername.value.trim();
      const email = els.regEmail.value.trim();
      const password = els.regPassword.value;
      
      registerUser(username, email, password);
      setLoading(false);
    }, 1000);
  }

  // Setup event listeners
  function setupEventListeners() {
    els.loginForm.addEventListener('submit', handleLogin);
    els.registerForm.addEventListener('submit', handleRegister);
    els.showRegister.addEventListener('click', (e) => {
      e.preventDefault();
      showRegister();
    });
    els.showLogin.addEventListener('click', (e) => {
      e.preventDefault();
      showLogin();
    });
    els.themeToggle.addEventListener('click', toggleTheme);
    els.themeToggleReg.addEventListener('click', toggleTheme);
    
    // Enter key navigation
    els.username.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') els.password.focus();
    });
    
    els.password.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') els.loginForm.requestSubmit();
    });
    
    els.regUsername.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') els.regEmail.focus();
    });
    
    els.regEmail.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') els.regPassword.focus();
    });
    
    els.regPassword.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') els.confirmPassword.focus();
    });
    
    els.confirmPassword.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') els.registerForm.requestSubmit();
    });
  }

  // Initialize the app
  init();
})();
