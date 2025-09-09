// Menü ve sidebar 
document.addEventListener("DOMContentLoaded", () => {
  const menuIcon = document.getElementById("menuIcon");
  const sidebar = document.getElementById("sidebar");
  const closeBtn = document.getElementById("closeBtn");
  const overlay = document.getElementById("overlay");

  menuIcon.addEventListener("click", () => {
    sidebar.classList.add("active");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  });

  closeBtn.addEventListener("click", closeSidebar);
  overlay.addEventListener("click", closeSidebar);

  function closeSidebar() {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
    document.body.style.overflow = "auto";
  }

  // Sidebar menü oxları
  const arrows = document.querySelectorAll(".sidebar-links .arrow");
  arrows.forEach(arrow => {
    arrow.addEventListener("click", (e) => {
      e.preventDefault();
      const parentLi = arrow.closest(".has-submenu");
      const submenu = parentLi.querySelector(".submenu");
      submenu.classList.toggle("open");
      arrow.classList.toggle("rotate");
    });
  });
});


// Slider kodu
const slides = document.getElementById('slides');
const slide = document.querySelectorAll('.slide');
let currentIndex = 0;
let size = slide[0].clientWidth;

// Başlangıç pozisiyasi
slides.style.transform = `translateX(-${size * (currentIndex % slide.length)}px)`;

// Slayt güncelleme fonksiyonu
function updateSlide() {
  const displayIndex = currentIndex % slide.length;
  slides.style.transition = "transform 0.6s ease-in-out";
  slides.style.transform = `translateX(-${size * displayIndex}px)`;
}

// Sonraki slayt
function nextSlide() {
  currentIndex++;
  updateSlide();
}

// avtamatik surusme 7 saniye
setInterval(nextSlide, 7000);

window.addEventListener('resize', () => {
  size = slide[0].clientWidth;
  updateSlide();
});


