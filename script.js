const heroImages = [
  {
    src: "assets/hero/hf_20260317_194648_d79d84e8-5e91-462f-b8b6-7d610880cafe.png",
    alt: "Exterior sunset arrival view of Corleones in Parma, Ohio",
  },
  {
    src: "assets/hero/hf_20260317_194709_311bc6f0-1a84-4254-bd80-1693a864021b.jpeg",
    alt: "Closer exterior angle of Corleones at dusk in Parma, Ohio",
  },
];

const signaturePlates = [
  {
    menuId: "pasta",
    layout: "layout-hero",
    title: "Mushroom Pappardelle",
    subtitle: "Prosciutto, salami, cherry tomatoes, caramelized onion",
    src: "assets/food/hf_20260317_195333_4c23e1e1-ab4a-499e-9532-893efafddd79.jpeg",
    alt: "Ribbon pasta with shaved cheese, tomatoes, greens, and cured meat",
  },
  {
    menuId: "cuts",
    layout: "layout-tall",
    title: "Peppercorn Strip",
    subtitle: "Classic cuts with sauce choice and steakhouse weight",
    src: "assets/food/hf_20260317_195517_b77bd721-c9bb-476a-ae56-4b2e54673807.jpeg",
    alt: "Peppercorn crusted steak with creamy sauce and onion straws",
  },
  {
    menuId: "starters",
    layout: "layout-wide",
    title: "Flat Bread Moment",
    subtitle: "A perfect top-row teaser for the starters category",
    src: "assets/food/hf_20260317_195533_95458b38-f644-406c-9590-9da0dd354de7.jpeg",
    alt: "Flat bread with tomatoes, melted cheese, and basil",
  },
  {
    menuId: "salads",
    layout: "layout-small",
    title: "Caprese",
    subtitle: "Bright contrast against the deeper house palette",
    src: "assets/food/hf_20260317_195547_70b25ff6-aa2a-4561-9d57-9af4ad48acfa.jpeg",
    alt: "Caprese salad plated with balsamic drizzle and fresh greens",
  },
  {
    menuId: "signatures",
    layout: "layout-small",
    title: "Veal & Chicken Features",
    subtitle: "Layered, sauced, celebratory house specialties",
    src: "assets/food/hf_20260317_195615_13861b9b-d9d7-4fb6-89a3-69220785aee2.jpeg",
    alt: "Breaded cutlets layered with sauce, basil, peppers, and cheese",
  },
  {
    menuId: "seafood",
    layout: "layout-wide",
    title: "Seafood Spotlight",
    subtitle: "Scallops and richer coastal dishes keep the menu elevated",
    src: "assets/food/hf_20260317_195636_b5d59095-365f-4035-8105-9aaaeb2fb808.jpeg",
    alt: "Seared scallops in a butter sauce",
  },
];

const brunchHighlights = [
  {
    name: "Eggs in Purgatory",
    price: "$16",
    description:
      "A dramatic brunch opener with eggs, marinara, parmesan, basil, and ciabatta energy.",
  },
  {
    name: "Cannoli Stuffed French Toast",
    price: "$16",
    description:
      "The indulgent sweet option that makes the brunch section feel memorable instead of generic.",
  },
  {
    name: "Chicken & Waffles",
    price: "$18",
    description:
      "A comfort-driven brunch anchor with enough visual punch to headline a card.",
  },
  {
    name: "Blackened Shrimp Benedict",
    price: "$21",
    description:
      "Seafood-forward brunch with a richer, more upscale profile than a standard benedict.",
  },
  {
    name: "The Corleones Smash",
    price: "$17",
    description:
      "A brunch burger-style signature with enough personality to feel distinctly Corleones.",
  },
  {
    name: "Italian Mac-N-Cheese",
    price: "$16",
    description:
      "Savory, indulgent, and perfect for reinforcing the restaurant's comfort-luxury identity.",
  },
];

const wineHighlights = [
  {
    label: "Award-winning wine list",
    note: "A clear house signal that supports steaks, seafood, and date-night dining.",
  },
  {
    label: "Classic cocktails",
    note: "Martinis and polished pours fit the room more naturally than trend-chasing drinks.",
  },
  {
    label: "Sunday bottle ritual",
    note: "Select wines at half-price on Sundays keep the bar program tied to weekly habits.",
  },
];

