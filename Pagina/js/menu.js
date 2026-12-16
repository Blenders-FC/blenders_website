// Seleccionar elementos del DOM
const openMenu = document.querySelector('.nav__open'); // Ícono para abrir el menú
const closeMenu = document.querySelector('.nav__close'); // Ícono para cerrar el menú
const navMenu = document.querySelector('.nav__link--menu'); // Menú desplegable

// Función para abrir el menú
openMenu.addEventListener('click', () => {
    navMenu.classList.add('nav__link--active');
});

// Función para cerrar el menú
closeMenu.addEventListener('click', () => {
    navMenu.classList.remove('nav__link--active');
});
