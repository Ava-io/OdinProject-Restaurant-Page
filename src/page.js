// import heroImage from "../../Restaurant-Page/src/backg.jpg";

// heroImage.src = heroImage;

export function pageLoader() {
  const hero = document.createElement("section");
  hero.className = "hero";
  hero.id = "home";

  // left side div
  const heroText = document.createElement("div");
  heroText.className = "hero-text";

  // eyebrow
  const eyebrow = document.createElement("p");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = "Lagos. Est. 2024";

  const title = document.createElement("h1");
  title.innerHTML = "Fire, salt<br />&amp; <span>slow</span> flavor.";

  const description = document.createElement("p");
  description.textContent =
    "Wood-fired plates built around bright spices, sharp herbs and good company. Small menu, big flavor, every night";

  const button = document.createElement("a");
  button.href = "#menu";
  button.className = "btn btn-primary";
  button.textContent = "View Menu";
  heroText.appendChild(eyebrow);
  heroText.appendChild(title);
  heroText.appendChild(description);
  heroText.appendChild(button);

  // right-side-div
  const heroImageWrap = document.createElement("img");
  heroImageWrap.className = "hero-image";

  const heroImage = document.createElement("img");
  heroImage.alt = "Wood-fired dish at Ember & Salt";
  heroImage.src = "backg.jpg";

  heroImageWrap.appendChild(heroImage);

  hero.appendChild(heroText);
  hero.appendChild(heroImageWrap);

  document.getElementById("content").appendChild(hero);
}