const menuData = [
  {
    id: "starters",
    label: "Starters",
    range: "Open strong",
    title: "Small plates that already know how to start the table.",
    description:
      "The front of the menu is doing exactly what it should: calamari, stuffed peppers, flat breads, bruschetta, and soups that give the site plenty of easy entry points.",
    image: {
      src: "assets/food/hf_20260317_195533_95458b38-f644-406c-9590-9da0dd354de7.jpeg",
      alt: "Flat bread with tomatoes and basil",
    },
    feature: {
      badge: "Starter favorite",
      title: "Calamari Fritti",
      note: "Crispy calamari with house marinara and spicy tomato chutney.",
    },
    items: [
      {
        name: "Calamari Fritti",
        price: "$16",
        note: "Crispy calamari with signature house marinara and spicy tomato chutney.",
      },
      {
        name: "Stuffed Peppers",
        price: "$16",
        note: "Hot banana peppers stuffed with ground veal, sausage, and Fontina over house marinara.",
      },
      {
        name: "Sausage and Peppers",
        price: "$15",
        note: "Sauteed mild Italian sausage with green and red peppers and house marinara.",
      },
      {
        name: "Margherita Flat Bread",
        price: "$15",
        note: "Tomato, fresh mozzarella, olive oil, and fresh basil.",
      },
      {
        name: "Classic Flat Bread",
        price: "$15",
        note: "Pepperoni, sausage, provolone, ricotta, and marinara.",
      },
      {
        name: "Shrimp Sammy",
        price: "$17",
        note: "Macadamia and coconut encrusted Gulf shrimp with sweet chili sauce and pickled red onion.",
      },
      {
        name: "Baked Bruschetta",
        price: "$14",
        note: "Ciabatta baked with herb-marinated tomatoes, Italian cheese blend, and house marinara.",
      },
      {
        name: "Italian Wedding Soup",
        price: "$8",
        note: "Classic Italian soup option alongside the soup of the day and French onion.",
      },
    ],
  },
  {
    id: "salads",
    label: "Salads",
    range: "Bright and layered",
    title: "Fresh contrast without losing the house's richer voice.",
    description:
      "The salad section adds range without breaking the tone of the menu. It still feels generous, dressed, and dinner-worthy.",
    image: {
      src: "assets/food/hf_20260317_195547_70b25ff6-aa2a-4561-9d57-9af4ad48acfa.jpeg",
      alt: "Caprese salad with fresh mozzarella, tomato, and basil",
    },
    feature: {
      badge: "Salad spotlight",
      title: "Mediterranean Salmon Salad",
      note: "A strong bridge between lighter dining and the seafood side of the menu.",
    },
    items: [
      {
        name: "Caprese",
        price: "$16",
        note: "Fresh mozzarella, basil, tomato, aged balsamic, and extra virgin olive oil.",
      },
      {
        name: "Wedge",
        price: "$14",
        note: "Iceberg, tomatoes, red onions, cucumber, bacon, blue cheese, and creamy blue cheese dressing.",
      },
      {
        name: "Mediterranean Salmon Salad",
        price: "$27",
        note: "Grilled salmon, arugula, red onions, artichokes, sun dried tomatoes, almonds, and feta vinaigrette.",
      },
      {
        name: "Pecan Encrusted Chicken Salad",
        price: "$21",
        note: "Mixed greens, cucumber, onions, strawberries, pecan chicken, and honey lime vinaigrette.",
      },
      {
        name: "Classic Caesar",
        price: "$15",
        note: "Add chicken for $21 total or salmon for $27 total.",
      },
    ],
  },
  {
    id: "classics",
    label: "Classic Veal & Chicken",
    range: "The standards",
    title: "The core Italian comfort section still deserves premium treatment.",
    description:
      "Parmigiana, Marsala, and Piccata are familiar enough to anchor the menu and elegant enough to deserve their own spotlight on the site.",
    image: {
      src: "assets/food/hf_20260317_195615_13861b9b-d9d7-4fb6-89a3-69220785aee2.jpeg",
      alt: "Breaded cutlet dish with sauce and garnish",
    },
    feature: {
      badge: "Classic favorite",
      title: "Parmigiana",
      note: "Breaded with provolone and marinara sauce.",
    },
    note:
      "All classic veal and chicken dishes are served with linguine marinara.",
    items: [
      {
        name: "Parmigiana",
        price: "Chicken $28 / Veal $32",
        note: "Breaded with provolone and marinara sauce.",
      },
      {
        name: "Marsala",
        price: "Chicken $28 / Veal $32",
        note: "Lightly floured with fresh mushrooms in Marsala wine.",
      },
      {
        name: "Piccata",
        price: "Chicken $28 / Veal $32",
        note: "Lightly floured with capers and green onions in white wine lemon butter.",
      },
    ],
  },
  {
    id: "seafood",
    label: "Seafood",
    range: "Rich coastal dishes",
    title: "Seafood keeps the menu feeling upscale and occasion-ready.",
    description:
      "This section is one of the biggest reasons the restaurant reads above casual red-sauce territory. Lobster cream, Chilean sea bass, scallop ravioli, and blackened salmon all elevate the mix.",
    image: {
      src: "assets/food/hf_20260317_195636_b5d59095-365f-4035-8105-9aaaeb2fb808.jpeg",
      alt: "Seared scallops in butter sauce",
    },
    feature: {
      badge: "Seafood highlight",
      title: "Scallop Ravioli",
      note: "Pan-seared scallops with crab and lobster ravioli in a lobster cream sauce.",
    },
    items: [
      {
        name: "Sea Bass Allega",
        price: "$40",
        note: "Almond encrusted Chilean sea bass in lemon butter with market fresh vegetables.",
      },
      {
        name: "Calabrese",
        price: "$39",
        note: "Crab meat stuffed scampi with artichokes, grape tomatoes, spinach, and fresh pappardelle.",
      },
      {
        name: "Ferencini",
        price: "$42",
        note: "Shrimp, calamari, clams, and scallops in a lobster chardonnay cream sauce over linguine.",
      },
      {
        name: "Scallop Ravioli",
        price: "$42",
        note: "Sea scallops, crab and lobster ravioli, spinach, and tomatoes in lobster cream sauce.",
      },
      {
        name: "Salmon Loconti",
        price: "$34",
        note: "Blackened salmon with lemon butter caper sauce over sauteed spinach and market vegetables.",
      },
    ],
  },
  {
    id: "cuts",
    label: "Classic Cuts",
    range: "Steakhouse weight",
    title: "The steak and chop section gives Corleones real special-occasion gravity.",
    description:
      "This part of the menu should read like a reason to book a table. The stronger hero photography and gold-toned palette make this category especially valuable on desktop.",
    image: {
      src: "assets/food/hf_20260317_195517_b77bd721-c9bb-476a-ae56-4b2e54673807.jpeg",
      alt: "Peppercorn crusted steak with onion straws and potatoes",
    },
    feature: {
      badge: "Classic cut",
      title: "10 oz. Filet Mignon",
      note: "Choose marinated and grilled, peppercorn encrusted, or mushroom demi-glace.",
    },
    note:
      "Steaks are served with the potato of the day and a market fresh vegetable. Veal chops are listed as O'Sullivani or Kosar preparations.",
    items: [
      {
        name: "14 oz. Center Cut New York Strip Steak",
        price: "$50",
        note: "Choose marinated and grilled with onion straws, peppercorn encrusted, or mushroom demi-glace.",
      },
      {
        name: "10 oz. Filet Mignon",
        price: "$60",
        note: "Served with the potato of the day and market fresh vegetable.",
      },
      {
        name: "Veal Chops O'Sullivani",
        price: "$48",
        note: "Breaded 14-ounce bone-in veal chop with diced prosciutto and tomato in a light cream sauce.",
      },
      {
        name: "Veal Chops Kosar",
        price: "$48",
        note: "Grilled bone-in chop with peppers, onions, kalamata olives, Genoa salami, and Maytag blue in aglio e olio.",
      },
    ],
  },
  {
    id: "signatures",
    label: "Veal & Chicken Features",
    range: "House signatures",
    title: "The chef-driven features are where the menu gets theatrical.",
    description:
      "These layered veal and chicken dishes are the strongest argument for giving Corleones a richer design language than a basic neighborhood restaurant site.",
    image: {
      src: "assets/food/hf_20260317_195615_13861b9b-d9d7-4fb6-89a3-69220785aee2.jpeg",
      alt: "Layered cutlet dish with creamy sauce, basil, and peppers",
    },
    feature: {
      badge: "Signature feature",
      title: "Gotti",
      note: "Milk-fed veal layered with crab meat stuffing, mushrooms, tomatoes, and sherry basil pesto sauce.",
    },
    note:
      "All veal and chicken dishes in this section are served with linguine marinara.",
    items: [
      {
        name: "Gotti",
        price: "$36",
        note: "Milk-fed veal, breaded, with crab meat stuffing, provolone, mushrooms, and diced tomatoes in sherry basil pesto sauce.",
      },
      {
        name: "Sinatra",
        price: "$34",
        note: "Milk-fed veal with spinach, ricotta, eggplant, provolone, and marinara.",
      },
      {
        name: "Trivisonno",
        price: "$34",
        note: "Veal medallions layered with prosciutto, fresh mozzarella, basil, roasted red peppers, and sherry cream sauce.",
      },
      {
        name: "Fratello",
        price: "$34",
        note: "Milk-fed veal layered with prosciutto, eggplant, and provolone in house marinara.",
      },
      {
        name: "Liza",
        price: "$29",
        note: "Sauteed chicken encrusted with pine nuts and Asiago in Romano chardonnay cream sauce.",
      },
      {
        name: "Luciano",
        price: "$29",
        note: "Lightly floured chicken with artichoke hearts, spinach, diced tomatoes, and capers in roasted red pepper sauce.",
      },
    ],
  },
  {
    id: "pasta",
    label: "Pasta & House Favorites",
    range: "Comfort with polish",
    title: "The pasta section is broad enough to carry a whole homepage mood.",
    description:
      "This is where the site can feel lush and menu-forward at the same time: house lasagna, vodka sauce, gnocchi, mac-n-cheese, and pappardelle all support a more editorial presentation.",
    image: {
      src: "assets/food/hf_20260317_195333_4c23e1e1-ab4a-499e-9532-893efafddd79.jpeg",
      alt: "House pasta with tomatoes, greens, and shaved cheese",
    },
    feature: {
      badge: "Pasta spotlight",
      title: "Mushroom Pappardelle",
      note: "A strong visual signature for the site with caramelized onion, spinach, tomatoes, prosciutto, and salami.",
    },
    items: [
      {
        name: "Penne Alla Siciliana",
        price: "$26",
        note: "Italian sausage and chicken with peppers and onions in lightly spiced aglio e olio over penne.",
      },
      {
        name: "Homemade Lasagna",
        price: "$24",
        note: "Fresh spinach, ricotta, imported Parmesan-Romano, and provolone finished with marinara.",
      },
      {
        name: "Penne Alla Vodka",
        price: "$23",
        note: "Sweet onions flamed in vodka with spicy marinara cream sauce. Add meatball or sausage for $5, grilled chicken for $6.",
      },
      {
        name: "Linguine Marinara",
        price: "$23",
        note: "Served with a meatball or sausage.",
      },
      {
        name: "Gnocchi",
        price: "$24",
        note: "Potato dumplings with mushrooms, onions, spinach, and pancetta in garlic butter sauce.",
      },
      {
        name: "Italian Mac-N-Cheese",
        price: "$23",
        note: "Cavatappi with mozzarella, provolone, Parmesan, Pecorino-Romano, Asiago, and crispy pancetta.",
      },
      {
        name: "Mushroom Pappardelle",
        price: "$23",
        note: "Mushrooms, caramelized onions, spinach, cherry tomatoes, prosciutto, and salami in aglio e olio.",
      },
      {
        name: "Fettuccine Alfredo",
        price: "$24",
        note: "Creamy Alfredo with grilled chicken, artichokes, and broccoli.",
      },
    ],
  },
  {
    id: "vegan",
    label: "Vegan & Gluten-Free",
    range: "Not an afterthought",
    title: "Even the lighter side of the menu still feels composed.",
    description:
      "The vegan and gluten-free section is small, but it helps the site communicate thoughtfulness and range without straying from the overall aesthetic.",
    image: {
      src: "assets/food/hf_20260317_195547_70b25ff6-aa2a-4561-9d57-9af4ad48acfa.jpeg",
      alt: "Fresh plate with basil and tomato",
    },
    feature: {
      badge: "Inclusive menu",
      title: "Portobello Steak",
      note: "Vegetable-forward but still plated like a real entree.",
    },
    items: [
      {
        name: "Portobello Steak",
        price: "$21",
        note: "Portobello, eggplant, zucchini, tomato, spinach, and squash stacked and drizzled with balsamic reduction.",
      },
      {
        name: "Vegan Stuffed Peppers",
        price: "$20",
        note: "Hot banana peppers stuffed with ratatouille and quinoa in house marinara.",
      },
    ],
  },
  {
    id: "desserts",
    label: "A La Carte & Dessert",
    range: "Finish well",
    title: "The finishing section keeps the experience feeling complete.",
    description:
      "Sauces, sides, vegetables, proteins, and desserts all matter here because they make the site feel useful for real diners, not just pretty.",
    image: {
      src: "assets/food/hf_20260317_195533_95458b38-f644-406c-9590-9da0dd354de7.jpeg",
      alt: "Flat bread with tomato and basil used as menu accent image",
    },
    feature: {
      badge: "Sweet finish",
      title: "Tiramisu and Cannolis",
      note: "Desserts are mostly $12 each, with cannolis at $10.",
    },
    note:
      "A la carte sauces range from $5 to $8. Specialty sides include Italian Mac-N-Cheese for $9 and potato of the day for $6.",
    items: [
      {
        name: "Pasta Sauces",
        price: "$5 to $8",
        note: "House marinara $5, aglio e olio $8, Alfredo $8, blush $8, vodka $8.",
      },
      {
        name: "Add-On Meats",
        price: "$5 to $6",
        note: "Meatball $5, sausage $5, grilled chicken $6.",
      },
      {
        name: "Vegetables",
        price: "$5 to $7",
        note: "Broccoli, asparagus, grilled vegetables, sauteed spinach, or vegetable of the day.",
      },
      {
        name: "House Side Salad",
        price: "$4",
        note: "A simple add-on for guests building out a dinner order.",
      },
      {
        name: "Desserts",
        price: "$12 each",
        note: "Raspberry cheesecake, lemon cheesecake, Oreo chocolate cake, and tiramisu.",
      },
      {
        name: "Cannolis",
        price: "$10",
        note: "The one dessert priced separately and a useful callout near the end of the page.",
      },
    ],
  },
];

