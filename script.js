const menuItems = [
  { id: 1, title: "Espresso", cat: "coffee", price: 450, desc: "Bold, aromatic, classic shot.", tag: "COFFEE", img: "images/espresso.jpg" },
  { id: 2, title: "Americano", cat: "coffee", price: 500, desc: "Smooth and easy to drink.", tag: "COFFEE", img: "images/americano.jpg" },
  { id: 3, title: "Hand Drip", cat: "coffee", price: 520, desc: "Clean taste, brewed by hand.", tag: "COFFEE", img: "images/hand-drip.avif" },
  { id: 4, title: "Cafe Latte", cat: "latte", price: 580, desc: "Milk & espresso in harmony.", tag: "LATTE", img: "images/latte.jpg" },
  { id: 5, title: "Caramel Latte", cat: "latte", price: 650, desc: "Sweet caramel, warm finish.", tag: "LATTE", img: "images/caramel.jpg" },
  { id: 6, title: "Cheese Cake", cat: "dessert", price: 680, desc: "Rich and creamy, perfect pair.", tag: "DESSERT", img: "images/cheesecake.webp" },
];

const menuGrid = document.getElementById("menuGrid");
const filters = document.getElementById("filters");

function yen(v){ return "¥" + v.toString(); }

function renderMenu(filter="all"){
  if(!menuGrid) return;
  menuGrid.innerHTML = "";
  const items = filter === "all" ? menuItems : menuItems.filter(i => i.cat === filter);

  items.forEach(it => {
    const el = document.createElement("article");
    el.className = "item";
    el.innerHTML = `
      <div class="item__img"><img src="${it.img}" alt="${it.title}"></div>
      <div class="item__body">
        <div class="row-between" style="align-items:center;">
          <h3 class="card__title" style="margin:0;">${it.title}</h3>
          <span class="tag">${it.tag}</span>
        </div>
        <p class="muted" style="margin:10px 0 0;">${it.desc}</p>
        <div class="price">${yen(it.price)}</div>
      </div>
    `;
    menuGrid.appendChild(el);
  });
}

filters?.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-filter]");
  if(!btn) return;
  document.querySelectorAll(".pill").forEach(p => p.classList.remove("is-active"));
  btn.classList.add("is-active");
  renderMenu(btn.dataset.filter);
});

// Gallery modal
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalClose = document.getElementById("modalClose");
const modalOverlay = document.getElementById("modalOverlay");

function openModal(src){
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden","false");
  modalImg.src = src;
}
function closeModal(){
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden","true");
  modalImg.src = "";
}

document.querySelectorAll(".gitem").forEach(btn => {
  btn.addEventListener("click", () => openModal(btn.dataset.src));
});
modalClose?.addEventListener("click", closeModal);
modalOverlay?.addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => { if(e.key === "Escape") closeModal(); });

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn?.addEventListener("click", () => {
  const isOpen = nav.style.display === "flex";
  nav.style.display = isOpen ? "none" : "flex";
  nav.style.flexDirection = "column";
  nav.style.gap = "10px";
  nav.style.position = "absolute";
  nav.style.right = "16px";
  nav.style.top = "64px";
  nav.style.padding = "14px";
  nav.style.border = "1px solid rgba(255,255,255,.08)";
  nav.style.background = "rgba(11,13,16,.90)";
  nav.style.borderRadius = "16px";
});

// Contact form message (simple)
const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  formMsg.textContent = "Thanks! We’ll get back to you soon.";
  form.reset();
  setTimeout(()=> formMsg.textContent = "", 3500);
});

// Year
const year = document.getElementById("year");
if(year) year.textContent = new Date().getFullYear();

renderMenu("all");
