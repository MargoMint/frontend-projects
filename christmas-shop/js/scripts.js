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


function getImagePath(category) {
    const images = {
        "For Work": "img/gift-for-work.png",
        "For Health": "img/gift-for-health.png",
        "For Harmony": "img/gift-for-harmony.png",
    };
    return images[category];
}
function getCategoryClass(category) {
    const classes = {
        "For Work": "title-h4_purple",
        "For Health": "title-h4_green",
        "For Harmony": "title-h4_pink",
    };
    return classes[category];
}
function getRandomCards(cards, count) {
    const result = [];
    while(result.length < count) {
        const randomCardIndex = Math.floor(Math.random() * cards.length);
        result.push(cards[randomCardIndex]);
    }
    return result;
}

function renderCards(cards) {
    const cardContainer = document.querySelector('.gifts__cards');
    cards.forEach((card) => {
        const cardElement = document.createElement('a');
        cardElement.classList.add('best-gifts__card');
        cardElement.href = '#';
        
        const imagePath = getImagePath(card.category);
        const classCategory = getCategoryClass(card.category);

        cardElement.innerHTML = `
            <div class="best-gifts__card-container">
                <img src="${imagePath}" alt="${card.category}">
            </div>
            <div class="best-gifts__card-content">
                <h4 class="title-h4 ${classCategory}">${card.category}</h4>
                <h3>${card.name}</h3>
            </div>
        `;

        cardElement.addEventListener('click', (event) => {
            event.preventDefault();
            openModal(card);
        });
        cardContainer.appendChild(cardElement);
    });
}
fetch('gifts.json')
    .then(response => response.json())
    .then(data => {
        const randomCards = getRandomCards(data, 4);
        renderCards(randomCards);
    })
    .catch(error => console.error('JSON loading error', error));

