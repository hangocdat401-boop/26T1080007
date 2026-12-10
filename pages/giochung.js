// Dùng chung cho mọi trang: lưu giỏ hàng bằng localStorage
const SAN_PHAM = {
  'iPhone 16 Pro': { price: 27990000, image: '../assets/images/iphone-16-11.jpg', info: '256 GB • Titan tự nhiên' },
  'MacBook Air 13” M4': { price: 24990000, image: '../assets/images/macbook.jpg', info: '16 GB RAM • SSD 256 GB' },
  'Sony WH-1000XM5': { price: 6490000, image: '../assets/images/sony-wh.jpg', info: 'Chống ồn chủ động • Đen' },
  'Apple Watch Series 10': { price: 9490000, image: '../assets/images/watch.webp', info: '42 mm • GPS • Đen' },
};

// Giỏ hàng có dạng { 'Tên sản phẩm': số lượng }
function getCart() {
  try {
    return JSON.parse(localStorage.getItem('cart')) || {};
  } catch (error) {
    return {};
  }
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const total = Object.values(getCart()).reduce((sum, qty) => sum + qty, 0);
  const badge = document.querySelector('.cart-count');
  if (badge) {
    badge.textContent = total;
  }
}

function addToCart(name) {
  const cart = getCart();
  cart[name] = (cart[name] || 0) + 1;
  saveCart(cart);
}

// Nút "+" trên thẻ sản phẩm và hai nút ở trang chi tiết
document.querySelectorAll('.add, .actions button').forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest('.product');
    const detailHeading = document.querySelector('.detail-info h1');
    const name = card
      ? card.querySelector('h3').textContent.trim()
      : detailHeading
        ? detailHeading.textContent.trim()
        : '';

    if (!name) return;
    addToCart(name);

    if (button.classList.contains('btn-buy')) {
      location.href = 'giohang.html';
    } else if (!card) {
      const msg = document.querySelector('#message');
      if (msg) msg.textContent = 'Đã thêm vào giỏ hàng.';
    }
  });
});

updateCartCount();
// Cập nhật lại khi bấm nút quay lại của trình duyệt
window.addEventListener('pageshow', updateCartCount);