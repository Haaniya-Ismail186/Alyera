/**
 * ALYERA - TRADITIONAL PAGE MASTER SCRIPT (FINAL FIX)
 */

// --- 1. GLOBAL ELEMENTS ---
const productModal = document.getElementById('productModal');
const authPopup = document.getElementById('authPopup');

// --- 2. THE FIX: HANDLE ADD TO CART ---
function handleAddToCart() {
    // Session check
    const session = localStorage.getItem('userSession');
    
    // Agar user logged in hai (ya aapne login bypass kiya hua hai)
    if (session && session !== "null") {
        
        // Modal se data nikaalna (Yeh sabse zaroori step hai)
        const title = document.getElementById('modalTitle').innerText;
        const priceRaw = document.getElementById('modalPrice').innerText;
        const img = document.getElementById('mainDetailImg').src;
        const id = document.getElementById('designCode').innerText || title;

        // Price se symbols hata kar number banana (e.g., "Rs. 5,000" -> 5000)
        const price = parseFloat(priceRaw.replace(/[^\d.]/g, '')) || 0;

        // DATA SAVE KARNA (Asli Function Call)
        processSaveToCart(id, title, price, img);

        // UI Clean up
        if (authPopup) authPopup.style.display = 'none';
        closeModal(); 
    } 
    else {
        // Agar login nahi hai toh login card dikhao
        openAuth(); 
    }
}

// --- 3. CORE SAVING LOGIC (Using 'cartItems' key) ---
function processSaveToCart(id, name, price, image) {
    // 1. Storage se purana data uthayein
    let cart = JSON.parse(localStorage.getItem('cartItems')) || [];

    // 2. Check karein kya item pehle se hai?
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            image: image,
            quantity: 1,
            size: "M", 
            color: "Default"
        });
    }

    // 3. Wapis Storage mein save karein
    localStorage.setItem('cartItems', JSON.stringify(cart));

    // 4. Confirmation
    alert("✨ " + name + " added to your ALYERA cart!");
}

// --- 4. PRODUCT MODAL LOGIC ---
function openProduct(title, price, imgList, code, color, fabric, description) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalPrice').innerText = price;
    document.getElementById('designCode').innerText = code;
    document.getElementById('colorName').innerText = color;
    document.getElementById('fabricType').innerText = fabric;
    
    if (document.getElementById('modalDescription')) {
        document.getElementById('modalDescription').innerText = description;
    }

    const mainImg = document.getElementById('mainDetailImg');
    if (mainImg) mainImg.src = imgList[0];

    const thumbGrid = document.getElementById('thumbGrid');
    if (thumbGrid) {
        thumbGrid.innerHTML = '';
        imgList.forEach((src, i) => {
            const img = document.createElement('img');
            img.src = src;
            if (i === 0) img.classList.add('active');
            img.onclick = () => {
                mainImg.src = src;
                document.querySelectorAll('#thumbGrid img').forEach(t => t.classList.remove('active'));
                img.classList.add('active');
            };
            thumbGrid.appendChild(img);
        });
    }

    productModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    if (productModal) productModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// --- 5. SIDEBAR & SEARCH ---
function toggleMenu(isOpen) {
    const sidebar = document.getElementById('mobileSidebar');
    if (sidebar) sidebar.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : 'auto';
}

function toggleSearch() {
    const drawer = document.getElementById('searchDrawer');
    if (drawer) drawer.classList.toggle('open');
}

// --- 6. AUTH POPUP ---
function openAuth() {
    if (authPopup) {
        authPopup.style.display = 'flex';
        authPopup.classList.add('show-popup');
    }
}

function closeAuth() {
    if (authPopup) {
        authPopup.style.display = 'none';
        authPopup.classList.remove('show-popup');
    }
}

// --- 7. UTILS ---
function changeQty(val) {
    const qtyInput = document.getElementById('prodQty');
    if (!qtyInput) return;
    let newQty = (parseInt(qtyInput.value) || 1) + val;
    if (newQty >= 1) qtyInput.value = newQty;
}

window.onclick = function(e) {
    if (e.target === productModal) closeModal();
    if (e.target === authPopup) closeAuth();
};