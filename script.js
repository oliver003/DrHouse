/* Mostrar / ocultar contraseña */
(function () {
    const input  = document.getElementById('password');
    const toggle = document.getElementById('toggle-password');
    if (!input || !toggle) return;

    toggle.addEventListener('click', function () {
        const mostrar = input.type === 'password';
        input.type = mostrar ? 'text' : 'password';
        toggle.classList.toggle('is-visible', mostrar);
        toggle.setAttribute('aria-label', mostrar ? 'Ocultar contraseña' : 'Mostrar contraseña');
        input.focus();
    });
})();
