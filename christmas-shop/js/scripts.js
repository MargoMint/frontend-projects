const giftsLink = document.getElementById('gift-link');
if (window.location.pathname.includes('gifts.html')) {
    giftsLink.classList.add('header__item-link_active');
}

const scrollToTop = document.querySelector('.scroll-top');
function checkScreenAndScroll() {
    const screenWidthCheck = window.innerWidth <= 768;
    const scrollCheck = window.scrollY > 300;
    if (screenWidthCheck && scrollCheck) {
        scrollToTop.classList.add('active');
    } else {
        scrollToTop.classList.remove('active');
    }
}
window.addEventListener('resize', checkScreenAndScroll);
window.addEventListener('scroll', checkScreenAndScroll);
checkScreenAndScroll();

const burger = document.querySelector('.header__burger');
const mobileMenu = document.querySelector('.mobile-menu');
const menuItems = document.querySelectorAll('.mobile-menu__item a');
burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
});
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        burger.classList.remove('active');
        mobileMenu.classList.remove('open');
    }
});
menuItems.forEach((item) => {
    item.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        burger.classList.remove('active');
    });
});

let offset = 0;
const sliderLine = document.querySelector('.slider__line');
const sliderRightBtn = document.querySelector('.slider__btn_right');
const sliderLeftBtn = document.querySelector('.slider__btn_left');

const totalWidth = 1993;
let visibleArea = 1276;
let clicks = 3;
let step = calculateStep();

function calculateStep() {
    return (totalWidth - visibleArea) / clicks;
}

function updateClicks() {
    if (window.innerWidth == 1440) {
        visibleArea = 1276;
        clicks = 3;
    } else if (window.innerWidth < 1440 && window.innerWidth > 1024) {
        visibleArea = window.innerWidth - 160;
        clicks = 3;
    } else if (window.innerWidth <= 1024 && window.innerWidth > 768) {
        visibleArea = window.innerWidth - 69;
        clicks = 3;
    } else if (window.innerWidth <= 768) {
        visibleArea = window.innerWidth - 17;
        clicks = 6;
    }
    step = calculateStep();
}
updateClicks();

window.addEventListener('resize', () => {
    updateClicks();
});

sliderRightBtn.addEventListener('click', () => {
    if (offset < totalWidth - visibleArea) {
        offset += step;
        sliderLine.style.left = -offset + 'px';
    }
    updateButtons();
});

sliderLeftBtn.addEventListener('click', () => {
    if (offset > 0) {
        offset -= step;
        sliderLine.style.left = -offset + 'px';
    }
    updateButtons();
});

function updateButtons() {
    if (offset <= 0) {
        sliderLeftBtn.classList.add('slider__btn_disabled');
        sliderLeftBtn.disabled = true;
    } else {
        sliderLeftBtn.classList.remove('slider__btn_disabled');
        sliderLeftBtn.disabled = false;
    }

    if (offset >= totalWidth - visibleArea) {
        sliderRightBtn.classList.add('slider__btn_disabled');
        sliderRightBtn.disabled = true;
    } else {
        sliderRightBtn.classList.remove('slider__btn_disabled');
        sliderRightBtn.disabled = false;
    }
}
updateButtons();