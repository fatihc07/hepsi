const categories = [
  { title: "Elektronik", img: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=300&q=80" },
  { title: "Moda", img: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=300&q=80" },
  { title: "Ev & Yaşam", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=300&q=80" },
  { title: "Spor", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=300&q=80" },
  { title: "Kozmetik", img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=300&q=80" },
  { title: "Kitap", img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=300&q=80" },
  { title: "Aksesuar", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=300&q=80" },
  { title: "Oyuncak", img: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=300&q=80" }
];

const products = [
  {
    title: "Mekanik Oyuncu Klavyesi RGB",
    rating: "4.8 (312)",
    installment: "6 x 316 TL Taksit",
    price: "1.899 TL",
    img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=400&q=80"
  },
  {
    title: "Ergonomik Çalışma Sandalyesi",
    rating: "4.6 (185)",
    installment: "9 x 499 TL Taksit",
    price: "4.490 TL",
    img: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=400&q=80"
  },
  {
    title: "Minimalist Sırt Çantası 22L",
    rating: "4.9 (420)",
    installment: "3 x 399 TL Taksit",
    price: "1.199 TL",
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80"
  },
  {
    title: "Otomatik Espresso Makinesi",
    rating: "4.7 (264)",
    installment: "12 x 624 TL Taksit",
    price: "7.490 TL",
    img: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=400&q=80"
  }
];

let cartTotal = 0;

function renderCategories() {
  const strip = document.getElementById("categoryStrip");
  strip.innerHTML = categories.map(c => `
    <div class="category-card card border-0 shadow-sm text-center flex-shrink-0">
      <img src="${c.img}" class="card-img-top rounded-top" alt="${c.title}">
      <div class="card-body p-2">
        <span class="small fw-semibold">${c.title}</span>
      </div>
    </div>
  `).join("");
}

function renderProducts(list) {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = list.map(p => `
    <div class="col-12 col-sm-6 col-lg-3">
      <div class="card product-card h-100 border">
        <img src="${p.img}" class="card-img-top" alt="${p.title}">
        <div class="card-body d-flex flex-column">
          <h3 class="h6 fw-semibold mb-1">${p.title}</h3>
          <div class="small text-warning mb-1">
            <i class="bi bi-star-fill"></i> <span class="text-dark">${p.rating}</span>
          </div>
          <div class="small text-muted mb-3">${p.installment}</div>
          <div class="mt-auto d-flex align-items-center justify-content-between">
            <span class="product-price">${p.price}</span>
            <button class="btn btn-sm btn-outline-success" onclick="addToCart()">Ekle</button>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

function scrollCategories(amount) {
  document.getElementById("categoryStrip").scrollBy({ left: amount, behavior: "smooth" });
}

function addToCart() {
  cartTotal += 1;
  document.getElementById("cartCount").textContent = cartTotal;
}

document.getElementById("searchInput").addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  renderProducts(products.filter(p => p.title.toLowerCase().includes(q)));
});

renderCategories();
renderProducts(products);
