// script.js
document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('button[data-name]');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const name = button.getAttribute('data-name');
      const price = button.getAttribute('data-price');
      const sizeSelectId = button.getAttribute('data-size-select');
      const size = document.getElementById(sizeSelectId).value;

      if (!size) {
        alert('Please select a size.');
        return;
      }

      const item = { name, price: parseFloat(price), size };

      let cart = JSON.parse(localStorage.getItem('cart')) || [];
      cart.push(item);
      localStorage.setItem('cart', JSON.stringify(cart));

      alert(`Added to cart: ${name} (${size})`);
      renderCart();
    });
  });

  renderCart();
});

function renderCart() {
  const cartItems = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');
  if (!cartItems || !cartTotal) return;

  const cart = JSON.parse(localStorage.getItem('cart')) || [];

  if (cart.length === 0) {
    cartItems.innerHTML = '<p>Your cart is empty.</p>';
    cartTotal.innerHTML = '';
    return;
  }

  let total = 0;
  cartItems.innerHTML = '<ul>' + cart.map(item => {
    total += item.price;
    return `<li>${item.name} - R${item.price.toFixed(2)} - Size: ${item.size}</li>`;
  }).join('') + '</ul>';

  cartTotal.innerHTML = `<div class="total">Total: R${total.toFixed(2)}</div>`;
}

function checkoutOrder() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  if (cart.length === 0) {
    alert('Your cart is empty.');
    return;
  }

  let message = 'Hi! I would like to order:\n';
  cart.forEach(item => {
    message += `• ${item.name} - R${item.price.toFixed(2)} - Size: ${item.size}\n`;
  });

  const whatsappURL = `https://wa.me/27621234567?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, '_blank');
}
