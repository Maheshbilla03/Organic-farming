let cart = [];
let total = 0;

function toggleMenu(){
  document.getElementById("navLinks").classList.toggle("active");
}

function filterProducts(category, btn){
  let cards = document.querySelectorAll(".product-card");
  let buttons = document.querySelectorAll(".filter-buttons button");

  buttons.forEach(button => button.classList.remove("active"));
  btn.classList.add("active");

  cards.forEach(card => {
    card.classList.remove("hide");
    card.style.animation = "none";

    if(category !== "all" && !card.classList.contains(category)){
      card.classList.add("hide");
    }else{
      setTimeout(() => {
        card.style.animation = "zoomIn .6s ease forwards";
      }, 50);
    }
  });
}

function addToCart(productName, price){
  cart.push({name: productName, price: price});
  total += price;
  updateCart();
}

function updateCart(){
  let cartItems = document.getElementById("cartItems");
  let totalPrice = document.getElementById("totalPrice");

  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    let li = document.createElement("li");
    li.innerHTML = `
      <span>${item.name}</span>
      <strong>₹${item.price}</strong>
    `;
    cartItems.appendChild(li);
  });

  if(cart.length === 0){
    cartItems.innerHTML = "<li>No products added yet.</li>";
  }

  totalPrice.innerText = total;
}

function checkout(){
  if(cart.length === 0){
    alert("Please add products to cart first.");
    return;
  }

  alert("Order placed successfully! Total amount: ₹" + total);

  cart = [];
  total = 0;
  updateCart();
}