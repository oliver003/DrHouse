import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { collection, doc, setDoc, getDocs, deleteDoc, query, where, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { auth, db } from "./firebase_config.js";
import { DOCTORES, ESPECIALIDADES } from "./Doctores.js";

const $ = (id) => document.getElementById(id);
const HORAS = ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00", "16:00"];
let uid = null;

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const largo = (f) => new Date(f + "T00:00").toLocaleDateString("es-DO", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

function aviso(texto, ok = false) {
  const m = $("msg");
  m.textContent = texto; m.hidden = !texto;
  m.className = "pg-msg" + (ok ? " ok" : "");
}

// ---- Selects dependientes: especialidad -> médico, fecha -> horas ----
ESPECIALIDADES.forEach((e) => $("esp").add(new Option(e, e)));

function horasDe(fecha) {
  const f = new Date(fecha + "T00:00"), ahora = new Date();
  if (f.getDay() === 0) return [];
  return HORAS.filter((h) => f.getDay() !== 6 || h <= "11:00")
    .filter((h) => fecha !== iso(ahora) || h > ahora.toTimeString().slice(0, 5));
}
function primerDia() { // primer día con horarios libres (si hoy ya no hay, empieza mañana)
  const d = new Date();
  while (!horasDe(iso(d)).length) d.setDate(d.getDate() + 1);
  return iso(d);
}
$("fecha").min = primerDia();

function cargarMedicos(sel) {
  $("medico").length = 1;
  DOCTORES.filter((d) => d.esp === $("esp").value).forEach((d) => $("medico").add(new Option(d.nombre, d.id)));
  $("medico").options[0].text = $("esp").value ? "Selecciona un médico" : "Primero elige una especialidad";
  if (sel) $("medico").value = sel;
}
function cargarHoras() {
  $("hora").length = 1;
  const fecha = $("fecha").value;
  $("hora").options[0].text = fecha ? "Selecciona una hora" : "Primero elige una fecha";
  if (!fecha) return;
  const hs = horasDe(fecha);
  if (!hs.length) {
    aviso(new Date(fecha + "T00:00").getDay() === 0 ? "No hay consultas los domingos. Elige otra fecha." : "Ya no quedan horarios ese día. Elige otra fecha.");
    return;
  }
  aviso("");
  hs.forEach((h) => $("hora").add(new Option(h, h)));
}
$("esp").addEventListener("change", () => cargarMedicos());
$("fecha").addEventListener("change", cargarHoras);
cargarMedicos(); cargarHoras();

const params = new URLSearchParams(location.search);
const pre = DOCTORES.find((d) => d.id === params.get("doctor"));
if (pre) { $("esp").value = pre.esp; cargarMedicos(pre.id); }
else if (ESPECIALIDADES.includes(params.get("esp"))) { $("esp").value = params.get("esp"); cargarMedicos(); }

// ---- Reservar ----
$("form-cita").addEventListener("submit", async (e) => {
  e.preventDefault();
  const d = DOCTORES.find((x) => x.id === $("medico").value);
  const fecha = $("fecha").value, hora = $("hora").value;
  if (!uid) return aviso("Tu sesión aún no está lista. Espera un momento e inténtalo de nuevo.");
  if (!d || !fecha || !hora) return aviso("Elige especialidad, médico, fecha y hora.");

  $("reservar").disabled = true;
  try {
    // ID fijo por médico+fecha+hora: si alguien ya reservó ese horario, Firestore lo rechaza.
    await setDoc(doc(db, "citas", `${d.id}_${fecha}_${hora.replace(":", "")}`), {
      uid, doctorId: d.id, doctor: d.nombre, esp: d.esp, fecha, hora,
      motivo: $("motivo").value.trim().slice(0, 300), estado: "pendiente", creadaEn: serverTimestamp()
    });
    aviso("¡Cita agendada! La verás en «Mis citas».", true);
    $("form-cita").reset(); cargarMedicos(); cargarHoras();
    listar();
  } catch (err) {
    console.error(err);
    aviso(err.code === "permission-denied" ? "Ese horario ya está reservado. Elige otro." : "No se pudo agendar. Inténtalo de nuevo.");
  }
  $("reservar").disabled = false;
});

// ---- Mis citas ----
async function listar() {
  let snap;
  try { snap = await getDocs(query(collection(db, "citas"), where("uid", "==", uid))); }
  catch (err) { console.error(err); aviso("No se pudieron cargar tus citas. Revisa las reglas de Firestore para «citas»."); return; }
  const citas = snap.docs.map((s) => ({ id: s.id, ...s.data() })).sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));
  const ul = $("lista");
  ul.replaceChildren();
  if (!citas.length) { ul.append(Object.assign(document.createElement("li"), { className: "pg-vacio", textContent: "Aún no tienes citas. Agenda la primera con el formulario." })); return; }
  citas.forEach((c) => {
    const li = Object.assign(document.createElement("li"), { className: "pg-cita" });
    const info = document.createElement("div");
    info.append(Object.assign(document.createElement("strong"), { textContent: c.doctor }),
      Object.assign(document.createElement("span"), { textContent: `${c.esp} · ${largo(c.fecha)} · ${c.hora}` }));
    const b = Object.assign(document.createElement("button"), { type: "button", textContent: "Cancelar" });
    b.addEventListener("click", async () => {
      if (!confirm("¿Cancelar esta cita?")) return;
      await deleteDoc(doc(db, "citas", c.id));
      listar();
    });
    li.append(info, b);
    ul.append(li);
  });
}

onAuthStateChanged(auth, (u) => { if (u) { uid = u.uid; listar(); } });