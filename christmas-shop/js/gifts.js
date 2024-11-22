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