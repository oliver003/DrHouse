import { DOCTORES, ESPECIALIDADES, iniciales } from "./Doctores.js";

const chips = document.getElementById("chips");
const grid = document.getElementById("grid");

function pintar(filtro) {
  grid.replaceChildren();
  DOCTORES.filter((d) => !filtro || d.esp === filtro).forEach((d) => {
    const card = document.createElement("article");
    card.className = "pg-doctor";
    const av = Object.assign(document.createElement("div"), { className: "pg-avatar", textContent: iniciales(d.nombre) });
    const h3 = Object.assign(document.createElement("h3"), { textContent: d.nombre });
    const esp = Object.assign(document.createElement("p"), { className: "pg-esp", textContent: d.esp });
    const exp = Object.assign(document.createElement("p"), { className: "pg-exp", textContent: d.exp });
    const desc = Object.assign(document.createElement("p"), { textContent: d.desc });
    const a = Object.assign(document.createElement("a"), { className: "boton-secundario", href: `agenda.html?doctor=${d.id}`, textContent: "Agendar cita" });
    card.append(av, h3, esp, exp, desc, a);
    grid.append(card);
  });
}

["Todos", ...ESPECIALIDADES].forEach((e, i) => {
  const b = Object.assign(document.createElement("button"), { type: "button", className: "pg-chip" + (i ? "" : " on"), textContent: e });
  b.addEventListener("click", () => {
    chips.querySelectorAll(".pg-chip").forEach((c) => c.classList.toggle("on", c === b));
    pintar(i ? e : "");
  });
  chips.append(b);
});
const inicial = new URLSearchParams(location.search).get("esp");
if (ESPECIALIDADES.includes(inicial)) [...chips.children].find((c) => c.textContent === inicial).click();
else pintar("");