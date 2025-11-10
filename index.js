const menu = document.querySelector('#mobile-menu');
const menuItems = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
let isMenuActive = false;

menu.addEventListener('click', function(){
    menu.classList.toggle('is-active');
    menuItems.classList.toggle('active');
    isMenuActive = menu.classList.contains('is-active');
    if (isMenuActive) {
        menuItems.style.animation = 'dropdown .3s ease-in-out forwards';
    } 
})