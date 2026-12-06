import { onAuthStateChanged, signOut, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { doc, getDoc, collection, getDocs, query, where } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { auth, db } from "./firebase-config.js";
import { clearSession, LOGIN_PAGE } from "./utils.js";

const $ = (id) => document.getElementById(id);
const fecha = (d, o) => d.toLocaleDateString("es-DO", o);

function aviso(texto, ok = false) {
  $("msg").textContent = texto; $("msg").hidden = !texto;
  $("msg").className = "pg-msg" + (ok ? " ok" : "");
}

onAuthStateChanged(auth, async (user) => {
  if (!user) return; // home.js se encarga de redirigir al login

  const nombre = user.displayName || user.email;
  $("p-nombre").textContent = nombre;
  $("p-correo").textContent = user.email;
  $("p-avatar").textContent = nombre.replace(/^(Dr\.|Dra\.)\s*/, "").split(" ").slice(0, 2).map((p) => p[0]).join("").toUpperCase();
  $("p-rol").textContent = "Paciente";
  if (user.metadata?.creationTime) $("p-desde").textContent = fecha(new Date(user.metadata.creationTime), { day: "numeric", month: "long", year: "numeric" });

  try {
    const snap = await getDoc(doc(db, "users", user.uid));
    if (snap.exists()) {
      const d = snap.data();
      if (d.name) { $("p-nombre").textContent = d.name; }
      $("p-usuario").textContent = d.username ? "@" + d.username : "—";
    }
  } catch (err) { console.error(err); }

  // Próximas citas (de hoy en adelante)
  const ul = $("p-citas");
  try {
    const hoy = new Date().toISOString().slice(0, 10);
    const res = await getDocs(query(collection(db, "citas"), where("uid", "==", user.uid)));
    const citas = res.docs.map((s) => s.data()).filter((c) => c.fecha >= hoy)
      .sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora)).slice(0, 5);
    if (!citas.length) { ul.append(Object.assign(document.createElement("li"), { className: "pg-vacio", textContent: "No tienes citas próximas." })); return; }
    citas.forEach((c) => {
      const li = Object.assign(document.createElement("li"), { className: "pg-cita" });
      const info = document.createElement("div");
      info.append(Object.assign(document.createElement("strong"), { textContent: c.doctor }),
        Object.assign(document.createElement("span"), { textContent: `${c.esp} · ${fecha(new Date(c.fecha + "T00:00"), { weekday: "short", day: "numeric", month: "short" })} · ${c.hora}` }));
      li.append(info); ul.append(li);
    });
  } catch (err) {
    console.error(err);
    ul.append(Object.assign(document.createElement("li"), { className: "pg-vacio", textContent: "No se pudieron cargar tus citas." }));
  }
});

$("btn-clave").addEventListener("click", async () => {
  const b = $("btn-clave"); b.disabled = true;
  try {
    await sendPasswordResetEmail(auth, auth.currentUser.email);
    aviso("Te enviamos un correo para cambiar tu contraseña. Revisa también la carpeta de spam.", true);
  } catch (err) { console.error(err); aviso("No se pudo enviar el correo. Inténtalo más tarde."); }
  b.disabled = false;
});

$("btn-salir").addEventListener("click", async () => {
  await signOut(auth); clearSession(); location.replace(LOGIN_PAGE);
});