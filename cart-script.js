/**
 * ALYERA SMART CART SYSTEM - FINAL VERIFIED VERSION
 * Yeh code har product page aur cart page ke liye common hai.
 */

// 1. GLOBAL INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    console.log("Alyera Script Loaded...");
    
    // Auto-detect "Add to Cart" buttons on any page
    initSmartButtons();
    
    // Agar hum Cart Page par hain, toh items render karein
    if (document.getElementById('cartItemsList')) {
        renderCartUI();
    }
});

// 2. AUTOMATIC BUTTON DETECTION
function initSmartButtons() {
    // Page par maujood tamam buttons dhoondein
    const allBtns = document.querySelectorAll('button');

    allBtns.forEach(btn => {
        // Agar button ke text mein "Add to Cart" shamil hai
        if (btn.innerText.toUpperCase().includes('ADD TO CART')) {
            
            // Purane click events hatane ke liye clone use kar sakte hain ya direct onclick
            btn.onclick = function(e) {
                e.preventDefault();

                // Button ke qareeb se data uthana
                // Hum uper ki taraf dhoondte hain (Card ya Main section)
                const card = btn.closest('div, section, article, main') || btn.parentElement;
                
                const title = card.querySelector('h1, h2, h3, .product-title')?.innerText || "Luxury Pret";
                const priceStr = card.querySelector('.price, .item-price, p, span')?.innerText || "0";
                const imageSrc = card.querySelector('img')?.src || "";

                // Price cleaning (Sirf number nikalna)
                const priceNum = parseFloat(priceStr.replace(/[^\d.]/g, '')) || 0;
                const uniqueId = title.toLowerCase().trim().replace(/\s+/g, '-');

                addToCartAction(uniqueId, title, priceNum, imageSrc);
            };
        }
    });
}

// 3. ADD TO STORAGE ACTION
function addToCartAction(id, name, price, img) {
    // LocalStorage se purana data lein
    let cart = JSON.parse(localStorage.getItem('alyera_cart')) || [];

    // Check karein ke item pehle se hai?
    const existingIndex = cart.findIndex(item => item.id === id);

    if (existingIndex > -1) {
        cart[existingIndex].qty += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            img: img,
            qty: 1
        });
    }

    // Save back to LocalStorage
    localStorage.setItem('alyera_cart', JSON.stringify(cart));
    
    // User feedback
    alert(`✨ Added to Cart: ${name}`);
    
    // Agar same page par cart list hai toh refresh karein
    if (document.getElementById('cartItemsList')) {
        renderCartUI();
    }
}

// 4. RENDER CART UI (For cart.html)
function renderCartUI() {
    const list = document.getElementById('cartItemsList');
    const subtotalDisplay = document.getElementById('subtotal');
    const totalDisplay = document.getElementById('totalAmount');
    const countDisplay = document.getElementById('cartCount');

    let cart = JSON.parse(localStorage.getItem('alyera_cart')) || [];

    // 1. Empty Cart Check
    if (cart.length === 0) {
        list.innerHTML = `
            <div style="text-align:center; padding:60px 20px;">
                <i class="ph ph-shopping-cart" style="font-size:50px; color:#d7ccc8;"></i>
                <p style="margin-top:20px; color:#8d6e63;">Your shopping bag is empty.</p>
                <a href="index.html" style="color:#5d4037; font-weight:bold; text-decoration:none; border-bottom:1px solid;">Continue Shopping</a>
            </div>`;
        if (subtotalDisplay) subtotalDisplay.innerText = "Rs. 0";
        if (totalDisplay) totalDisplay.innerText = "Rs. 0";
        if (countDisplay) countDisplay.innerText = "(0 Items)";
        return;
    }

    // 2. Render Items
    if (countDisplay) countDisplay.innerText = `(${cart.length} Items)`;
    
    let subtotal = 0;
    list.innerHTML = ""; // Clear pehle wala

    cart.forEach((item, index) => {
        let itemTotal = item.price * item.qty;
        subtotal += itemTotal;

        list.innerHTML += `
            <div class="cart-item" style="display:flex; align-items:center; border-bottom:1px solid #f5ede3; padding:20px 0; gap:20px;">
                <img src="${item.img}" style="width:80px; height:100px; object-fit:cover; border-radius:8px;">
                <div style="flex:1;">
                    <h4 style="margin:0; color:#5d4037; font-family:'Montserrat', sans-serif;">${item.name}</h4>
                    <p style="margin:5px 0; color:#888; font-size:14px;">Rs. ${item.price.toLocaleString()}</p>
                </div>
                <div style="display:flex; align-items:center; border:1px solid #eee; border-radius:5px; background:#fff;">
                    <button onclick="changeQuantity(${index}, -1)" style="padding:5px 12px; border:none; background:none; cursor:pointer;">-</button>
                    <span style="padding:0 10px; font-weight:bold;">${item.qty}</span>
                    <button onclick="changeQuantity(${index}, 1)" style="padding:5px 12px; border:none; background:none; cursor:pointer;">+</button>
                </div>
                <div style="width:120px; text-align:right; font-weight:bold; color:#5d4037;">
                    Rs. ${itemTotal.toLocaleString()}
                </div>
                <button onclick="deleteFromCart(${index})" style="background:none; border:none; color:#e53935; cursor:pointer; font-size:22px; margin-left:15px;">&times;</button>
            </div>`;
    });

    // Update Totals
    if (subtotalDisplay) subtotalDisplay.innerText = `Rs. ${subtotal.toLocaleString()}`;
    if (totalDisplay) totalDisplay.innerText = `Rs. ${subtotal.toLocaleString()}`;
}

// 5. HELPER FUNCTIONS (Global scope)
window.changeQuantity = function(index, delta) {
    let cart = JSON.parse(localStorage.getItem('alyera_cart'));
    cart[index].qty += delta;
    if (cart[index].qty < 1) cart[index].qty = 1;
    localStorage.setItem('alyera_cart', JSON.stringify(cart));
    renderCartUI();
};

window.deleteFromCart = function(index) {
    let cart = JSON.parse(localStorage.getItem('alyera_cart'));
    cart.splice(index, 1);
    localStorage.setItem('alyera_cart', JSON.stringify(cart));
    renderCartUI();
};