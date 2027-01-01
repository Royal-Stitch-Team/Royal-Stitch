const tabs = document.querySelectorAll(".tab");
const collections = document.querySelectorAll(".collection");
const popup = document.querySelector("#popup");

// Show either "outfits" or "fabrics"
function showCollection(name) {
  for (const tab of tabs) {
    tab.classList.toggle("active", tab.dataset.show === name);
  }
  for (const collection of collections) {
    collection.hidden = collection.id !== name;
  }
}

// Show only one group, for example "men" or "silk"
function filterProducts(button) {
  const collection = button.closest(".collection");
  const choice = button.dataset.filter;

  for (const filter of collection.querySelectorAll(".filter")) {
    filter.classList.toggle("active", filter === button);
  }
  for (const product of collection.querySelectorAll(".product")) {
    product.hidden = choice !== "all" && product.dataset.group !== choice;
  }
}

// Fill the popup with the chosen outfit, then open it
function openDetails(product) {
  const image = product.querySelector("img");

  document.querySelector("#popup-image").src = image.src;
  document.querySelector("#popup-image").alt = image.alt;
  document.querySelector("#popup-group").textContent = product.querySelector(".product-group").textContent;
  document.querySelector("#popup-name").textContent = product.querySelector("h4").textContent;
  document.querySelector("#popup-info").textContent = product.querySelector("p").textContent;
  popup.showModal();
}

for (const tab of tabs) {
  tab.addEventListener("click", function () {
    showCollection(tab.dataset.show);
  });
}

for (const button of document.querySelectorAll(".filter")) {
  button.addEventListener("click", function () {
    filterProducts(button);
  });
}

for (const button of document.querySelectorAll(".product .details-button")) {
  button.addEventListener("click", function () {
    openDetails(button.closest(".product"));
  });
}

document.querySelector("#popup-close").addEventListener("click", function () {
  popup.close();
});

// Clicking the dark area around the popup also closes it
popup.addEventListener("click", function (event) {
  if (event.target === popup) {
    popup.close();
  }
});

// Footer link "Fabrics & Materials" opens the fabrics straight away
const address = new URLSearchParams(window.location.search);
if (address.get("tab") === "fabrics") {
  showCollection("fabrics");
}
