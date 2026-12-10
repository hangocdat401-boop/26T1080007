const itemList = document.querySelector('#items');

// Đổi số thành dạng 27.990.000 ₫
function money(number) {
  return number.toLocaleString('vi-VN') + ' ₫';
}

// Vẽ lại danh sách sản phẩm và tổng tiền
function showCart() {
  const cart = getCart();
  const names = Object.keys(cart).filter((name) => SAN_PHAM[name]);
  let total = 0;
  let count = 0;

  itemList.innerHTML = '';

  names.forEach((name) => {
    const product = SAN_PHAM[name];
    const qty = cart[name];
    total += product.price * qty;
    count += qty;

    itemList.innerHTML += `
      <div class="item" data-name="${name}">
        <img src="${product.image}" alt="${name}">
        <div>
          <h3>${name}</h3>
          <p>${product.info}</p>
          <button type="button" data-action="remove">Xóa sản phẩm</button>
        </div>
        <div class="quantity">
          <button type="button" data-action="minus" aria-label="Giảm">−</button>
          <span>${qty}</span>
          <button type="button" data-action="plus" aria-label="Tăng">+</button>
        </div>
        <strong>${money(product.price * qty)}</strong>
      </div>`;
  });

  if (names.length === 0) {
    itemList.innerHTML = '<p class="empty">Giỏ hàng đang trống.</p>';
  }

  document.querySelector('#count').textContent = `${count} sản phẩm`;
  document.querySelector('#subtotal').textContent = money(total);
  document.querySelector('#total').textContent = money(total);
  document.querySelector('#shipping').textContent = total >= 500000 ? 'Miễn phí' : '—';
  document.querySelector('#free-note').hidden = total < 500000;
  document.querySelector('#checkout').disabled = total === 0;
}

// Bấm −, + hoặc Xóa
itemList.addEventListener('click', (event) => {
  const action = event.target.dataset.action;
  if (!action) return;

  const itemEl = event.target.closest('.item');
  if (!itemEl) return;

  const name = itemEl.dataset.name;
  const cart = getCart();

  if (action === 'plus') cart[name] = (cart[name] || 0) + 1;
  if (action === 'minus' && cart[name] > 1) cart[name]--;
  if (action === 'remove') delete cart[name];

  saveCart(cart);
  showCart();
});

document.querySelector('#checkout').addEventListener('click', () => {
  document.querySelector('#notice').textContent = 'Trang thanh toán chưa được làm.';
});

document.querySelector('.search').addEventListener('submit', (event) => {
  event.preventDefault();
});

showCart();
window.addEventListener('pageshow', showCart);
