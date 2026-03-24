if (document.querySelector(".mySwiper")) {

    var swiper = new Swiper(".mySwiper", {
        loop: true,
        navigation: {
            nextEl: "#next",
            prevEl: "#prev",
        },
    });
}


document.addEventListener("DOMContentLoaded", () => {
    handleAuthButton();
    loadCheckout();
});



const cartIcon = document.querySelector('.cart-icon');
const cartTab = document.querySelector('.cart-tab');
const closeBtn = document.querySelector('.close-btn');
const cardList = document.querySelector('.card-list');
const cartList = document.querySelector('.cart-list');
const cartTotal = document.querySelector('.cart-total');
const cartValve = document.querySelector('.cart-valve');
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const bars = document.querySelector('.fa-bars');

cartIcon.addEventListener('click', () => cartTab.classList.add('cart-tab-active'));
closeBtn.addEventListener('click', () => cartTab.classList.remove('cart-tab-active'));
hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('mobile-menu-active');
    bars.classList.toggle('fa-bars');
    bars.classList.toggle('fa-xmark');
});

let productList = [];
let cartProduct = [];

const updateTotals = () => {

    let totalPrice = 0;
    let totalQuantity = 0;

    document.querySelectorAll('.item').forEach(item => {
        const quantity = parseInt(item.querySelector('.quantity-valve').textContent);
        const price = parseFloat(item.querySelector('.item-total').textContent.replace('$', ''));
        totalPrice += price;
        totalQuantity += quantity;
    });

    cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
    cartValve.textContent = totalQuantity;
}

const showCards = () => {
    productList.forEach(product => {
        const orderCard = document.createElement('div');
        orderCard.classList.add('order-card');

        orderCard.innerHTML = `
         <div class="card-img">
         <img src="${product.image}" >
          </div>
          <h4>${product.name}</h4>
           <h4 class="price">${product.price}</h4>
            <a href="#" class="btn card-btn">Add to cart</a>
            `;
        cardList.appendChild(orderCard);
        const cardBtn = orderCard.querySelector('.card-btn');
        cardBtn.addEventListener('click', (e) => {
            e.preventDefault();
            addToCart(product);

        });

    });

};


const addToCart = (product) => {
    const existingProduct = cartProduct.find(item => item.id === product.id);

    if (existingProduct) {
        existingProduct.quantity++; // increase quantity
        localStorage.setItem("cart", JSON.stringify(cartProduct));
        updateTotals();
        return;
    }

    // add new product properly
    let quantity = 1;
    let price = parseFloat(product.price.replace('$', ''));

    cartProduct.push({
        id: product.id,
        name: product.name,
        price: price,     // number
        quantity: quantity
    });

    // save to localStorage
    localStorage.setItem("cart", JSON.stringify(cartProduct));



    const cartItem = document.createElement('div');
    cartItem.classList.add('item');

    cartItem.innerHTML = `
     
                     <div class="item-image">
                        <img src="${product.image}">
                     </div>
                     <div class="detail">
                        <h4>${product.name}</h4>
                        <h4 class="item-total">${product.price}</h4>
                     </div>
                     <div class="flex">
                        <a href="#" class="quantity-btn minus">
                           <i class="fa-solid fa-minus"></i>
                        </a>
                        <h4 class="quantity-valve">${quantity}</h4>
                        <a href="#" class="quantity-btn plus">
                           <i class="fa-solid fa-plus"></i>
                        </a>
                     </div>
                     `;

    cartList.appendChild(cartItem);
    updateTotals();

    const plusBtn = cartItem.querySelector('.plus');
    const quantityValve = cartItem.querySelector('.quantity-valve');
    const itemTotal = cartItem.querySelector('.item-total');
    const minusBtn = cartItem.querySelector('.minus');

    plusBtn.addEventListener('click', (e) => {
        e.preventDefault();
        quantity++;
        quantityValve.textContent = quantity;
        itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;

        // update in cart array
        const itemData = cartProduct.find(item => item.id === product.id);
        itemData.quantity = quantity;

        // save
        localStorage.setItem("cart", JSON.stringify(cartProduct));

        updateTotals();


    })

    minusBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (quantity > 1) {
            quantity--;
            quantityValve.textContent = quantity;
            itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;

            // update in cart
            const itemData = cartProduct.find(item => item.id === product.id);
            itemData.quantity = quantity;

            // save
            localStorage.setItem("cart", JSON.stringify(cartProduct));

            updateTotals();
            
        }
        else {
            cartItem.classList.add('slide-out')
            setTimeout(() => {
                cartItem.remove();
                cartProduct = cartProduct.filter(item => item.id !== product.id);
                updateTotals();
                localStorage.setItem("cart", JSON.stringify(cartProduct));
            }, 300)
        }

    })


}

const initApp = () => {
    fetch('products.json').then
        (response => response.json()).then
        (data => {
            productList = data;
            showCards();
        })

}

initApp();


// LOGIN FORM
function loginUser(event) {
    event.preventDefault(); // stop page refresh
       const username = document.getElementById("username").value;

     localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("username", username);

    alert("Login Successful ✅");

    
    window.location.href = "index.html";

    return false;
}



// REGISTER

function registerUser(event) {
    event.preventDefault();

    alert("Registration Successful 🎉");

    
    window.location.href = "login.html";

    return false;
}



// load cart data from localStorage
const summaryList = document.getElementById("summaryList");
const totalAmount = document.getElementById("totalAmount");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;

cart.forEach(item => {
    const div = document.createElement("div");
    div.innerHTML = `
        <p>${item.name} (x${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}</p>
    `;
    summaryList.appendChild(div);

    total += item.price * item.quantity;
});

totalAmount.textContent = "$" + total.toFixed(2);

// go to payment
function goToPayment(e){
    e.preventDefault();

    alert("Proceeding to Payment 💳");

    window.location.href = "payment.html";
}


// AUTH BUTTON CONTROL
function handleAuthButton() {
    const authBtn = document.getElementById("authBtn");

    if (!authBtn) return;

    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const username = localStorage.getItem("username");

    if (isLoggedIn === "true") {

         authBtn.textContent = `Hi ${username} 👋 | Logout`;

       
        authBtn.addEventListener("click", (e) => {
            e.preventDefault();

            // logout
            localStorage.removeItem("isLoggedIn");
              localStorage.removeItem("username");

            alert("Logged out successfully 👋");

            // refresh page
            window.location.reload();
        });

    } else {
        authBtn.textContent = "Sign in";

        authBtn.addEventListener("click", () => {
            window.location.href = "login.html";
        });
    }
}




