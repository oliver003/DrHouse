// =====================================================
// CEMDOE · Vista: Registro (Registrese.html)
// =====================================================

import {
  createUserWithEmailAndPassword,
  updateProfile,
  signOut
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  doc,
  runTransaction,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

import { auth, db } from "./firebase_config.js";
import { clearSession, authErrorMessage, LOGIN_PAGE } from "./utils.js";

const form = document.querySelector('[data-form="register"]');
const msg = document.getElementById("msg");
const submitBtn = form.querySelector(".btn");
const passInput = form.elements["password"];
const toggleBtn = form.querySelector(".toggle-pass");

function showMessage(text, ok = false) {
  msg.textContent = text;
  msg.hidden = !text;
  // Verde si es éxito, y los colores originales del CSS si es error
  msg.style.background = ok ? "#e6f4ea" : "";
  msg.style.color = ok ? "#1a6e3a" : "";
  if (text) msg.scrollIntoView({ behavior: "smooth", block: "center" });
}

// ---------- Mostrar / ocultar contraseña ----------
toggleBtn.addEventListener("click", () => {
  const show = passInput.type === "password";
  passInput.type = show ? "text" : "password";
  toggleBtn.setAttribute("aria-label", show ? "Ocultar contraseña" : "Mostrar contraseña");
});

// ---------- Validación ----------
function validate({ name, email, username, password, confirm }) {
  if (!name || !email || !username || !password || !confirm) return "Completa todos los campos.";
  if (!/^\S+@\S+\.\S+$/.test(email)) return "Ingresa un correo electrónico válido.";
  if (!/^[a-z0-9_.]{3,20}$/.test(username))
    return "El usuario debe tener 3-20 caracteres: letras, números, punto o guion bajo.";
  if (password.length < 8) return "La contraseña debe tener al menos 8 caracteres.";
  if (password !== confirm) return "Las contraseñas no coinciden.";
  return "";
}

// ---------- Enviar formulario ----------
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  showMessage("");

  const data = {
    name: form.elements["name"].value.trim(),
    email: form.elements["email"].value.trim().toLowerCase(),
    username: form.elements["username"].value.trim().toLowerCase(),
    password: form.elements["password"].value,
    confirm: form.elements["confirm"].value
  };

  const error = validate(data);
  if (error) {
    showMessage(error);
    return;
  }

  submitBtn.disabled = true;

  try {
    // 1) Crear la cuenta en Firebase Authentication
    const { user } = await createUserWithEmailAndPassword(auth, data.email, data.password);

    // 2) Guardar perfil en Firestore y reservar el nombre de usuario (atómico)
    try {
      await runTransaction(db, async (tx) => {
        const usernameRef = doc(db, "usernames", data.username);
        if ((await tx.get(usernameRef)).exists()) throw new Error("username-taken");

        tx.set(usernameRef, { uid: user.uid, email: data.email });
        tx.set(doc(db, "users", user.uid), {
          name: data.name,
          email: data.email,
          username: data.username,
          role: "paciente",
          createdAt: serverTimestamp()
        });
      });
    } catch (err) {
      // Si falla, deshacemos la cuenta recién creada para no dejarla a medias
      await user.delete().catch(() => {});
      throw err.message === "username-taken" ? { code: "app/username-taken" } : err;
    }

    // 3) Nombre visible
    await updateProfile(user, { displayName: data.name });

    // 4) Cerrar la sesión que Firebase abre automáticamente al crear la cuenta:
    //    el paciente debe iniciar sesión manualmente con su correo y contraseña
    await signOut(auth);
    clearSession();

    showMessage("¡Cuenta creada con éxito! Ahora inicia sesión con tu correo y contraseña.", true);
    form.reset();
    setTimeout(() => { location.href = LOGIN_PAGE; }, 2000);
  } catch (err) {
    console.error(err);
    showMessage(authErrorMessage(err.code));
    submitBtn.disabled = false;
  }
});