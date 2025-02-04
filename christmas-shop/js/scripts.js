const burger = document.querySelector('.header__burger');
const mobileMenu = document.querySelector('.mobile-menu');
const menuItems = document.querySelectorAll('.mobile-menu__item a');
burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    mobileMenu.classList.toggle('open');

    if(mobileMenu.classList.contains('open')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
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
        document.body.style.overflow = '';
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
    return Math.ceil((totalWidth - visibleArea) / clicks);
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
    console.log(`step = ${step} clicks = ${clicks} visibleArea = ${visibleArea}`);
}
updateClicks();

function resetSliderPosition() {
    offset = 0;
    sliderLine.style.left = '0';
    updateButtons();
}

window.addEventListener('resize', () => {
    updateClicks();
    resetSliderPosition();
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
function getModalCategoryClass(category) {
    const classes = {
        "For Work": "modal__category_purple",
        "For Health": "modal__category_green",
        "For Harmony": "modal__category_pink",
    };
    return classes[category];
}
function getRandomCards(cards, count) {
    const result = [];
    while(result.length < count) {
        const randomCardIndex = Math.floor(Math.random() * cards.length);
        const randomCard = cards[randomCardIndex];
        if (!result.includes(randomCard)) {
            result.push(randomCard);
        }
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

const overlay = document.querySelector('.overlay');
function openModal(card) {
    const modal = document.querySelector('.modal');
    const modalContainer = document.querySelector('.modal__container');
    modalContainer.innerHTML = '';
    const imagePath = getImagePath(card.category);
    const classCategory = getModalCategoryClass(card.category);
    const modalElement = document.createElement('div');
    modalElement.classList.add('modal__card');

    modalElement.innerHTML = `
        <div class="modal__img">
            <img src="${imagePath}" alt="${card.category}">
        </div>
        <div class="modal__content">
            <div class="modal__main">
                <h4 class="modal__category ${classCategory}">${card.category}</h4>
                <h3 class="modal__name">${card.name}</h3>
                <p class="modal__descr">${card.description}</p>
            </div>
            <div class="modal__sub">
                <div class="modal__subtitle">Adds superpowers to:</div>
                <ul class="modal__superpowers">
                    ${renderSuperpower('Live', card.superpowers.live)}
                    ${renderSuperpower('Create', card.superpowers.create)}
                    ${renderSuperpower('Love', card.superpowers.love)}
                    ${renderSuperpower('Dream', card.superpowers.dream)}
                </ul>
            </div>
        </div>
    `;
    const closeModalBtn = document.createElement('a');
    closeModalBtn.href = '#';
    closeModalBtn.classList.add('modal__close');
    closeModalBtn.innerHTML = `<span></span><span></span>`;
    closeModalBtn.addEventListener('click', (event) => {
        event.preventDefault();
        modal.classList.remove('open');
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    });
    modalContainer.appendChild(closeModalBtn);
    modalContainer.appendChild(modalElement);
    modal.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function renderSuperpower(superpowerName, superpowerValue) {
    const brightCount = getBrightCount(superpowerValue);
    const snowflakes = [];
    for (let i = 0; i < 5; i++) {
        const isBright = i < brightCount;
        snowflakes.push(`
            <div class="superpower__snowflake ${isBright ? 'active' : ''}">
                <svg width="14" height="16" viewBox="0 0 14 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11.1959 9.88162L10.6482 9.56542L12.1158 9.17219L11.8732 8.26704L9.50055 8.90278L8.38146 8.25667C8.39689 8.17336 8.40538 8.08765 8.40538 7.99997C8.40538 7.91229 8.39692 7.82655 8.38146 7.74327L9.50055 7.09716L11.8732 7.7329L12.1158 6.82775L10.6482 6.43452L11.1959 6.11831L13.546 5.97725L13.8921 4.02063L12.0246 3.34203L10.7274 5.30677L10.1797 5.62297L10.5729 4.15545L9.66778 3.91293L9.03204 6.28561L7.91226 6.93211C7.78247 6.82103 7.63242 6.73313 7.4683 6.67494V5.3828L9.20521 3.64586L8.5426 2.98325L7.46827 4.05755V3.42515L8.51792 1.32584L6.99976 0L5.48157 1.3259L6.53122 3.42521V4.05761L5.45689 2.98332L4.79429 3.64592L6.53119 5.38286V6.675C6.36708 6.73319 6.21702 6.82109 6.08724 6.93217L4.96746 6.28568L4.33171 3.91299L3.42656 4.15551L3.81979 5.62304L3.27213 5.30684L1.9749 3.34209L0.107422 4.02069L0.453485 5.97731L2.80362 6.11838L3.35128 6.43458L1.88375 6.82781L2.1263 7.73296L4.49898 7.09722L5.61807 7.74333C5.60264 7.82664 5.59414 7.91235 5.59414 8.00003C5.59414 8.08771 5.60261 8.17345 5.61807 8.25673L4.49898 8.90285L2.1263 8.2671L1.88375 9.17226L3.35128 9.56548L2.80362 9.88169L0.453485 10.0227L0.107422 11.9793L1.97493 12.6579L3.27216 10.6932L3.81985 10.377L3.42662 11.8445L4.33177 12.087L4.96752 9.71435L6.0873 9.06786C6.21708 9.17894 6.36714 9.26684 6.53125 9.32503V10.6172L4.79435 12.3541L5.45696 13.0167L6.53129 11.9424V12.5748L5.48163 14.6741L6.99983 16L8.51802 14.6741L7.46837 12.5748V11.9424L8.5427 13.0167L9.2053 12.3541L7.4684 10.6172V9.32503C7.63251 9.26684 7.78257 9.17894 7.91235 9.06786L9.03213 9.71435L9.66788 12.087L10.573 11.8445L10.1798 10.377L10.7275 10.6932L12.0247 12.6579L13.8922 11.9793L13.5462 10.0227L11.1959 9.88162Z" fill="currentColor" />
                </svg>
            </div>
        `);
    }
    return `
        <li class="modal__superpower superpower-${superpowerName.toLowerCase()}">
            <div class="superpower__text">${superpowerName}</div>
            <div class="superpower__num">${superpowerValue}</div>
            <div class="superpower__snowflakes">
                ${snowflakes.join('')}
            </div>
        </li>
    `;
}
function getBrightCount(points) {
    return Math.min(Math.max(0, Math.round(+points / 100)), 5);
}

overlay.addEventListener('click', () => {
    document.querySelector('.modal').classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
});

fetch('gifts.json')
    .then(response => response.json())
    .then(data => {
        const randomCards = getRandomCards(data, 4);
        renderCards(randomCards);
    })
    .catch(error => console.error('JSON loading error', error));