const heroImage = document.getElementById("hero-image");
const heroButtons = Array.from(document.querySelectorAll(".hero-option"));
const platesGrid = document.getElementById("plates-grid");
const menuNav = document.getElementById("menu-nav");
const menuStage = document.getElementById("menu-stage");
const brunchGrid = document.getElementById("brunch-grid");
const wineList = document.getElementById("wine-list");
const navToggle = document.querySelector(".nav-toggle");
const topNav = document.getElementById("site-nav");
const mailingForm = document.getElementById("mailing-form");
const mailingEmail = document.getElementById("mailing-email");
const formStatus = document.getElementById("form-status");

let activeHeroIndex = 0;
let activeMenuId = menuData[0].id;

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let revealObserver = null;

if (!reducedMotion) {
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
    },
  );
}

function registerReveals(scope = document) {
  const revealTargets = scope.querySelectorAll(".reveal:not([data-reveal-ready])");

  revealTargets.forEach((target) => {
    target.dataset.revealReady = "true";

    if (revealObserver) {
      revealObserver.observe(target);
      return;
    }

    target.classList.add("is-visible");
  });
}

function setHeroImage(index) {
  const nextHero = heroImages[index];

  if (!nextHero || index === activeHeroIndex) {
    return;
  }

  activeHeroIndex = index;
  heroImage.style.opacity = "0.2";

  window.setTimeout(() => {
    heroImage.src = nextHero.src;
    heroImage.alt = nextHero.alt;
  }, 120);

  heroButtons.forEach((button) => {
    button.classList.toggle(
      "is-active",
      Number(button.dataset.heroIndex) === index,
    );
  });
}

