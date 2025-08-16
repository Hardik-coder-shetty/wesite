const modal = document.getElementById("loginModal");
const openBtn = document.getElementById("loginBtn");
const closeBtn = document.querySelector(".close");

// Open modal
openBtn.onclick = () => {
  modal.style.display = "flex";
};

// Close modal
closeBtn.onclick = () => {
  modal.style.display = "none";
};

// Click outside to close
window.onclick = (e) => {
  if (e.target == modal) {
    modal.style.display = "none";
  }
};

// Form submit handler
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const email = document.getElementById("username").value;
  alert(`Login attempted with: ${email}`);
  modal.style.display = "none";
});

function addToCart(productName, price, image) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    let existingItem = cart.find(item => item.name === productName);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name: productName, price: price, image: image, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(productName + " added to cart!");
}
