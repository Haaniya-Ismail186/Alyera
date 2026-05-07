document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial Render: Checkout summary aur items dikhane ke liye
    renderCheckoutSummary();

    const checkoutForm = document.getElementById('checkoutForm');
    const orderBtn = document.getElementById('placeOrderBtn');

    if (!checkoutForm) return;

    // 2. Button Text Change: Payment method ke hisab se button badalna
    checkoutForm.addEventListener('change', function() {
        const selectedMethod = document.querySelector('input[name="fi-text-payment-method"]:checked')?.value;
        
        if (selectedMethod === "Online Payment") {
            orderBtn.innerHTML = 'Proceed to Online Payment <i class="ph ph-arrow-right"></i>';
            orderBtn.style.background = "#2d2421"; 
        } else {
            orderBtn.innerHTML = "Complete Order (COD)";
            orderBtn.style.background = "#5d4037"; 
        }
    });

    // 3. Form Submission Logic (ONLY COD PART UPDATED)
    checkoutForm.addEventListener('submit', function(e) {
        const selectedMethod = document.querySelector('input[name="fi-text-payment-method"]:checked')?.value;
        const cart = JSON.parse(localStorage.getItem('cartItems')) || [];

        // Validation: Agar cart khali ho
        if (cart.length === 0) {
            alert("Your cart is empty!");
            e.preventDefault();
            return;
        }

        // Total Bill Calculate karke Hidden Field mein daalna
        let total = 0;
        cart.forEach(item => {
            total += (Number(item.price) * Number(item.quantity));
        });
        
        const totalField = document.getElementById('checkoutTotal');
        if (totalField) {
            totalField.value = "Total Bill: PKR " + total.toLocaleString();
        }

        // Button Loading State
        orderBtn.innerHTML = '<i class="ph ph-circle-notch animate-spin"></i> Processing Order...';
        orderBtn.disabled = true;

        // Payment logic handling
        if (selectedMethod === "Online Payment") {
            // Online ke liye: Form submit hone dein phir redirect
            setTimeout(() => {
                localStorage.removeItem('cartItems');
                window.location.href = 'online-payment-info.html';
            }, 2000);
        } else {
            // --- CASH ON DELIVERY FIX ---
            // Yahan hum preventDefault nahi karenge taake Forminit ko data chala jaye
            // Cart ko tab clear karenge jab form submit ho chuka ho
            setTimeout(() => {
                localStorage.removeItem('cartItems');
            }, 500); 
            // Form automatically submit ho jayega Forminit par
        }
    });
});

// --- Render Items in Summary (No Changes) ---
function renderCheckoutSummary() {
    const cart = JSON.parse(localStorage.getItem('cartItems')) || [];
    const container = document.getElementById('checkoutItems');
    const subtotalEl = document.getElementById('subtotal');
    const totalEl = document.getElementById('grandTotal');

    if (!container) return;

    if (cart.length === 0) {
        window.location.href = "index.html"; 
        return;
    }

    let subtotal = 0;

    container.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        return `
            <div class="checkout-item" style="display: flex; gap: 15px; margin-bottom: 15px; align-items: center; border-bottom: 1px solid #eee; padding-bottom: 10px;">
                <div class="item-img-wrapper" style="position: relative;">
                    <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 12px;">
                    <span class="qty-badge" style="position: absolute; top: -5px; right: -5px; background: #5d4037; color: white; border-radius: 50%; width: 20px; height: 20px; font-size: 11px; display: flex; align-items: center; justify-content: center;">${item.quantity}</span>
                </div>
                <div class="item-info">
                    <h4 style="margin: 0; font-size: 14px; color: #2d2421;">${item.name}</h4>
                    <p style="margin: 2px 0; font-size: 12px; color: #888;">Size: ${item.size || 'Standard'}</p>
                    <p style="margin: 0; font-weight: bold; color: #5d4037;">Rs. ${itemTotal.toLocaleString()}</p>
                </div>
            </div>
        `;
    }).join('');

    if (subtotalEl) subtotalEl.innerText = `Rs. ${subtotal.toLocaleString()}`;
    if (totalEl) totalEl.innerText = `Rs. ${subtotal.toLocaleString()}`;
}