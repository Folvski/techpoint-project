document.querySelector("#login-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.querySelector("#login-email").value.trim();
  const password = document.querySelector("#login-password").value;

  const ok = loginUser(email, password);
  if (!ok) {
    document.querySelector("#login-error").textContent = "неверный email или пароль";
    return;}
  window.location.href = "index.html";
});