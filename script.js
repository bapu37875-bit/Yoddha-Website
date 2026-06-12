// Smooth scroll animation

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener('click', function(e) {

e.preventDefault();

document.querySelector(this.getAttribute('href'))
.scrollIntoView({
behavior:'smooth'
});

});

});

// Scroll reveal animation

const cards = document.querySelectorAll('.card');

window.addEventListener('scroll', () => {

cards.forEach(card => {

const cardTop = card.getBoundingClientRect().top;

if(cardTop < window.innerHeight - 100){

card.style.opacity = "1";
card.style.transform = "translateY(0px)";

}

});

});

// Initial state

cards.forEach(card => {

card.style.opacity = "0";
card.style.transform = "translateY(50px)";
card.style.transition = "0.8s";

});

// Hero glow effect

setInterval(() => {

const heroTitle = document.querySelector('.hero h1');

if(heroTitle){

heroTitle.style.textShadow =
"0 0 20px red, 0 0 40px red, 0 0 60px red";

setTimeout(() => {

heroTitle.style.textShadow =
"0 0 15px red, 0 0 30px red";

},500);

}

},2000);