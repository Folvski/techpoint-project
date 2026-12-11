const { response } = require("express");

const USERS_KEY = "techpoint_users";
const CURRENT_USER_KEY = "techpoint_current_user";
function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

async function registerUser(name, email, password) {
  const responce = await fetch("/api/register",{
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });
  return response.ok;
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