// Countdown
function startCountdown(endDate) {
  const countdownEl = document.getElementById("countdown");

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = endDate - now;

    if (distance < 0) {
      countdownEl.innerHTML = "Match Started!";
      return;
    }

    const weeks = Math.floor(distance / (1000 * 60 * 60 * 24 * 7));
    const days = Math.floor((distance % (1000 * 60 * 60 * 24 * 7)) / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdownEl.innerHTML = `
      ${weeks} weeks ${days} days ${hours} hr ${minutes} min ${seconds} sec
    `;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// vaxt: 12 sentyabr 2025 20:00
const matchDate = new Date("Sep 12, 2025 20:00:00").getTime();
startCountdown(matchDate);


setInterval(() => {
  const colon = document.getElementById("colon");
  colon.style.visibility = (colon.style.visibility === "hidden") ? "visible" : "hidden";
}, 500);


// Skor blink efekti
const scoreEl = document.querySelector(".score-box h2");
const blinkEl = document.getElementById("blink");

setInterval(() => {
  blinkEl.style.visibility = (blinkEl.style.visibility === "hidden") ? "visible" : "hidden";
}, 500);


// Match-box
const matchBoxes = document.querySelectorAll(".match-box");

matchBoxes.forEach(box => {
  const arrow = box.querySelector(".arrow");

  arrow.addEventListener("click", (e) => {
    e.stopPropagation();

    // diger açık qutuları qapat
    matchBoxes.forEach(other => {
      if (other !== box) {
        other.classList.remove("active");
      }
    });

    // bu qutuyu aç/qapat
    box.classList.toggle("active");
  });
});



const track7 = document.querySelector('.carousel-track7');
const prevBtn7 = document.querySelector('.prev7');
const nextBtn7 = document.querySelector('.next7');
const cards7 = document.querySelectorAll('.card7');
const totalCards7 = cards7.length;
let index7 = 0;
let visibleCards7 = 3; // default deyer

// Ekran genişliğine göre visibleCards7 ayarlayan fonksiyon
function updateVisibleCards7() {
  const width = window.innerWidth;
  if (width <= 500) {
    visibleCards7 = 1; // Telefon
  } else if (width <= 768) {
    visibleCards7 = 2; // Tablet
  } else {
    visibleCards7 = 3; // Masaüstü
  }
}

// Carousel güncelleme fonksiyonu
function updateCarousel7() {
  updateVisibleCards7();

  // index7 maksimuma ulaşmasın
  if (index7 > totalCards7 - visibleCards7) {
    index7 = totalCards7 - visibleCards7;
  }
  if (index7 < 0) {
    index7 = 0;
  }

  const offset = -(index7 * (100 / visibleCards7));
  track7.style.transform = `translateX(${offset}%)`;

  prevBtn7.disabled = index7 === 0;
  nextBtn7.disabled = index7 >= totalCards7 - visibleCards7;
}

// Buton eventleri
prevBtn7.addEventListener('click', () => {
  if (index7 > 0) {
    index7--;
    updateCarousel7();
  }
});

nextBtn7.addEventListener('click', () => {
  if (index7 < totalCards7 - visibleCards7) {
    index7++;
    updateCarousel7();
  }
});

// Pencere boyutu değiştiğinde carousel güncelle
window.addEventListener('resize', () => {
  updateCarousel7();
});

// Başlangıçta carousel güncelle
updateCarousel7();

const readMoreBtns8 = document.querySelectorAll(".read-more8");

readMoreBtns8.forEach(btn => {
  btn.addEventListener("click", () => {
    const moreText = btn.previousElementSibling.querySelector(".more-text8");
    if (moreText.style.display === "none") {
      moreText.style.display = "inline";
      btn.textContent = "Read Less";
    } else {
      moreText.style.display = "none";
      btn.textContent = "Read More";
    }
  });
});

const formations = {
  "433": [
    { x: 50, y: 80, pos: "GK" }, { x: 15, y: 60, pos: "LB" }, { x: 40, y: 60, pos: "CB" }, { x: 60, y: 60, pos: "CB" }, { x: 85, y: 60, pos: "RB" },
    { x: 25, y: 45, pos: "CM" }, { x: 50, y: 45, pos: "CM" }, { x: 75, y: 45, pos: "CM" },
    { x: 20, y: 25, pos: "LW" }, { x: 50, y: 18, pos: "ST" }, { x: 80, y: 25, pos: "RW" }
  ],
  "442": [
    { x: 50, y: 80, pos: "GK" }, { x: 15, y: 60, pos: "LB" }, { x: 40, y: 60, pos: "CB" }, { x: 60, y: 60, pos: "CB" }, { x: 85, y: 60, pos: "RB" },
    { x: 20, y: 35, pos: "LM" }, { x: 40, y: 35, pos: "CM" }, { x: 60, y: 35, pos: "CM" }, { x: 80, y: 35, pos: "RM" },
    { x: 35, y: 18, pos: "ST" }, { x: 65, y: 18, pos: "ST" }
  ],
  "451": [
    { x: 50, y: 80, pos: "GK" }, { x: 15, y: 60, pos: "LB" }, { x: 40, y: 60, pos: "CB" }, { x: 60, y: 60, pos: "CB" }, { x: 85, y: 60, pos: "RB" },
    { x: 10, y: 40, pos: "LM" }, { x: 30, y: 40, pos: "CM" }, { x: 50, y: 35, pos: "CM" }, { x: 70, y: 40, pos: "CM" }, { x: 90, y: 40, pos: "RM" },
    { x: 50, y: 18, pos: "ST" }
  ],
  "424": [
    { x: 50, y: 80, pos: "GK" }, { x: 15, y: 60, pos: "LB" }, { x: 40, y: 60, pos: "CB" }, { x: 60, y: 60, pos: "CB" }, { x: 85, y: 60, pos: "RB" },
    { x: 20, y: 40, pos: "LM" }, { x: 40, y: 35, pos: "CM" }, { x: 60, y: 35, pos: "CM" }, { x: 80, y: 40, pos: "RM" },
    { x: 20, y: 18, pos: "LW" }, { x: 80, y: 18, pos: "RW" }
  ]
};

const team1Names = ["buffon", "marcelo", "maldini", "bacenbauer", "ramos", "zidane", "debruyne", "modric", "messi", "ronaldo", "ozil"];
const team2Names = ["neuer", "robertocarlos", "vandijk", "pepe", "kimmich", "kroos", "salah", "lewandowski", "mbappe", "haaland", "neymar"];
const ratings = {
  messi: 94, ronaldo: 94, neymar: 92, mbappe: 91, haaland: 90, lewandowski: 91, salah: 90,
  buffon: 91, neuer: 90, marcelo: 89, maldini: 95, bacenbauer: 94, ramos: 90,
  zidane: 94, debruyne: 92, modric: 90, ozil: 88, robertocarlos: 91, vandijk: 90, pepe: 88, kimmich: 89, kroos: 90
};

let favoritePlayers = ["messi", "ronaldo"];

function makePlayers(names, formation, flip = false) {
  return formations[formation].map((pos, i) => {
    const name = names[i];
    return { name, pos: pos.pos, x: flip ? 100 - pos.x : pos.x, y: pos.y, img: `./img/${name}.jpg`, rating: ratings[name] || "-" };
  });
}

let team1Players = makePlayers(team1Names, "433", false);
let team2Players = makePlayers(team2Names, "433", true);

const tooltip = document.getElementById("tooltip");

function renderTeam(teamId, players) {
  const div = document.getElementById(teamId);
  div.innerHTML = "";
  players.forEach((p, i) => {
    const el = document.createElement("div");
    el.className = "player";
    if (favoritePlayers.includes(p.name)) el.classList.add("favorite");
    el.style.left = p.x + "%";
    el.style.top = p.y + "%";
    el.innerHTML = `
      <div style="position:relative;display:inline-block;">
        <img class="avatar" src="./img/${p.name}.jpg" alt="${p.name}">
        <div class="rating-badge">★ ${p.rating}</div>
      </div>
      <div class="name">${p.name.toUpperCase()}</div>
      <div class="pos">(${p.pos})</div>
    `;
    div.appendChild(el);
    setTimeout(() => el.classList.add("show"), 100 * i);

    el.onmouseenter = e => {
      tooltip.style.opacity = 1;
      tooltip.style.left = e.pageX + 10 + "px";
      tooltip.style.top = e.pageY + 10 + "px";
      tooltip.innerHTML = `${p.name.toUpperCase()} (${p.pos}) - Rating: ${p.rating}`;
    };
    el.onmousemove = e => {
      tooltip.style.left = e.pageX + 10 + "px";
      tooltip.style.top = e.pageY + 10 + "px";
    };
    el.onmouseleave = () => { tooltip.style.opacity = 0; };

    // Drag & Drop
    el.onmousedown = function (e) {
      el.classList.add("dragging");
      const shiftX = e.clientX - el.getBoundingClientRect().left;
      const shiftY = e.clientY - el.getBoundingClientRect().top;
      function moveAt(pageX, pageY) { el.style.left = pageX - shiftX - div.getBoundingClientRect().left + "px"; el.style.top = pageY - shiftY - div.getBoundingClientRect().top; }
      function onMouseMove(e) { moveAt(e.pageX, e.pageY); }
      document.addEventListener("mousemove", onMouseMove);
      document.onmouseup = function () { document.removeEventListener("mousemove", onMouseMove); el.classList.remove("dragging"); document.onmouseup = null; }
    };
    el.ondragstart = () => false;
  });
}

renderTeam("team1", team1Players);
renderTeam("team2", team2Players);

document.getElementById("formation-select").onchange = function () {
  const f = this.value;
  team1Players = makePlayers(team1Names, f, false);
  team2Players = makePlayers(team2Names, f, true);
  renderTeam("team1", team1Players);
  renderTeam("team2", team2Players);
};

// Favori oyuncu ekleme
document.getElementById("add-fav-btn").onclick = function () {
  const val = document.getElementById("fav-input").value.trim().toLowerCase();
  if (val && !favoritePlayers.includes(val)) {
    favoritePlayers.push(val);
    renderTeam("team1", team1Players);
    renderTeam("team2", team2Players);
  }
  document.getElementById("fav-input").value = "";
};

// Yorumlar
const input = document.getElementById("fan-input");
const btn = document.getElementById("send-btn");
const posts = document.getElementById("posts");

function addPost(txt) {
  if (!txt.trim()) return;
  const p = document.createElement("div");
  p.className = "post";
  const now = new Date();
  const time = now.toLocaleString();
  p.innerHTML = `
    <div class="post-time">${time}</div>
    <div style="margin-top:4px;">${txt}</div>
    <button class="delete-btn" onclick="this.parentElement.remove()">X</button>
  `;
  posts.insertBefore(p, posts.firstChild);
  input.value = "";
}

btn.onclick = () => addPost(input.value);
input.onkeydown = e => { if (e.key === "Enter") addPost(input.value); }

// Video aç/kapat
const playBtn = document.querySelector(".play-btnon");
const videoModal = document.getElementById("videoModalon");
const closeBtn = document.getElementById("closeVideoon");

playBtn.addEventListener("click", () => {
  videoModal.style.display = "block";
});

closeBtn.addEventListener("click", () => {
  videoModal.style.display = "none";
});

// Email gönderme
document.getElementById("sendon").addEventListener("click", () => {
  const email = document.getElementById("emailon").value;
  if (email) {
    console.log("Gönderilen email:", email);
    // Inputu temizle
    document.getElementById("emailon").value = "";
  }
});

function prevSlide() {
  if (currentIndex > 0) {  // Sıfırdan büyükse bir önceki slayta git
    currentIndex--;
    updateSlide();
  }
}
