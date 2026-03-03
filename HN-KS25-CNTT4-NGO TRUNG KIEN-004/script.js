const newGame = (id, name, price, type, publisher, amount) => ({
  id,
  name,
  price,
  type,
  publisher,
  amount,
});
const testData = [
  [1, "Dark soul 3", 150, "Hành động", "From Software", 1],
  [2, "Spiderman", 200, "Hành động", "Sony", 3],
  [3, "Zelda", 400, "Chiến thuật", "Nitendo", 4],
];
const gameShop = testData.map((x) => newGame(...x));
// Validate
const validacation = (id, name, price, type, publisher, amount) => {
  if (id === gameShop.id) {
    return alert("Id đã tồn tại");
  }
  if (name === gameShop.name) {
    return alert("Tên game đã tồn tại");
  }
  if (price < 0 || Number.isNaN(price)) {
    return alert("Vui lòng nhập giá tiền là số và lớn hơn 0");
  }
  if (type.trim() === "") {
    return alert("Vui lòng không để trống");
  }
  if (publisher.trim() === "") {
    return alert("Vui lòng không để trống");
  }
  if (amount < 0 || Number.isNaN(amount)) {
    return alert("Số lượng phải là số nguyên dương và không chứa ký tự");
  }
  return null;
};
// Hiển thị danh sách game

const showAllListGame = () => {
  let text = "";
  gameShop.forEach((x) => {
    text += `Id:${x.id}||Name ${x.name}||Price: ${x.price}||Type: ${x.type}||Publisher: ${x.publisher}||Amount: ${x.amount}\n`;
    return text;
  });
  alert(text);
};
// Update info
const UpdatePublisher = (name) => {
  gameShop.forEach((x) => {
    if (x.name === name) {
      let choice = prompt("Bạn có muốn xóa game không");
      switch (choice) {
        case "có":
          break;
      }
    }
  });
};

//Hiển thị menu
let choice;
do {
  alert(`Menu quản lý game shop\n
        1.Thêm game\n
        2.Hiển thị danh sách game\n
        3.Sửa thông tin game\n
        4.xóa game\n
        5.Cập nhật hãng game\n
        6.tìm game\n
        8.Sắp xếp theo giá\n
        9.Bán game\n
        10.Thoát`);

  let input;
  input = prompt("Mời người dùng nhập vào lựa chọn (1-10)");
  if (input === null) {
    alert("Bạn đã hủy");
    continue;
  }
  if (input.trim() === "") {
    alert("Lựa chọn không được để trống");
    continue;
  }
  choice = Number(input);
  if (choice < 1 || choice > 10 || Number.isNaN(choice)) {
    alert("Lựa chọn không tồn tại");
    continue;
  }
  switch (choice) {
    case 1:
      break;
    case 2:
      showAllListGame();
      break;
    case 3:
      break;
    case 4:
      break;
    case 5:
      break;
    case 6:
      break;
    case 7:
      break;
    case 8:
      break;
    case 9:
      break;
    case 10:
      break;
  }
} while (choice != 10);
