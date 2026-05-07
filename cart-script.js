/**
 * ALYERA UNIFIED CART SYSTEM
 * Yeh code Traditional page aur Cart page dono ke liye common hai.
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log("Alyera System Initialized...");
    
    // 1. Har page par "Add to Cart" buttons ko activate karein
    initAlyeraButtons();
    
    // 2. Agar cart page par hain toh items dikhayein
    if (document.getElementById('cartItemsList')) {
        renderAlyeraCart();
    }
});

// --- SMART BUTTON DETECTION ---
function initAlyeraButtons() {
    const allBtns = document.querySelectorAll('button');

    allBtns.forEach(btn => {
        if (btn.innerText.toUpperCase().includes('ADD TO CART')) {
            btn.onclick = function(e) {
                e.preventDefault();

                // Product ki details dhoondna (Heading, Price aur Image)
                const container = btn.closest('div, section, article, .modal-content') || btn.parentElement;
                
                const title = container.querySelector('h1, h2, h3, #modalTitle')?.innerText || "Luxury Pret";
                const priceStr = container.querySelector('.price, .item-price, p, #modalPrice')?.innerText || "0";
                const imageSrc = container.querySelector('img, #mainDetailImg')?.src || "";

                // Price se sirf numbers nikalna (Rs. 5,000 -> 5000)
                const priceNum = parseFloat(priceStr.replace(/[^\d.]/g, '')) || 0;
                const uniqueId = title.toLowerCase().trim().replace(/\s+/g, '-');

                saveToAlyeraStorage(uniqueId, title, priceNum, imageSrc);
            };
        }
    });
}

// --- DATA SAVING LOGIC ---
function saveToAlyeraStorage(id, name, price, img) {
    // CRITICAL: We use 'cartItems' to match your traditional page key
    let cart = JSON.parse(localStorage.getItem('cartItems')) || [];

    const existingIndex = cart.findIndex(item => item.id === id);

    if (existingIndex > -1) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            image: img, // Changed 'img' to 'image' for consistency
            quantity: 1
        });
    }

    localStorage.setItem('cartItems', JSON.stringify(cart));
    alert(`✨ Added to Bag: ${name}`);
    
    if (document.getElementById('cartItemsList')) {
        renderAlyeraCart();
    }
}

// --- CART UI RENDERING ---
function renderAlyeraCart() {
    const list = document.getElementById('cartItemsList');
    const subtotalDisplay = document.getElementById('subtotal');
    const totalDisplay = document.getElementById('totalAmount');
    const countDisplay = document.getElementById('cartCount');

    if (!list) return;

    let cart = JSON.parse(localStorage.getItem('cartItems')) || [];
    console.log("Cart items found:", cart);

    if (cart.length === 0) {
        list.innerHTML = `
            <div style="text-align:center; padding:60px 20px;">
                <p style="color:#8d6e63;">Your shopping bag is empty.</p>
                <a href="index.html" style="color:#5d4037; font-weight:bold;">Continue Shopping</a>
            </div>`;
        if (subtotalDisplay) subtotalDisplay.innerText = "Rs. 0";
        if (totalDisplay) totalDisplay.innerText = "Rs. 0";
        if (countDisplay) countDisplay.innerText = "(0 Items)";
        return;
    }

    if (countDisplay) countDisplay.innerText = `(${cart.length} Items)`;
    
    let subtotal = 0;
    list.innerHTML = ""; 

    cart.forEach((item, index) => {
        let itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        list.innerHTML += `
            <div class="cart-item" style="display:flex; align-items:center; border-bottom:1px solid #f5ede3; padding:20px 0; gap:20px;">
                <img src="${item.image}" style="width:80px; height:100px; object-fit:cover; border-radius:8px;">
                <div style="flex:1;">
                    <h4 style="margin:0; color:#5d4037;">${item.name}</h4>
                    <p style="margin:5px 0; color:#888; font-size:14px;">Rs. ${item.price.toLocaleString()}</p>
                </div>
                <div style="display:flex; align-items:center; border:1px solid #eee; border-radius:5px;">
                    <button onclick="changeQty(${index}, -1)" style="padding:5px 12px; border:none; background:none; cursor:pointer;">-</button>
                    <span style="padding:0 10px; font-weight:bold;">${item.quantity}</span>
                    <button onclick="changeQty(${index}, 1)" style="padding:5px 12px; border:none; background:none; cursor:pointer;">+</button>
                </div>
                <div style="width:120px; text-align:right; font-weight:bold; color:#5d4037;">
                    Rs. ${itemTotal.toLocaleString()}
                </div>
                <button onclick="deleteItem(${index})" style="background:none; border:none; color:#e53935; cursor:pointer; font-size:22px; margin-left:15px;">&times;</button>
            </div>`;
    });

    if (subtotalDisplay) subtotalDisplay.innerText = `Rs. ${subtotal.toLocaleString()}`;
    if (totalDisplay) totalDisplay.innerText = `Rs. ${subtotal.toLocaleString()}`;
}

// --- HELPER FUNCTIONS ---
window.changeQty = function(index, delta) {
    let cart = JSON.parse(localStorage.getItem('cartItems'));
    cart[index].quantity += delta;
    if (cart[index].quantity < 1) cart[index].quantity = 1;
    localStorage.setItem('cartItems', JSON.stringify(cart));
    renderAlyeraCart();
};

window.deleteItem = function(index) {
    let cart = JSON.parse(localStorage.getItem('cartItems'));
    cart.splice(index, 1);
    localStorage.setItem('cartItems', JSON.stringify(cart));
    renderAlyeraCart();
};