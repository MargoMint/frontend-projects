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


const timer = document.querySelector('.cta__timer');
const timerItems = document.querySelectorAll('.cta__timer-item > h2');
const finishDate = new Date(Date.UTC(2025, 0, 1, 0, 0, 0)).getTime();
function calculateRemainingTime() {
    const nowDate = new Date().getTime();
    const distance = finishDate - nowDate;
    const oneDay = 24 * 60 *60 * 1000;
    const oneHour = 60 * 60 * 1000;
    const oneMinute = 60 * 1000;
    let days = Math.floor(distance / oneDay);
    let hours = Math.floor((distance % oneDay) / oneHour);
    let minutes = Math.floor((distance % oneHour) / oneMinute);
    let seconds = Math.floor((distance % oneMinute) / 1000);
    const resultDate = [days, hours, minutes, seconds];
    timerItems.forEach((item, i) => {
        item.innerText = resultDate[i];
    });
    if (distance <= 0) {
        clearInterval(countdown);
        timerItems.forEach((item) => {
            item.innerText = '0';
        });
        return;
    }
}
let countdown = setInterval(calculateRemainingTime, 1000);
calculateRemainingTime();