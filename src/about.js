export function aboutLoader() {
  const about = document.createElement("section");
  about.className = "about";
  about.id = "about";

  const inner = document.createElement("div");
  inner.className = "about-inner";

  const eyebrow = document.createElement("p");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = "Our Story";

  const title = document.createElement("h2");
  title.textContent = "About Ember & Salt";

  const text = document.createElement("p");
  text.textContent =
    "We started in a shipping container with one grill and a stack of borrowed spice jars. Today it's a full kitchen, but the philosophy hasn't changed: real fire, real ingredients, no shortcuts.";

  inner.appendChild(eyebrow);
  inner.appendChild(title);
  inner.appendChild(text);
  about.appendChild(inner);

  document.getElementById("content").appendChild(about);
}
