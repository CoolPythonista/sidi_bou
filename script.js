let links = document.querySelectorAll('nav a');
let selected_link = links[0]

for (let i = 0; i < links.length; i++) {
    let nav_link = links[i];
    nav_link.addEventListener('click', swapClass);
}



function swapClass(event) {
  // console.log(event.target.changeClass)
  // selected_link.classList.remove('active')
  event.target.classList.add("active");
  selected_link = event.target
  
}

