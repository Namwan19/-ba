// ================= MENU DATA =================
const menu = [
  { name: "กล้วยทอด", price: 30, image: "images/banana.jpg" },
  { name: "มันทอด", price: 20, image: "images/potato.jpg" },
  { name: "เผือกทอด", price: 20, image: "images/taro.jpg" },
  { name: "ไข่นกกระทา", price: 20, image: "images/quail.jpg" }
];

// โหลด cart จาก localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ================= MENU =================
if (document.getElementById("menuList")) {
  const el = document.getElementById("menuList");

  menu.forEach((item, i) => {
    el.innerHTML += `
      <div class="card">
        <img src="${item.image}" alt="${item.name}">
        <h4>${item.name}</h4>
        <p>เริ่มต้น ${item.price} บาท</p>
        <button onclick="addToCart(${i})">➕</button>
      </div>
    `;
  });
}

// เพิ่มลงตะกร้า
function addToCart(i) {
  cart.push(menu[i]);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("เพิ่มแล้ว ✔");
}

function goCart() {
  window.location.href = "cart.html";
}

// ================= CART =================
if (document.getElementById("cartList")) {
  let total = 0;
  const el = document.getElementById("cartList");

  cart.forEach(item => {
    total += item.price;
    el.innerHTML += `<div class="item">${item.name} - ${item.price}</div>`;
  });

  document.getElementById("total").innerText = "รวม: " + total + " บาท";
}

function goSummary() {
  window.location.href = "summary.html";
}

// ================= SUMMARY =================
if (document.getElementById("summaryList")) {
  let total = 0;
  const el = document.getElementById("summaryList");

  cart.forEach(item => {
    total += item.price;
    el.innerHTML += `<p>${item.name} - ${item.price}</p>`;
  });

  document.getElementById("summaryTotal").innerText = "รวม: " + total + " บาท";
}

function goPayment() {
  window.location.href = "payment.html";
}

// ================= PAYMENT =================
if (document.getElementById("payTotal")) {
  let total = cart.reduce((sum, item) => sum + item.price, 0);
  document.getElementById("payTotal").innerText = "ยอด: " + total + " บาท";
}

function finish() {
  localStorage.removeItem("cart");
  alert("สั่งซื้อสำเร็จ 🎉");
  window.location.href = "menu.html";
}