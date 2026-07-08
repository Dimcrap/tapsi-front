const toggler = document.querySelector(".nav__toggler"); 
const navbar = document.querySelector(".nav");
const heroch = document.querySelector(".hero-wrapper")
toggler.addEventListener("click",(e) => {
    navbar.classList.toggle("nav__expanded");
    heroch.classList.toggle("hero-change");
});

