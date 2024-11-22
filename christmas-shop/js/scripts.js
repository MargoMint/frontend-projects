const giftsLink = document.getElementById('gift-link');
if (window.location.pathname.includes('gifts.html')) {
    giftsLink.classList.add('header__item-link_active');
}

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

const visibleArea = 1276;
const totalWidth = 1993;
let clicks = 3;
const step = (totalWidth - visibleArea) / clicks;

if (window.innerWidth < 768) {
    clicks = 6;
}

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