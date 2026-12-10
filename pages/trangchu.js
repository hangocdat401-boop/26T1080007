// Lấy các phần tử cần dùng
const tabs = document.querySelectorAll('.tab');
const products = document.querySelectorAll('.product');
const searchForm = document.querySelector('.search');
const searchInput = searchForm.querySelector('input');

let selectedCategory = 'Tất cả';

// Hiện sản phẩm khớp cả danh mục đang chọn và từ khóa tìm kiếm
function filterProducts() {
  const keyword = searchInput.value.trim().toLowerCase();

  products.forEach(function (product) {
    const category = product.querySelector('small').textContent;
    const name = product.querySelector('h3').textContent.toLowerCase();

    const sameCategory = selectedCategory === 'Tất cả' || category === selectedCategory;
    const sameName = name.includes(keyword);

    product.style.display = sameCategory && sameName ? '' : 'none';
  });
}

// Bấm nút lọc
tabs.forEach(function (tab) {
  tab.addEventListener('click', function () {
    tabs.forEach(function (item) {
      item.classList.remove('active');
    });
    tab.classList.add('active');
    selectedCategory = tab.textContent;
    filterProducts();
  });
});

// Gõ vào ô tìm kiếm
searchInput.addEventListener('input', filterProducts);

// Nhấn Enter thì không tải lại trang
searchForm.addEventListener('submit', function (event) {
  event.preventDefault();
  filterProducts();
});