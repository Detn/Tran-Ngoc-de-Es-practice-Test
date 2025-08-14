import Product from "./product.js";

// let productA = new Product(1, "Man Hinh", 20, 5);
// console.log(productA);

function main() {
  let productList = initData();

  let choose = -1;
  do {
    choose = Number(
      prompt(
        "--- Menu Quản Lý Sản Phẩm---\n" +
          "1. Hiển thị danh sách Sản Phẩm\n" +
          "2. Thêm mới Sản Phẩm\n" +
          "3. Chỉnh sửa thông tin Sản Phẩm\n" +
          "4. Xóa Sản Phẩm\n" +
          "-----------------------\n" +
          "=> Mời bạn chọn chức năng muốn sử dụng:\n" +
          "Hoặc bấm phím 0 để thoát chương trình!"
      )
    );

    switch (choose) {
      case 0:
        break;
      case 1:
        displayList(producArray);
        break;
      case 2:
        addProduct();
        break;
      case 3:
        editProduct();
        break;
      case 4:
        deleteProduct();
        break;
      default:
        alert("Chức năng không hợp lệ!");
        break;
    }
  } while (choose != 0);
}
main();

function initData() {
  let productA = new Product(1, "man hinh", 20, 2);
  let productB = new Product(2, "chuot", 8, 3);
  let productC = new Product(3, "ban phim", 5, 4);

  let productList = new Array();
  productList.push(productA);
  productList.push(productB);
  productList.push(productC);

  return productList;
}

function displayList(producArray) {
  let result = "Danh sách sản phẩm hiện tại là:\n";
  for (let i = 0; i < productArray.length; i++) {
    console.log(productList[i]);
    result += `${JSON.stringify(productArray[i])}\n`;
    alert(result);
  }
}
