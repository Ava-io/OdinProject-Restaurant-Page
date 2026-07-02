export function contactLoader() {
  const contact = document.createElement("section");
  contact.className = "reserve";
  contact.id = "contact";

  const bg = document.createElement("div");
  bg.className = "reserve-bg";

  const inner = document.createElement("div");
  inner.className = "reserve-inner";

  const title = document.createElement("h2");
  title.textContent = "Reserve a Table";

  const text = document.createElement("p");
  text.textContent =
    "Walk-ins welcome, but we hold tables for 15 minutes past booking time.";

  const button = document.createElement("a");
  button.href = "tel:+2340000000";
  button.className = "btn btn-primary";
  button.textContent = "Call to Book";

  inner.appendChild(title);
  inner.appendChild(text);
  inner.appendChild(button);

  contact.appendChild(bg);
  contact.appendChild(inner);

  document.getElementById("content").appendChild(contact);
}
