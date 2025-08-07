import init, { hash_argon2, verificar_argon2 } from "./pkg/cubo.js";

async function main() {
  await init();

  const result = document.getElementById("result");

  const registerForm = document.getElementById("register-form");
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("reg-username").value.trim();
    const password = document.getElementById("reg-password").value;

    if (!username || !password) {
      result.textContent = "❌ Por favor, completa todos los campos.";
      return;
    }

    const hash = hash_argon2(password);
    localStorage.setItem(`user:${username}`, hash);
    result.textContent = `✅ Usuario "${username}" registrado correctamente.\nHash: ${hash}`;
  });

  const loginForm = document.getElementById("login-form");
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value;

    if (!username || !password) {
      result.textContent = "❌ Por favor, completa todos los campos.";
      return;
    }
    const storedHash = localStorage.getItem(`user:${username}`);
    if (!storedHash) {
      result.textContent = `❌ Usuario "${username}" no encontrado.`;
      return;
    }

    const valid = verificar_argon2(password, storedHash);
    result.textContent = valid
      ? `✅ Login exitoso como "${username}".`
      : `❌ Contraseña incorrecta para "${username}".`;
  });
}

main();
