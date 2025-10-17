// For my Read more and Show less section
const projectCard=document.querySelectorAll(".project-card");
projectCard.forEach(card => {
  const readMore=card.querySelector(".readMore");
  const showLess=card.querySelector(".showLess");
  const detail=card.querySelector(".detail");

  readMore.addEventListener("click",()=>{
    detail.classList.toggle("hidden");
    readMore.classList.toggle("hidden");
    showLess.classList.toggle("hidden");
  })
  showLess.addEventListener("click",()=>{
    detail.classList.toggle("hidden");
    readMore.classList.toggle("hidden");
    showLess.classList.toggle("hidden");
  })
});

const openMenu = document.getElementById('openMenu');
const closeMenu = document.getElementById('closeMenu');
const sidebar = document.getElementById('sidebar');

openMenu.addEventListener('click', () => {
  sidebar.classList.remove('opacity-0', 'w-0');
  sidebar.classList.add('opacity-100', 'w-[50%]');
});

closeMenu.addEventListener('click', () => {
  sidebar.classList.remove('opacity-100', 'w-[50%]');
  sidebar.classList.add('opacity-0', 'w-0');
});

