

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const authStatusCard = document.getElementById('loggedInStatusCard');
  const authFormsWrapper = document.getElementById('authFormsWrapper');

  if (!loginForm || !signupForm) return;

  const USERS_KEY = 'safar_users';
  const SESSION_KEY = 'safar_current_user';

  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function setSession(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }

  function renderSessionView() {
    const user = SafarApp.getCurrentUser();
    if (user && authStatusCard && authFormsWrapper) {
      authFormsWrapper.classList.add('d-none');
      authStatusCard.classList.remove('d-none');
      document.getElementById('activeUserName').textContent = user.name;
      document.getElementById('activeUserEmail').textContent = user.email;
    } else if (authStatusCard && authFormsWrapper) {
      authFormsWrapper.classList.remove('d-none');
      authStatusCard.classList.add('d-none');
    }
  }

  document.getElementById('logoutBtn')?.addEventListener('click', () => {
    localStorage.removeItem(SESSION_KEY);
    window.location.reload();
  });

  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim().toLowerCase();
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirmPassword').value;
    const feedback = document.getElementById('signupFeedback');

    if (name.length < 3) {
      feedback.innerHTML = `<div class="alert alert-danger">Full name must be at least 3 characters.</div>`;
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      feedback.innerHTML = `<div class="alert alert-danger">Please enter a valid email address.</div>`;
      return;
    }
    if (password.length < 6) {
      feedback.innerHTML = `<div class="alert alert-danger">Password must be at least 6 characters long.</div>`;
      return;
    }
    if (password !== confirm) {
      feedback.innerHTML = `<div class="alert alert-danger">Passwords do not match.</div>`;
      return;
    }

    const users = getUsers();
    if (users.some((u) => u.email === email)) {
      feedback.innerHTML = `<div class="alert alert-warning">An account with this email already exists. Please log in.</div>`;
      return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    saveUsers(users);
    setSession({ name, email });

    feedback.innerHTML = `<div class="alert alert-success">Account created! Welcome to Safar Tours, ${SafarApp.escapeHtml(name)}.</div>`;
    setTimeout(() => window.location.reload(), 650);
  });

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    const feedback = document.getElementById('loginFeedback');

    const users = getUsers();
    const matched = users.find((u) => u.email === email && u.password === password);

    if (!matched) {
      feedback.innerHTML = `<div class="alert alert-danger">Invalid email or password. If you haven't signed up yet, switch to the Sign Up tab.</div>`;
      return;
    }

    setSession({ name: matched.name, email: matched.email });
    feedback.innerHTML = `<div class="alert alert-success">Login successful! Redirecting...</div>`;
    setTimeout(() => window.location.reload(), 550);
  });

  renderSessionView();
});