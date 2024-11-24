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

function shuffleCards(cards) {
    return cards.sort(() => Math.random() - 0.5);
}

function renderCards(cards) {
    const cardContainer = document.querySelector('.gifts__cards');
    cardContainer.innerHTML = '';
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

function setupTabs(cards) {
    const tabs = document.querySelectorAll('.gifts__tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('gifts__tab_active'));
            tab.classList.add('gifts__tab_active');
            const categoryId = tab.id;
            const categoryMap = {
                "all": "All",
                "for-work": "For Work",
                "for-health": "For Health",
                "for-harmony": "For Harmony"
            };
            const category = categoryMap[categoryId];
            let filteredCards;
            if (category === "All") {
                filteredCards = cards;
            } else {
                filteredCards = cards.filter(card => card.category === category);
            }
            renderCards(filteredCards);
        });
    });
}

fetch('gifts.json')
    .then(response => response.json())
    .then(data => {
        const shuffledCards = shuffleCards(data);
        renderCards(shuffledCards);
        setupTabs(shuffledCards);
    })
    .catch(error => console.error('JSON loading error', error));
