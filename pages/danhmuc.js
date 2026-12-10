const list = document.querySelector('.products');
const products = Array.from(document.querySelectorAll('.product'));
const categories = document.querySelectorAll('.category');
const priceChecks = document.querySelectorAll('.price-check');
const sortSelect = document.querySelector('#sort');
const searchForm = document.querySelector('.search');
const searchInput = searchForm.querySelector('input');

let selectedCategory = 'Tất cả sản phẩm';

// Lọc theo danh mục, khoảng giá và từ khóa
function filterProducts() {
  const keyword = searchInput.value.trim().toLowerCase();
  const checked = Array.from(priceChecks).filter((box) => box.checked);
  let count = 0;

  products.forEach((product) => {
    const category = product.querySelector('small').textContent;
    const name = product.querySelector('h3').textContent.toLowerCase();
    const price = Number(product.dataset.price);

    const okCategory =
      selectedCategory === 'Tất cả sản phẩm' || category === selectedCategory;
    const okName = name.includes(keyword);
    const okPrice =
      checked.length === 0 ||
      checked.some((box) => price >= box.dataset.min && price <= box.dataset.max);

    const visible = okCategory && okName && okPrice;
    product.style.display = visible ? '' : 'none';
    if (visible) count++;
  });

  document.querySelector('#result').textContent =
    `${selectedCategory} · ${count} kết quả`;
  document.querySelector('#empty').hidden = count > 0;
}

// Sắp xếp theo giá
function sortProducts() {
  const sorted = [...products];

  if (sortSelect.value === 'low') {
    sorted.sort((a, b) => a.dataset.price - b.dataset.price);
  } else if (sortSelect.value === 'high') {
    sorted.sort((a, b) => b.dataset.price - a.dataset.price);
  }

  sorted.forEach((product) => list.appendChild(product));
}

categories.forEach((button) => {
  button.addEventListener('click', () => {
    categories.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    selectedCategory = button.dataset.category;
    filterProducts();
  });
});

priceChecks.forEach((box) => box.addEventListener('change', filterProducts));
sortSelect.addEventListener('change', sortProducts);
searchInput.addEventListener('input', filterProducts);
searchForm.addEventListener('submit', (event) => event.preventDefault());