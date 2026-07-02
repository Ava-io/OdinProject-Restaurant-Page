import { pageLoader } from "./page.js";
import "./template.css";
import { menuLoader } from "./menu.js";
import { contactLoader } from "./contact.js";
import { aboutLoader } from "./about.js";

const content = document.getElementById("content");

function clearContent() {
  content.innerHTML = "";
}

document.querySelectorAll(".nav-links button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const tab = btn.dataset.tab;
    clearContent();

    if (tab === "home") pageLoader();
    else if (tab === "menu") menuLoader();
    else if (tab === "about") aboutLoader();
    else if (tab === "contact") contactLoader();
  });
});

pageLoader();
