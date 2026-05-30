var images = [
    "images/sneaker.jpg",
    "images/sneaker1.jpg",
    "images/sneaker2.jpg",
    "images/sneaker3.jpg"
];

var currentImage = 0;

var mainImage = document.getElementById("mainImage");
var modalImage = document.getElementById("modalImage");

var nextBtn = document.getElementById("nextBtn");
var prevBtn = document.getElementById("prevBtn");

var modalNext = document.getElementById("modalNext");
var modalPrev = document.getElementById("modalPrev");

function showImage(){
    mainImage.src = images[currentImage];
    modalImage.src = images[currentImage];
}

nextBtn.addEventListener("click", function(){
    currentImage++;
    if(currentImage > 3){
        currentImage = 0;
    }
    showImage();
});

prevBtn.addEventListener("click", function(){
    currentImage--;
    if(currentImage < 0){
        currentImage = 3;
    }
    showImage();
});

modalNext.addEventListener("click", function(){
    currentImage++;
    if(currentImage > 3){
        currentImage = 0;
    }
    showImage();
});

modalPrev.addEventListener("click", function(){
    currentImage--;
    if(currentImage < 0){
        currentImage = 3;
    }
    showImage();
});

var quantity = 0;
var quantityText = document.getElementById("quantity");

document.getElementById("plus").addEventListener("click", function(){
    quantity++;
    quantityText.textContent = quantity;
});

document.getElementById("minus").addEventListener("click", function(){
    if(quantity > 0){
        quantity--;
    }
    quantityText.textContent = quantity;

});

var cartCount = document.getElementById("cartCount");

document.getElementById("addBtn").addEventListener("click", function(){
    if(quantity > 0){
        cartCount.style.display = "block";
        cartCount.textContent = quantity;
        document.getElementById("cartContent").innerHTML = `

<div class="cart-product">
    <img src="images/sneaker.jpg" class="cart-product-image">
    <div class="cart-product-info">
        <p class="cart-product-title">
            Fall Limited Edition Sneakers
        </p>
        <p class="cart-product-price">
            $125 x ${quantity} <b>$${125 * quantity}</b>
        </p>
    </div>
    <img src="images/delete.png" class="delete-icon" id="deleteBtn">
</div>
<button class="checkout-btn">
    Checkout
</button>
`;

        var deleteBtn = document.getElementById("deleteBtn");
        deleteBtn.addEventListener("click", function(){
            document.getElementById("cartContent").innerHTML = "Your cart is empty.";
            cartCount.style.display = "none";
        });
    }
});

var cart = document.getElementById("cart");

document.getElementById("cartBtn").addEventListener("click", function(){
    if(cart.style.display == "block"){
        cart.style.display = "none";
    }
    else{
        cart.style.display = "block";
    }
});

var modal = document.getElementById("modal");

mainImage.addEventListener("click", function(){
    if(window.innerWidth > 768){
        modal.style.display = "flex";
    }
});

document.getElementById("modalClose").addEventListener("click", function(){
    modal.style.display = "none";
});

var mobileMenu = document.getElementById("mobileMenu");
var overlay = document.getElementById("overlay");

document.getElementById("menuBtn").addEventListener("click", function(){

    mobileMenu.style.left = "0";
    overlay.style.display = "block";

});

document.getElementById("closeMenu").addEventListener("click", function(){
    mobileMenu.style.left = "-250px";
    overlay.style.display = "none";
});

overlay.addEventListener("click", function(){
    mobileMenu.style.left = "-250px";
    overlay.style.display = "none";
});