
const pageOne = document.getElementById("pageOne");
const pageTwo = document.getElementById("pageTwo");
const pageNumber = document.getElementById("pageNumber");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let currentPage = 1;

function updateBook() {

  if (currentPage === 2) {
    pageOne.classList.add("flipped");
  } else {
    pageOne.classList.remove("flipped");
  }

  pageNumber.textContent = `Page ${currentPage} / 2`;

  nextBtn.disabled = currentPage === 2;
  prevBtn.disabled = currentPage === 1;
}

function nextPage() {
  if (currentPage < 2) {
    currentPage++;
    updateBook();
  }
}

function previousPage() {
  if (currentPage > 1) {
    currentPage--;
    updateBook();
  }
}

nextBtn.addEventListener("click", nextPage);
prevBtn.addEventListener("click", previousPage);

pageOne.addEventListener("click", nextPage);
pageTwo.addEventListener("click", previousPage);

// SWIPE TELEFON

let startX = 0;

document.getElementById("book").addEventListener(
  "touchstart",
  function(e) {
    startX = e.touches[0].clientX;
  },
  { passive: true }
);

document.getElementById("book").addEventListener(
  "touchend",
  function(e) {
    let endX = e.changedTouches[0].clientX;
    let distance = endX - startX;

    if (distance < -40) {
      nextPage();
    }

    if (distance > 40) {
      previousPage();
    }
  },
  { passive: true }
);

updateBook();
