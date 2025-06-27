// Logo path for direct file opening - adjust based on current location
const isInPageFolder = window.location.pathname.includes('/page/');
const LOGO = isInPageFolder ? '../utils/img/logo.png' : 'utils/img/logo.png';
const arrowPath = isInPageFolder ? '../utils/svg/arrow.svg' : 'utils/svg/arrow.svg';

let pathName = window.location.pathname

let links = [
  {
    name: 'PRODUCT',
    link: isInPageFolder ? 'product.html' : 'page/product.html'
  },
  {
    name: 'MEMBER',
    link: isInPageFolder ? 'member.html' : 'page/member.html'
  },
  {
    name: 'BLOG',
    link: isInPageFolder ? 'blog.html' : 'page/blog.html'
  },
  {
    name: 'LOGIN',
    link: isInPageFolder ? 'login.html' : 'page/login.html'
  },
  {
    name: 'STAFF',
    link: isInPageFolder ? 'staff.html' : 'page/staff.html'
  }
]

let filtered_links = []

for (let i = 0; i < links.length; i++) {
    if (pathName != links[i].link) {
        filtered_links.push(links[i])
    }
}

$("body").prepend(`
  <img class="toggleNav" src="${arrowPath}" alt="toggleNav"/>
  <nav class="Navbar">
      <img src="${LOGO}" alt="logo"/>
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
  window.location.href = isInPageFolder ? "../index.html" : "index.html"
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



