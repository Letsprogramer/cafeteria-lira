const searchInput = document.getElementById("searchInput");
const products = document.querySelectorAll(".menu .box");

searchInput.addEventListener("keyup", () => {
  const value = searchInput.value.toLowerCase();

  products.forEach(product => {
    const name = product.querySelector("h3").innerText.toLowerCase();

    if (name.includes(value)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
});
const cart = [];
const cartSidebar = document.getElementById("cart");
const cartItemsContainer = document.getElementById("cart-items");
const cartIcon = document.getElementById("cart-icon");
const closeCart = document.getElementById("close-cart");

const buttons = document.querySelectorAll(".add-cart");
cartIcon.addEventListener("click", () => {
  cartSidebar.classList.add("active");
});

closeCart.addEventListener("click", () => {
  cartSidebar.classList.remove("active");
});

buttons.forEach(button => {
  button.addEventListener("click", (e) => {
    e.preventDefault();

    const name = button.dataset.name;
    const price = button.dataset.price;

    cart.push({ name, price });

    renderCart();
    cartSidebar.classList.add("active");
  });
});

function renderCart() {
  cartItemsContainer.innerHTML = "";

  cart.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <p>${item.name}</p>
      <strong>R$ ${item.price}</strong>
    `;

    cartItemsContainer.appendChild(div);
  });
}
