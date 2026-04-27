const products = [
  {
    name: "سماعة بلوتوث ANC",
    platform: "Amazon",
    category: "إلكترونيات",
    rating: 4.7,
    price: "$79",
    link: "https://www.amazon.com/?tag=your-affiliate-id",
  },
  {
    name: "خلاط مطبخ 1200 واط",
    platform: "Noon",
    category: "منزل",
    rating: 4.4,
    price: "$95",
    link: "https://www.noon.com/uae-en/?utm_source=affiliate",
  },
  {
    name: "ساعة ذكية رياضية",
    platform: "AliExpress",
    category: "إلكترونيات",
    rating: 4.3,
    price: "$42",
    link: "https://www.aliexpress.com/?aff_fcid=your-id",
  },
  {
    name: "سيروم فيتامين C",
    platform: "eBay",
    category: "جمال",
    rating: 4.5,
    price: "$24",
    link: "https://www.ebay.com/",
  },
  {
    name: "مكنسة روبوت ذكية",
    platform: "Amazon",
    category: "منزل",
    rating: 4.6,
    price: "$229",
    link: "https://www.amazon.com/?tag=your-affiliate-id",
  },
  {
    name: "مجفف شعر احترافي",
    platform: "Noon",
    category: "جمال",
    rating: 4.2,
    price: "$38",
    link: "https://www.noon.com/uae-en/?utm_source=affiliate",
  },
];

const productGrid = document.getElementById("productGrid");
const platformFilter = document.getElementById("platformFilter");
const categoryFilter = document.getElementById("categoryFilter");

function renderProducts(list) {
  productGrid.innerHTML = "";

  if (!list.length) {
    productGrid.innerHTML = "<p>لا توجد منتجات مطابقة للفلاتر الحالية.</p>";
    return;
  }

  list.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product";
    card.innerHTML = `
      <h3>${product.name}</h3>
      <div class="meta">
        <span class="pill">${product.platform}</span>
        <span>⭐ ${product.rating}</span>
      </div>
      <small>الفئة: ${product.category}</small>
      <p><strong>${product.price}</strong></p>
      <a class="btn primary" href="${product.link}" target="_blank" rel="noopener noreferrer">عرض السعر الآن</a>
    `;

    productGrid.appendChild(card);
  });
}

function applyFilters() {
  const selectedPlatform = platformFilter.value;
  const selectedCategory = categoryFilter.value;

  const filtered = products.filter((product) => {
    const platformMatch =
      selectedPlatform === "all" || product.platform === selectedPlatform;
    const categoryMatch =
      selectedCategory === "all" || product.category === selectedCategory;

    return platformMatch && categoryMatch;
  });

  renderProducts(filtered);
}

platformFilter.addEventListener("change", applyFilters);
categoryFilter.addEventListener("change", applyFilters);

const subscribeForm = document.getElementById("subscribeForm");
const emailInput = document.getElementById("emailInput");
const subscribeMsg = document.getElementById("subscribeMsg");

subscribeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = emailInput.value.trim();

  if (!email.includes("@") || email.length < 6) {
    subscribeMsg.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
    subscribeMsg.style.color = "#b91c1c";
    return;
  }

  subscribeMsg.textContent = `تم الاشتراك بنجاح: ${email}`;
  subscribeMsg.style.color = "#166534";
  subscribeForm.reset();
});

renderProducts(products);
