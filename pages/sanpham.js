// Không tải lại trang khi nhấn Enter ở ô tìm kiếm
document.querySelector('.search').addEventListener('submit', (event) => {
  event.preventDefault();
});