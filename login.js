// =====================================================
// CEMDOE · Vista: Inicio de sesión (Cemdoe_Sesion.html)
// =====================================================

import {
  signInWithEmailAndPassword,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

import { auth, db } from "./firebase_config.js";
import { saveSession, authErrorMessage, HOME_PAGE } from "./utils.js";

const form = document.querySelector(".login-form");
const emailInput = document.getElementById("email");
const passInput = document.getElementById("password");
const remember = document.getElementById("remember");
const submitBtn = form.querySelector(".btn-login");
const toggleBtn = document.getElementById("toggle-password");

// ---------- Mensaje de error (se crea solo, no hay que tocar el HTML) ----------
const msg = document.createElement("p");
msg.setAttribute("role", "alert");
msg.hidden = true;
msg.style.cssText =
  "margin:0 0 16px;padding:12px 16px;border-radius:12px;background:#fbeaea;color:#a63d3d;font-size:15px;";
form.prepend(msg);

function showMessage(text) {
  msg.textContent = text;
  msg.hidden = !text;
}

// ---------- Mostrar / ocultar contraseña ----------
toggleBtn.addEventListener("click", () => {
  const show = passInput.type === "password";
  passInput.type = show ? "text" : "password";
  toggleBtn.setAttribute("aria-label", show ? "Ocultar contraseña" : "Mostrar contraseña");
  toggleBtn.setAttribute("aria-pressed", String(show));
  toggleBtn.classList.toggle("is-visible", show); // úsala en el CSS para alternar icon-eye / icon-eye-off
});

// ---------- Si ya hay sesión activa, ir directo al Home ----------
//auth.authStateReady().then(() => {
  //if (auth.currentUser) {
    //saveSession(auth.currentUser, localStorage.getItem("cemdoe_session") !== null);
    //location.replace(HOME_PAGE);
 // }
//});

// ---------- Enviar formulario ----------
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  showMessage("");

  const identifier = emailInput.value.trim();
  const password = passInput.value;
  if (!identifier || !password) {
    showMessage("Completa todos los campos.");
    return;
  }

  submitBtn.disabled = true;

  try {
    // Si escribió un usuario (sin @), buscamos su correo en Firestore
    let email = identifier;
    if (!identifier.includes("@")) {
      const snap = await getDoc(doc(db, "usernames", identifier.toLowerCase()));
      if (!snap.exists()) throw { code: "auth/user-not-found" };
      email = snap.data().email;
    }

    // "Mantener sesión iniciada" => persistencia local; si no, solo la pestaña actual
    await setPersistence(
      auth,
      remember.checked ? browserLocalPersistence : browserSessionPersistence
    );

    const cred = await signInWithEmailAndPassword(auth, email, password);
    saveSession(cred.user, remember.checked);
    location.href = HOME_PAGE;
  } catch (err) {
    console.error(err);
    showMessage(authErrorMessage(err.code));
    submitBtn.disabled = false;
  }
});