// =====================================================
// CEMDOE · Utilidades compartidas
// =====================================================

export const SESSION_KEY = "cemdoe_session"; // misma clave que usa el guard del <head> en el Home
export const LOGIN_PAGE = "Cemdoe_Sesion.html";
export const HOME_PAGE = "DrHouse.html";

// Guarda la sesión en localStorage (recordar) o sessionStorage (solo esta pestaña)
export function saveSession(user, remember) {
  const data = JSON.stringify({
    uid: user.uid,
    email: user.email,
    name: user.displayName || ""
  });
  const keep = remember ? localStorage : sessionStorage;
  const other = remember ? sessionStorage : localStorage;
  other.removeItem(SESSION_KEY);
  keep.setItem(SESSION_KEY, data);
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
}

// Traduce los códigos de error de Firebase a mensajes para el paciente
export function authErrorMessage(code) {
  const messages = {
    "auth/invalid-credential": "Correo/usuario o contraseña incorrectos.",
    "auth/user-not-found": "Correo/usuario o contraseña incorrectos.",
    "auth/wrong-password": "Correo/usuario o contraseña incorrectos.",
    "auth/invalid-email": "El correo electrónico no es válido.",
    "auth/user-disabled": "Esta cuenta está deshabilitada.",
    "auth/too-many-requests": "Demasiados intentos. Espera unos minutos e inténtalo de nuevo.",
    "auth/network-request-failed": "Sin conexión. Revisa tu internet e inténtalo de nuevo.",
    "auth/email-already-in-use": "Ya existe una cuenta con ese correo.",
    "auth/weak-password": "La contraseña es muy débil (mínimo 8 caracteres).",
    "app/username-taken": "Ese nombre de usuario ya está en uso."
  };
  return messages[code] || "Ocurrió un error inesperado. Inténtalo de nuevo.";
}