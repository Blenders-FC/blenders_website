// Ejemplo de interactividad: mostrar alerta al hacer clic en "Get in Touch"
document.querySelector('a[href="#contact"]').addEventListener('click', function (e) {
    e.preventDefault();
    alert('Thank you for your interest! Contact us at blendersfc@example.com.');
});
