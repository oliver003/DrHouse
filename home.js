// =====================================================
// CEMDOE · Vista: Home (index.html)
// Protege la página y agrega el menú de usuario con "Cerrar sesión"
// =====================================================

import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

import { auth } from "./firebase_config.js";
import { clearSession, LOGIN_PAGE } from "./utils.js";

onAuthStateChanged(auth, (user) => {
  // Sin usuario real en Firebase: limpiar la marca local y volver al login
  if (!user) {
    clearSession();
    location.replace(LOGIN_PAGE);
    return;
  }
  buildUserMenu(user);
});

function buildUserMenu(user) {
  const container = document.querySelector(".perfil-usuario");
  const chevron = container?.querySelector(".fa-chevron-down");
  if (!container || !chevron || container.querySelector(".user-menu")) return;

  container.style.position = "relative";
  chevron.style.cursor = "pointer";

  const menu = document.createElement("div");
  menu.className = "user-menu";
  menu.hidden = true;
  menu.style.cssText =
    "position:absolute;top:calc(100% + 10px);right:0;min-width:220px;padding:14px;" +
    "background:#fff;border:1px solid #e3ebeb;border-radius:12px;" +
    "box-shadow:0 8px 24px rgba(15,79,79,.15);z-index:100;font-size:15px;";

  const who = document.createElement("p");
  who.style.cssText = "margin:0 0 10px;color:#0f4f4f;font-weight:500;word-break:break-word;";
  who.textContent = user.displayName || user.email; // textContent evita inyectar HTML

  const logout = document.createElement("button");
  logout.type = "button";
  logout.textContent = "Cerrar sesión";
  logout.style.cssText =
    "width:100%;padding:10px;border:0;border-radius:8px;background:#1a6e6e;color:#fff;" +
    "font:inherit;cursor:pointer;";

  logout.addEventListener("click", async () => {
    logout.disabled = true;
    await signOut(auth);
    clearSession();
    location.replace(LOGIN_PAGE);
  });

  menu.append(who, logout);
  container.append(menu);

  chevron.addEventListener("click", (e) => {
    e.stopPropagation();
    menu.hidden = !menu.hidden;
  });
  document.addEventListener("click", (e) => {
    if (!container.contains(e.target)) menu.hidden = true;
  });
}