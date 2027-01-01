document.documentElement.classList.add("js");

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => parent.querySelectorAll(selector);
const onClick = (selector, handler) =>
  $$(selector).forEach((el) => el.addEventListener("click", () => handler(el)));

const menuToggle = $(".menu-toggle");
const siteNav = $(".site-nav");
const searchToggle = $(".search-toggle");
const searchForm = $("#site-search");

function setMenu(open) {
  menuToggle?.setAttribute("aria-expanded", String(open));
  siteNav?.classList.toggle("is-open", open);
}

function setSearch(open) {
  if (!searchToggle || !searchForm) return;
  searchToggle.setAttribute("aria-expanded", String(open));
  searchForm.hidden = !open;
  if (open) $('input[type="search"]', searchForm)?.focus();
}

const isExpanded = (button) => button.getAttribute("aria-expanded") === "true";

menuToggle?.addEventListener("click", () => setMenu(!isExpanded(menuToggle)));
searchToggle?.addEventListener("click", () => setSearch(!isExpanded(searchToggle)));
onClick(".site-nav a", () => setMenu(false));

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  setMenu(false);
  setSearch(false);
});