heroImage.addEventListener("load", () => {
  heroImage.style.opacity = "1";
});

heroButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setHeroImage(Number(button.dataset.heroIndex));
  });
});

function renderSignaturePlates() {
  platesGrid.innerHTML = signaturePlates
    .map(
      (plate) => `
        <button class="plate-card ${plate.layout} reveal" type="button" data-menu-id="${plate.menuId}">
          <img src="${plate.src}" alt="${plate.alt}" />
          <span class="plate-copy">
            <strong>${plate.title}</strong>
            <span>${plate.subtitle}</span>
          </span>
        </button>
      `,
    )
    .join("");

  platesGrid.querySelectorAll(".plate-card").forEach((card) => {
    card.addEventListener("click", () => {
      const { menuId } = card.dataset;
      setActiveMenu(menuId);
      document
        .querySelector(".dinner-menu-section")
        .scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    });
  });

  registerReveals(platesGrid);
}

function renderMenuNav() {
  menuNav.innerHTML = menuData
    .map(
      (category) => `
        <button class="menu-pill ${category.id === activeMenuId ? "is-active" : ""}" type="button" data-menu-id="${category.id}">
          <strong>${category.label}</strong>
          <span>${category.range}</span>
        </button>
      `,
    )
    .join("");

  menuNav.querySelectorAll(".menu-pill").forEach((button) => {
    button.addEventListener("click", () => {
      setActiveMenu(button.dataset.menuId);
    });
  });
}

