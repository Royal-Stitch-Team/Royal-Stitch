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

// Modal behaviour
const modals = [];

  function createModal(overlay, openClass, bodyClass, closeSelector, onClose) {
    if (!overlay) return null;
    let lastFocus = null;

    function setOpen(open) {
      overlay.classList.toggle(openClass, open);
      overlay.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle(bodyClass, open);
    }

    const modal = {
      isOpen: () => overlay.classList.contains(openClass),
      open(trigger) {
        lastFocus = trigger;
        setOpen(true);
        $(".modal-close", overlay)?.focus();
      },
      close() {
        if (!modal.isOpen()) return;
        setOpen(false);
        onClose?.();
        lastFocus?.focus();
      },
    };

    onClick(closeSelector, modal.close);

    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) modal.close();
    });

    overlay.addEventListener("keydown", (event) => {
      if (event.key !== "Tab") return;

      const items = $$(
        "button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])",
        overlay,
      );
      const first = items[0];
      const last = items[items.length - 1];
      const edge = event.shiftKey ? first : last;

      if (first && document.activeElement === edge) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    });

    modals.push(modal);
    return modal;
  }