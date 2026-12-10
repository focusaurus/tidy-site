/* global document */
const nav = document.querySelector("nav.menu");
const openButton = document.querySelector("button.open-nav");

function openNav() {
  nav.classList.add("open");
  openButton.classList.add("open");
}

function closeNav() {
  nav.classList.remove("open");
  openButton.classList.remove("open");
}

openButton.addEventListener("click", openNav);
// The overlay is full-screen, so any click in it (a link, the close button,
// or empty space) closes it.
nav.addEventListener("click", closeNav);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeNav();
  }
});

// Highlight nav links pointing at the current page.
document
  .querySelectorAll(`nav a[href='${document.location.pathname}']`)
  .forEach((el) => {
    el.classList.add("current");
  });
