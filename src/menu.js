export function menuLoader() {
  const menu = document.createElement("section");
  menu.className = "menu";
  menu.id = "menu";

  const heading = document.createElement("div");
  heading.className = "section-heading";

  const eyebrow = document.createElement("p");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = "What we are cooking";

  const title = document.createElement("h2");
  title.textContent = "The Menu";

  heading.appendChild(eyebrow);
  heading.appendChild(title);

  const grid = document.createElement("div");
  grid.className = "menu-grid";

  const dishes = [
    {
      name: "Suya-Spiced Basmati Rice",
      price: "25,000",
      desc: "Wood-fired,  charred edges, house pepper rub.",
    },
    {
      name: "Smoked Jollof",
      price: "₦8,000",
      desc: "Slow-smoked tomato base, crispy rice bottom.",
    },
    {
      name: "Grilled Catfish",
      price: "₦14,000",
      desc: "Citrus marinade, scotch bonnet glaze.",
    },
  ];

  dishes.forEach((dish) => {
    const card = document.createElement("div");
    card.className = "menu-card";

    const top = document.createElement("div");
    top.className = "menu-card-top";

    const name = document.createElement("h3");
    name.textContent = dish.name;

    const price = document.createElement("span");
    price.className = "price";
    price.textContent = dish.price;

    top.appendChild(name);
    top.appendChild(price);

    const desc = document.createElement("p");
    desc.textContent = dish.desc;

    card.appendChild(top);
    card.appendChild(desc);
    grid.appendChild(card);
  });

  menu.appendChild(heading);
  menu.appendChild(grid);

  document.getElementById("content").appendChild(menu);
}
