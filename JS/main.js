/*=============== CHANGE BACKGROUND HEADER ===============*/
function scrollHeader(){
    const header = document.getElementById('header')
    // When the scroll is greater than 50 viewport height, add the scroll-header class to the header tag
    if(this.scrollY >= 50) header.classList.add('scroll-header'); else header.classList.remove('scroll-header')
}
window.addEventListener('scroll', scrollHeader)


/*=============== MIXITUP FILTER PORTFOLIO ===============*/


/*=============== SWIPER TESTIMONIAL ===============*/

let swiperTestimonial = new Swiper(".testimonial__container", {
    spaceBetween: 30,
    loop: true,
    grabCursor:true,

    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
         576: {
            slidesPerView: 2,
            },
        768: {
            slidesPerView: 2,
            spaceBetween: 48,
            },
    
    },
 });
/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/

const sections = document.querySelectorAll('section[id]')

function scrollActive(){
    const scrollY = window.pageYOffset

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight,
              sectionTop = current.offsetTop - 58,
              sectionId = current.getAttribute('id')
        const navLink = document.querySelector(`.nav__menu a[href="#${sectionId}"]`)

        if (!navLink) return
        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            navLink.classList.add('active-link')
            navLink.setAttribute('aria-current', 'location')
        }else{
            navLink.classList.remove('active-link')
            navLink.removeAttribute('aria-current')
        }
    })
}
window.addEventListener('scroll', scrollActive)
scrollActive()

/*=============== EXPLORATION PROGRESS ===============*/
const progressTrack = document.querySelector('.exploration-progress')
const progressFill = document.getElementById('exploration-progress')

function updateExplorationProgress(){
    if (!progressTrack || !progressFill) return

    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
    const progress = scrollableHeight > 0
        ? Math.round((window.scrollY / scrollableHeight) * 100)
        : 0

    progressFill.style.width = `${progress}%`
    progressTrack.setAttribute('aria-valuenow', String(progress))
}

window.addEventListener('scroll', updateExplorationProgress)
window.addEventListener('resize', updateExplorationProgress)
updateExplorationProgress()

/*=============== LIGHT DARK THEME ===============*/ 


/*=============== SCROLL REVEAL ANIMATION ===============*/
 const sr = ScrollReveal({
     origin:'top',
     distance: '60px',
     duration:2500,
     delay:400,
     //reset: true,
 })


 sr.reveal('.home__data')
 sr.reveal('.home__handle',{delay:700})
 sr.reveal('.home__social , .home__scroll' , {delay: 900 , origin:'bottom'})
