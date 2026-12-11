const USERS_KEY = "techpoint_users";
const CURRENT_USER_KEY = "techpoint_current_user";
function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function registerUser(name, email, password) {
  const users = getUsers();
  const exists = users.find((user) => user.email === email);

  if (exists) {
    return false;
  }

  users.push({
    id: Date.now(),
    name: name,
    email: email,
    password: password,
    registeredAt: new Date().toISOString(),
    lastLogin: null,
  });
  saveUsers(users);
  return true;
}

function loginUser(email, password) {
  const users = getUsers();
  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    return false;
  }

  user.lastLogin = new Date().toISOString();
  saveUsers(users);
  localStorage.setItem(CURRENT_USER_KEY, user.id);
  return true;
}

function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

function getCurrentUser() {
  const id = Number(localStorage.getItem(CURRENT_USER_KEY));
  return getUsers().find((user) => user.id === id);
}


function updateAuthLink() {
  const link = document.querySelector("#auth-link");
  const user = getCurrentUser();

  if (user) {
    link.textContent = "Аккаунт";
    link.href = "account.html";
  }
}

updateAuthLink();