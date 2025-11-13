const menuIcon = document.querySelector('#menu-icon');
const navBar = document.querySelector('.navlist');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navBar.classList.toggle('open');
}

const sr = ScrollReveal({
    distance: '60px',
    duration: 2000,
    delay: 450,
    reset: true
})

sr.reveal('.hero-text', { dilay: 200, origin: 'top' });
sr.reveal('.hero-img', { dilay: 450, origin: 'top' });
sr.reveal('.icons', { dilay: 500, origin: 'left' });
sr.reveal('.scroll-down', { dilay: 450, origin: 'right'});