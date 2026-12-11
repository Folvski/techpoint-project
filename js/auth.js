async function registerUser(name, email, password) {
  const responce = await fetch("/api/register",{
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });
  return responce.ok;
}

const CURRENT_USER_KEY = "techpoint_user";

async function loginUser(email, password) {
  const responce = await fetch("/api/login",{
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!responce.ok) {
    return false;
  }
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(await responce.json()));
  return true;
}

function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
}


function updateAuthLink() {
  const link = document.querySelector("#auth-link");
  const user = getCurrentUser();

  if (user) {
    link.textContent = "Выйти (" + user.name + ")";
    link.href = "#";
    link.addEventListener("click", (event) => {
      event.preventDefault();
      logoutUser();
      location.reload();
      });
  }
}

updateAuthLink();