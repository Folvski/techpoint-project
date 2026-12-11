document.querySelector("#login-form").addEventListener("submit",async (event) => {
  event.preventDefault();

  const email = document.querySelector("#login-email").value.trim();
  const password = document.querySelector("#login-password").value;

  const ok = await loginUser(email, password);
  if (!ok) {
    document.querySelector("#login-error").textContent = "неверный email или пароль";
    return;}
  window.location.href = "index.html";
});