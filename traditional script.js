/**
 * SAYA - TRADITIONAL PAGE MASTER SCRIPT
 * Sidebar, Search, Modal, and Anti-Card Logic
 */

// --- 1. GLOBAL ELEMENTS ---
const productModal = document.getElementById('productModal');
const authPopup = document.getElementById('authPopup');

// --- 2. THE FIX: ADD TO CART FUNCTION (REPLACING openAuth) ---
function handleAddToCart() {
    // LocalStorage se session check karein
    const session = localStorage.getItem('userSession');
    
    console.log("Checking Session...", session);

    if (session && session !== "null" && session !== "") {
        // AGAR LOGIN HAI:
        console.log("User is logged in. Bypassing Card.");
        
        // 1. Alert show karein
        alert("✨ Added to your SAYA bag!");
        
        // 2. Card ko force-close karein (agar khula ho)
        if (authPopup) {
            authPopup.style.display = 'none';
            authPopup.classList.remove('show-popup');
        }
        document.body.style.overflow = 'auto';
    } 
    else {
        // AGAR LOGIN NAHI HAI:
        console.log("User not found. Opening Login Card...");
        openAuth(); 
    }
}

// --- 3. AUTH POPUP CONTROLS ---
function openAuth() {
    if (authPopup) {
        authPopup.style.display = 'flex'; 
        authPopup.classList.add('show-popup');
        document.body.style.overflow = 'hidden';
    }
}

function closeAuth() {
    if (authPopup) {
        authPopup.classList.remove('show-popup');
        authPopup.style.display = 'none';
        if (!productModal || productModal.style.display !== 'block') {
            document.body.style.overflow = 'auto';
        }
    }
}

// --- 4. PRODUCT MODAL LOGIC ---
function openProduct(title, price, imgList, code, color, fabric, description) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalPrice').innerText = price;
    document.getElementById('designCode').innerText = code;
    document.getElementById('colorName').innerText = color;
    document.getElementById('fabricType').innerText = fabric;
    
    const descP = document.getElementById('modalDescription');
    if (descP) descP.innerText = description;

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
                document.querySelectorAll('.thumb-strip img').forEach(t => t.classList.remove('active'));
                img.classList.add('active');
            };
            thumbGrid.appendChild(img);
        });
    }

    productModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    resetQty();
    setupToggles();
}

function closeModal() {
    if (productModal) productModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// --- 5. SIDEBAR & SEARCH LOGIC ---
function toggleMenu(isOpen) {
    const sidebar = document.getElementById('mobileSidebar');
    if (sidebar) {
        sidebar.classList.toggle('active', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : 'auto';
    }
}

function toggleSearch() {
    const drawer = document.getElementById('searchDrawer');
    if (drawer) {
        drawer.classList.toggle('open');
        document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : 'auto';
    }
}

function executeSearch() {
    const query = document.getElementById('drawerSearchInput').value.toLowerCase().trim();
    const routes = {
        "home": "index.html",
        "traditional": "traditional.html",
        "everyday": "everyday.html",
        "coords": "cord sets.html",
        "kaftan": "kaftan.html",
        "maxi": "maxis.html",
        "new": "new arrival.html"
    };
    if (routes[query]) window.location.href = routes[query];
}

// --- 6. UTILS (Quantity, Toggles, Clicks) ---
function changeQty(val) {
    const qtyInput = document.getElementById('prodQty');
    if (!qtyInput) return;
    let newQty = (parseInt(qtyInput.value) || 1) + val;
    if (newQty >= 1) qtyInput.value = newQty;
}

function resetQty() {
    const qtyInput = document.getElementById('prodQty');
    if (qtyInput) qtyInput.value = 1;
}

function setupToggles() {
    document.querySelectorAll('.spec-header').forEach(header => {
        header.onclick = function() {
            const item = this.parentElement;
            item.classList.toggle('active');
        };
    });
}

window.onclick = function(e) {
    if (e.target === productModal) closeModal();
    if (e.target === authPopup) closeAuth();
};

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('drawerSearchInput');
    if (searchInput) {
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') executeSearch();
        });
    }
});




















// --- GLOBAL ADD TO CART FUNCTION ---
function addToCart(id, name, price, image) {
    // 1. Pehle se maujood cart uthayein (Key: cartItems)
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
            size: "M", // Default values
            color: "Brown"
        });
    }

    // 3. Save to LocalStorage
    localStorage.setItem('cartItems', JSON.stringify(cart));

    // 4. Feedback Alert
    alert("✨ " + name + " added to your ALYERA cart!");
    
    // Navbar count update karne ke liye (agar function hai)
    if(typeof updateCartCount === "function") updateCartCount(cart.length);
}