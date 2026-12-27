const section = document.getElementById("product");
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
const cartBox = document.getElementById("cartBox");
const cart = document.getElementById("cart");
const cartProducts = document.getElementById("cartProducts");
const mainImage = document.getElementById("mainImage");
const leftBtn = document.getElementById("left");
const rightBtn = document.getElementById("right");
const thumbnails = document.querySelectorAll(".otherImages img");
const lightbox = document.getElementById("lightbox");
const lightboxMainImage = document.getElementById("lightboxMainImage");
const closeLightbox = document.getElementById("closeLightbox");
const lightboxLeft = document.getElementById("lightboxLeft");
const lightboxRight = document.getElementById("lightboxRight");
const lightboxThumbnails = document.querySelectorAll(".lightboxThumbnails img");
const cartCount = document.getElementById("cartCount");

const product = {
  company: "Sneaker Company",
  name: "Fall Limited Edition Sneakers",
  description:
    "These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they'll withstand everything the weather can offer.",
  price: 125,
  discount: 50,
  oldPrice: 250,
  images: [
    "./images/product1.jpg",
    "./images/product2.jpg",
    "./images/product3.jpg",
    "./images/product4.jpg",
  ],
  thumbnails: ["images/thumbnail-1.jpg&#39"],
};

section.innerHTML = `
    <h3>${product.company}</h3>
    <h2>${product.name}</h2>
    <p>${product.description}</p>

    <div class="price">
        <h2>$${product.price.toFixed(2)}</h2>
        <p>${product.discount}%</p>
        <h4>$${product.oldPrice.toFixed(2)}</h4>
    </div>

    <div class="addToCart">
        <div class="quantity">
            <p id="decrease">-</p>
            <h4 id="total">0</h4>
            <p id="increase">+</p>
        </div>
        <button id="btn" class="btn">
            <img src="./images/cart.svg" alt="cart">
            <h3>Add to cart</h3>
        </button>
    </div>
`;

const quantityNumber = document.getElementById("total");
const addToCartBtn = document.getElementById("btn");
const decreaseQuantity = document.getElementById("decrease");
const increaseQuantity = document.getElementById("increase");


burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  nav.classList.toggle("open");
  cartBox.classList.remove("open");
});

cart.addEventListener("click", () => {
  cartBox.classList.toggle("open");
});

const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

let quantity = Number(localStorage.getItem("quantity")) || 0;
let isAddedToCart = cartItems.length > 0;

quantityNumber.textContent = quantity;

decreaseQuantity.addEventListener("click", () => {
  if (quantity > 0) {
    quantity--;
    quantityNumber.textContent = quantity;

    localStorage.setItem("quantity", quantity);

    UpdateCartQuantity();
  }
});

increaseQuantity.addEventListener("click", () => {
  quantity++;
  quantityNumber.textContent = quantity;

  localStorage.setItem("quantity", quantity);

  UpdateCartQuantity();
});

addToCartBtn.addEventListener("click", () => {
  if (quantity === 0) {
    return;
  }

  const existingProduct = cartItems.find((p) => p.name === product.name);

  if (existingProduct) {
    existingProduct.quantity += quantity;
  } else {
    cartItems.push({
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: quantity,
    });
  }

  isAddedToCart = true;

  addToCartBtn.disabled = true;
  addToCartBtn.querySelector("h3").textContent = "Added to cart";
  addToCartBtn.style.backgroundColor = "#ff7d1a20";
  addToCartBtn.style.border = "3px solid #FF7D1A";
  addToCartBtn.style.color = "#FF7D1A";
  addToCartBtn.style.fontStyle = "italic";

  RenderCart();
});

function RenderCart() {
  SaveCart();

  const totalQuantity = cartItems.reduce((total, p) => total + p.quantity, 0);

  cartCount.textContent = totalQuantity;
  cartCount.classList.toggle("hidden", totalQuantity === 0);

  if (cartItems.length === 0) {
    cartProducts.innerHTML = `<p class="emptyCart">Your cart is empty.</p> `;
    return;
  }

  cartProducts.innerHTML =
    cartItems
      .map(
        (p) =>
          `<div class="cartItem">
            <img src="${p.image}" alt="${p.name}">

            <div class="cartInfo">
                <p>${p.name}</p>
                <p>$${p.price.toFixed(2)} x ${p.quantity}  <strong>$${(p.price * p.quantity).toFixed(2)}</strong></p>
            </div>

            <button class="deleteItem"><i class="fa-solid fa-trash"></i></button>
        </div>`,
      )
      .join("") + '<button class="checkoutBtn">Checkout</button>';

  DeteleProductFromCart();
}

