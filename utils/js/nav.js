import LOGO from '/utils/img/logo.png'
import gsap from 'gsap'

let pathName = window.location.pathname

let links = [
  {
    name: 'PRODUCT',
    link: '/page/product.html'
  },
  {
    name: 'MEMBER',
    link: '/page/member.html'
  },
  {
    name: 'BLOG',
    link: '/page/blog.html'
  },
  {
    name: 'LOGIN',
    link: '/page/login.html'
  },
  {
    name: 'STAFF',
    link: '/page/staff.html'
  }
]

let filtered_links = []

for (let i = 0; i < links.length; i++) {
    if (pathName != links[i].link) {
        filtered_links.push(links[i])
    }
}

$("body").prepend(`
  <img class="toggleNav" src="/utils/svg/arrow.svg" alt="toggleNav"/>
  <nav class="Navbar">
      <img src=${LOGO} alt="logo"/>
      <div>
        ${
            filtered_links.map(link => (
                `<a href="${link.link}" alt="${link.name}">${link.name}</a>`
            )).join('')
        }
      </div>
  </nav>
`)

$('.Navbar > img').on('click', ()=>{
  window.location.href = "/index.html"
})

let toggle = false
$('.toggleNav').on('click', ()=>{
  if (!toggle) {
    $('.Navbar').css({
      'display': 'flex'
    })
    $('.toggleNav').css({
      'transform': 'rotate(180deg)'
    })
    toggle = true
  } else if (toggle) {
    $('.Navbar').css({
      'display': 'none'
    })
    $('.toggleNav').css({
      'transform': 'rotate(0deg)'
    })
    toggle = false
  }
})