function renderMenuStage() {
  const category =
    menuData.find((entry) => entry.id === activeMenuId) ?? menuData[0];

  const itemsMarkup = category.items
    .map(
      (item) => `
        <article class="menu-item">
          <div class="menu-item-top">
            <h3>${item.name}</h3>
            <span class="menu-price">${item.price}</span>
          </div>
          <p>${item.note}</p>
        </article>
      `,
    )
    .join("");

  menuStage.innerHTML = `
    <div class="menu-stage-header">
      <div class="menu-stage-copy">
        <span class="feature-chip">${category.feature.badge}</span>
        <h2>${category.title}</h2>
        <p>${category.description}</p>
        <p><strong>${category.feature.title}</strong> - ${category.feature.note}</p>
      </div>
      <figure class="menu-stage-figure">
        <img src="${category.image.src}" alt="${category.image.alt}" />
      </figure>
    </div>
    <div class="menu-stage-grid">${itemsMarkup}</div>
    ${
      category.note
        ? `<div class="menu-note"><strong>House note:</strong> ${category.note}</div>`
        : ""
    }
  `;
}

function setActiveMenu(menuId) {
  if (!menuData.some((category) => category.id === menuId)) {
    return;
  }

  activeMenuId = menuId;
  renderMenuNav();
  renderMenuStage();
}

