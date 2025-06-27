import Lenis from 'lenis'

// smooth scroll
const lenis = new Lenis({
    duration: 2
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}
requestAnimationFrame(raf)

document.addEventListener('DOMContentLoaded', function() {
    $('.Register > form').on("submit", function(event){
        event.preventDefault()
    })
})

