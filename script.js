
// AURA — Атырлардын маалыматтары

const perfumes = [
  {
    id: 1,
    name: "Rose Elegance",
    category: "women",
    description: "Назик гүл жыты",
    price: 4500,
    tag: "ПОПУЛЯРДУУ",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700"
  },
  {
    id: 2,
    name: "Noir Intense",
    category: "men",
    description: "Терең жана күчтүү жыт",
    price: 5200,
    tag: "ЖАҢЫ",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=700"
  },
  {
    id: 3,
    name: "Golden Aura",
    category: "unisex",
    description: "Жылуу жана жагымдуу жыт",
    price: 6000,
    tag: "PREMIUM",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=700"
  },
  {
    id: 4,
    name: "Velvet Bloom",
    category: "women",
    description: "Гүлдөрдүн назик композициясы",
    price: 3900,
    tag: "СУНУШТАЛАТ",
    image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=700"
  },
  {
    id: 5,
    name: "Royal Oud",
    category: "men",
    description: "Классикалык жана өзгөчө жыт",
    price: 7500,
    tag: "EXCLUSIVE",
    image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=700"
  },
  {
    id: 6,
    name: "Pure Essence",
    category: "unisex",
    description: "Жеңил жана таза жыт",
    price: 4800,
    tag: "ЖАҢЫ",
    image: "https://images.unsplash.com/photo-1592945403407-9caf3e5a6b44?w=700"
  }
];

// HTML элементтерин алуу

const productList = document.getElementById("productList");
const filters = document.getElementById("filters");
const searchInput = document.getElementById("searchInput");

const cartButton = document.getElementById("cartButton");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");

const toast = document.getElementById("toast");
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

// Себет

let cart = JSON.parse(localStorage.getItem("auraCart") || "[]");

let currentCategory = "all";
let searchText = "";

// Бааны кооз форматта көрсөтүү

function formatPrice(price) {
  return price.toLocaleString("ru-RU") + " сом";
}

// Атырларды экранга чыгаруу

function renderProducts() {
  const filteredPerfumes = perfumes.filter(perfume => {
    const matchesCategory =
      currentCategory === "all" ||
      perfume.category === currentCategory;

    const matchesSearch =
      perfume.name.toLowerCase().includes(searchText) ||
      perfume.description.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  if (filteredPerfumes.length === 0) {
    productList.innerHTML =
      '<p class="empty-message">Бул боюнча атыр табылган жок.</p>';
    return;
  }

  productList.innerHTML = filteredPerfumes.map(perfume => `
    <article class="product-card">
      <div class="product-image">
        <img src="${perfume.image}" alt="${perfume.name}" loading="lazy">
        <span class="product-tag">${perfume.tag}</span>
      </div>

      <div class="product-info">
        <h3>${perfume.name}</h3>
        <p>${perfume.description}</p>

        <div class="product-bottom">
          <span class="price">${formatPrice(perfume.price)}</span>
          <button class="add-button" data-id="${perfume.id}">
            + Себетке кошуу
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

// Категория тандоо

filters.addEventListener("click", event => {
  const button = event.target.closest(".filter");

  if (!button) return;

  document.querySelectorAll(".filter").forEach(filter => {
    filter.classList.remove("active");
  });

  button.classList.add("active");

  currentCategory = button.dataset.category;

  renderProducts();
});

// Издөө

searchInput.addEventListener("input", event => {
  searchText = event.target.value.toLowerCase().trim();
  renderProducts();
});

// Билдирүү чыгаруу

let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

// Себетти сактоо

function saveCart() {
  localStorage.setItem("auraCart", JSON.stringify(cart));
  updateCart();
}

// Себетке кошуу

productList.addEventListener("click", event => {
  const button = event.target.closest(".add-button");

  if (!button) return;

  const id = Number(button.dataset.id);

  const perfume = perfumes.find(item => item.id === id);

  if (!perfume) return;

  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      id: perfume.id,
      name: perfume.name,
      price: perfume.price,
      image: perfume.image,
      quantity: 1
    });
  }

  saveCart();
  showToast(perfume.name + " себетке кошулду!");
});

// Себеттин мазмунун жаңыртуу

function updateCart() {
  const totalCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  cartCount.textContent = totalCount;
  cartTotal.textContent = formatPrice(totalPrice);

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-message">Себетиңиз азырынча бош.</p>';
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">

        <div>
          <h4>${item.name}</h4>
          <p>${formatPrice(item.price)}</p>

          <div class="quantity">
            <button data-action="minus" data-id="${item.id}">−</button>
            <span>${item.quantity}</span>
            <button data-action="plus" data-id="${item.id}">+</button>
          </div>
        </div>

        <button class="remove-item"
          data-action="remove"
          data-id="${item.id}"
          aria-label="Өчүрүү">×</button>
      </div>
    `).join("");
  }

  checkoutButton.disabled = cart.length === 0;
  checkoutButton.style.opacity = cart.length === 0 ? ".5" : "1";
}

// Себеттеги товарлардын санын өзгөртүү

cartItems.addEventListener("click", event => {
  const button = event.target.closest("button");

  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;

  const item = cart.find(product => product.id === id);

  if (!item) return;

  if (action === "plus") {
    item.quantity++;
  }

  if (action === "minus") {
    item.quantity--;

    if (item.quantity <= 0) {
      cart = cart.filter(product => product.id !== id);
    }
  }

  if (action === "remove") {
    cart = cart.filter(product => product.id !== id);
  }

  saveCart();
});

// Себетти ачуу жана жабуу

cartButton.addEventListener("click", () => {
  cartOverlay.classList.add("open");
});

closeCart.addEventListener("click", () => {
  cartOverlay.classList.remove("open");
});

cartOverlay.addEventListener("click", event => {
  if (event.target === cartOverlay) {
    cartOverlay.classList.remove("open");
  }
});

// Заказ берүү — демо функция

checkoutButton.addEventListener("click", () => {
  if (cart.length === 0) return;

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  alert(
    "Заказыңыз даярдалды!\n\n" +
    "Товарлардын саны: " +
    cart.reduce((sum, item) => sum + item.quantity, 0) +
    "\nЖалпы сумма: " + formatPrice(total) +
    "\n\nБул демо-сайт. Чыныгы заказ азырынча жөнөтүлбөйт."
  );

  cart = [];
  saveCart();
  cartOverlay.classList.remove("open");
});

// Телефондогу меню

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("open");
});

navbar.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("open");
  });
});

// Бөлүмдөрдүн анимациясы

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// Сайт ачылганда функцияларды иштетүү

renderProducts();
updateCart();