function renderBrunchCards() {
  brunchGrid.innerHTML = brunchHighlights
    .map(
      (item) => `
        <article class="brunch-card panel reveal">
          <span class="item-price">${item.price}</span>
          <h3>${item.name}</h3>
          <p>${item.description}</p>
        </article>
      `,
    )
    .join("");

  registerReveals(brunchGrid);
}

function renderWineHighlights() {
  wineList.innerHTML = wineHighlights
    .map(
      (item) => `
        <div class="wine-pill">
          <strong>${item.label}</strong>
          <span>${item.note}</span>
        </div>
      `,
    )
    .join("");
}

function closeNav() {
  document.body.dataset.navOpen = "false";
  navToggle.setAttribute("aria-expanded", "false");
}

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const nextValue = document.body.dataset.navOpen !== "true";
    document.body.dataset.navOpen = String(nextValue);
    navToggle.setAttribute("aria-expanded", String(nextValue));
  });
}

topNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeNav);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 840) {
    closeNav();
  }
});

if (mailingForm) {
  mailingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = mailingEmail.value.trim();

    if (!email) {
      formStatus.textContent = "Enter an email address to continue.";
      return;
    }

    const subject = encodeURIComponent("Mailing list signup");
    const body = encodeURIComponent(
      `Please add ${email} to the Corleones mailing list.`,
    );

    formStatus.textContent =
      "Opening an email draft so this signup spot stays useful before a newsletter platform is connected.";

    window.location.href = `mailto:info@corleonescleveland.com?subject=${subject}&body=${body}`;
    mailingForm.reset();
  });
}

renderSignaturePlates();
renderMenuNav();
renderMenuStage();
renderBrunchCards();
renderWineHighlights();
registerReveals();
closeNav();
