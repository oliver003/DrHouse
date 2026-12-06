// Inyecta el encabezado y el pie de página (mismo diseño del Home) en las vistas internas.
const page = location.pathname.split("/").pop() || "index.html";
const links = [["DrHouse.html", "Home"], ["agenda.html", "Agenda de citas"], ["especialistas.html", "Perfil del especialista"]];
const redes = [["instagram", "https://www.instagram.com/cemdoe/"], ["facebook", "https://www.facebook.com/"],
  ["x-twitter", "https://x.com/"], ["youtube", "https://www.youtube.com/"], ["linkedin", "https://www.linkedin.com/company/cemdoe/"]];

const header = `<header><nav class="navbar">
<div class="logo"><a href="index.html"><span class="logo-icono"><i class="fa-solid fa-plus"></i></span><span class="logo-texto">CEMDOE</span></a></div>
<div class="menu"><ul>${links.map(([h, t]) => `<li><a href="${h}"${h === page ? ' class="activo"' : ""}>${t}</a></li>`).join("")}</ul></div>
<div class="perfil-usuario"><a href="perfil.html"><i class="fa-solid fa-circle-user fa-2x"></i></a><i class="fa-solid fa-chevron-down"></i></div>
</nav></header>`;

const footer = `<footer id="contacto"><div class="footer-contenido">
<div class="footer-informacion"><h2>Contáctanos</h2><p>Estamos disponibles para resolver tus dudas y brindarte la mejor atención.</p></div>
<div class="footer-servicio"><h3><i class="fa-solid fa-phone"></i> Servicio al cliente</h3>
<p><a href="tel:+18097410000">(809) 741-0000</a></p>
<p>Lunes a viernes:<br>7:00 a.m. - 7:00 p.m.</p><p>Sábados:<br>7:00 a.m. - 1:00 p.m.</p>
<p><i class="fa-solid fa-envelope"></i> <a href="mailto:info@cemdoe.com">info@cemdoe.com</a></p></div>
<div class="footer-redes"><h3>Síguenos en nuestras redes</h3><div class="redes-iconos">
${redes.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener noreferrer" aria-label="${n}"><i class="fa-brands fa-${n}"></i></a>`).join("")}
</div><p class="frase-footer">Tu salud,<br>nuestra prioridad <i class="fa-solid fa-heart"></i></p></div>
</div><div class="footer-inferior">
<div class="footer-logo"><a href="index.html"><i class="fa-solid fa-plus"></i> <strong>CEMDOE</strong></a></div>
<div class="copyright"><p>&copy; 2026 CEMDOE. Todos los derechos reservados.</p></div></div></footer>`;

document.body.insertAdjacentHTML("afterbegin", header);
document.body.insertAdjacentHTML("beforeend", footer);