if (isAddedToCart) {
  addToCartBtn.disabled = true;
  addToCartBtn.querySelector("h3").textContent = "Added to cart";
  addToCartBtn.style.backgroundColor = "#ff7d1a20";
  addToCartBtn.style.border = "3px solid #FF7D1A";
  addToCartBtn.style.color = "#FF7D1A";
  addToCartBtn.style.fontStyle = "italic";
}

RenderCart();

function SaveCart() {
  localStorage.setItem("cartItems", JSON.stringify(cartItems));
}

function DeteleProductFromCart() {
  const deleteItem = document.querySelectorAll(".deleteItem");

  deleteItem.forEach((button, index) => {
    button.addEventListener("click", () => {
      cartItems.splice(index, 1);

      quantity = 0;
      quantityNumber.textContent = quantity;

      localStorage.setItem("quantity", quantity);

      isAddedToCart = false;

      addToCartBtn.disabled = false;
      addToCartBtn.querySelector("h3").textContent = "Add to cart";
      addToCartBtn.style.backgroundColor = "#FF7D1A";
      addToCartBtn.style.color = "white";
      addToCartBtn.style.border = "none";
      addToCartBtn.style.fontStyle = "normal";

      RenderCart();
    });
  });
}

function UpdateCartQuantity() {
  const existingProduct = cartItems.find((p) => p.name === product.name);

  if (existingProduct) {
    if (quantity === 0) {
      cartItems.splice(cartItems.indexOf(existingProduct), 1);

      localStorage.setItem("quantity", quantity);

      isAddedToCart = false;
      addToCartBtn.disabled = false;
      addToCartBtn.querySelector("h3").textContent = "Add to cart";
      addToCartBtn.style.backgroundColor = "#FF7D1A";
      addToCartBtn.style.color = "white";
      addToCartBtn.style.border = "none";
      addToCartBtn.style.fontStyle = "normal";
    } else {
      existingProduct.quantity = quantity;
    }

    RenderCart();
  }
}

let currentImage = 0;

function ChangeImage() {
  mainImage.src = product.images[currentImage];

  thumbnails.forEach((thumbnail, index) => {
    thumbnail.classList.toggle("active", index === currentImage);
  });
}

thumbnails.forEach((thumbnail, index) => {
  thumbnail.addEventListener("click", () => {
    currentImage = index;
    ChangeImage();
  });
});

rightBtn.addEventListener("click", () => {
  currentImage++;

  if (currentImage >= product.images.length) {
    currentImage = 0;
  }

  ChangeImage();
});

leftBtn.addEventListener("click", () => {
  currentImage--;

  if (currentImage < 0) {
    currentImage = product.images.length - 1;
  }

  ChangeImage();
});

ChangeImage();

mainImage.addEventListener("click", () => {
  lightbox.classList.add("open");
  lightboxMainImage.src = product.images[currentImage];
});

closeLightbox.addEventListener("click", () => {
  lightbox.classList.remove("open");
});

lightboxThumbnails.forEach((thumbnail, index) => {
  thumbnail.addEventListener("click", () => {
    currentImage = index;
    ChangeImage();

    lightboxMainImage.src = product.images[currentImage];

    lightboxThumbnails.forEach((img, i) => {
      img.classList.toggle("active", i === currentImage);
    });
  });
});

lightboxRight.addEventListener("click", () => {
  currentImage++;

  if (currentImage >= product.images.length) {
    currentImage = 0;
  }

  ChangeImage();
  lightboxMainImage.src = product.images[currentImage];
  UpdateLightboxThumbnails();
});

lightboxLeft.addEventListener("click", () => {
  currentImage--;

  if (currentImage < 0) {
    currentImage = product.images.length - 1;
  }

  ChangeImage();
  lightboxMainImage.src = product.images[currentImage];
  UpdateLightboxThumbnails();
});

function UpdateLightboxThumbnails() {
  lightboxThumbnails.forEach((img, index) => {
    img.classList.toggle("active", index === currentImage);
  });
}
