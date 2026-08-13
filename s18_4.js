// Lấy các phần tử DOM cần thao tác
const output = document.getElementById('output');
const keyboard = document.getElementById('keyboard');

// Sử dụng Event Delegation: Lắng nghe sự kiện click từ khung chứa bàn phím
keyboard.addEventListener('click', function (e) {
  // Kiểm tra nếu phần tử được nhấp vào đúng là thẻ button
  if (e.target.tagName === 'BUTTON') {
    const keyText = e.target.textContent;

    if (e.target.classList.contains('btn-delete')) {
      // Nếu bấm nút "Xóa", xóa ký tự cuối cùng
      output.value = output.value.slice(0, -1);
    } else {
      // Nếu bấm nút chữ cái, thêm ký tự đó vào ô nhập
      output.value += keyText;
    }

    // Luôn giữ con trỏ tập trung ở ô nhập
    output.focus();
  }
});