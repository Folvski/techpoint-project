document.querySelector("#register-form").addEventListener("submit", async(event) => {
  event.preventDefault();
  const name = document.querySelector("#reg-name").value.trim();
  const email = document.querySelector("#reg-email").value.trim();
  const password = document.querySelector("#reg-password").value;

  const ok = await registerUser(name, email, password);

  if (!ok) {
    document.querySelector("#reg-error").textContent = "Пользователь с таким email уже существует";
    return;}
  window.location.href = "login.html";
});