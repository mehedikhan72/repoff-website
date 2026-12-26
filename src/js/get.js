// Store buttons without an address yet: say so, instead of going nowhere.
const soon = document.getElementById("soon");
for (const link of document.querySelectorAll("[data-soon]")) {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    document.getElementById("soon-phone").textContent = link.dataset.soon;
    soon.showModal();
  });
}
soon.addEventListener("click", (event) => { if (event.target === soon) soon.close(); });
