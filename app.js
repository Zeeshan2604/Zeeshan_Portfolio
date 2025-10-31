/* -------------------  app.js  ------------------- */
const hamburger = document.querySelector('.hamburger');
const navList   = document.querySelector('.nav-list ul');
const links     = document.querySelectorAll('.nav-list ul li a');
const dropdowns = document.querySelectorAll('.nav-list .dropdown > a');
const header    = document.querySelector('.header.container');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navList.classList.toggle('active');
});

document.addEventListener('scroll', () => {
    header.style.backgroundColor = window.scrollY > 250 ? '#29323c' : 'transparent';
});

/* Close mobile menu on any link click */
links.forEach(l => l.addEventListener('click', () => {
    if (window.innerWidth < 1200) {
        hamburger.classList.remove('active');
        navList.classList.remove('active');
    }
}));

/* Mobile dropdown toggle */
dropdowns.forEach(d => d.addEventListener('click', e => {
    if (window.innerWidth < 1200) {
        e.preventDefault();
        d.parentElement.classList.toggle('active');
    }
}));