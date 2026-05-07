/**
 * ALYERA - KAFTAN PAGE MASTER SCRIPT (FIXED)
 */

// --- 1. GLOBAL ELEMENTS ---
const productModal = document.getElementById('productModal');
const authPopup = document.getElementById('authPopup');

/**
 * Sidebar Toggle Function
 */
function toggleMenu(isOpen) {
    const sidebar = document.getElementById('mobileSidebar');
    if (sidebar) {
        if (isOpen) {
            sidebar.classList.add('active');
            document.body.style.overflow = 'hidden'; 
        } else {
            sidebar.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
}

/**
 * Navbar Scroll Effect
 */
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.padding = "5px 0";
            navbar.style.boxShadow = "0 2px 15px rgba(0,0,0,0.08)";
        } else {
            navbar.style.padding = "0";
            navbar.style.boxShadow = "none";
        }
    }
});

/**
 * Click Outside to Close Sidebar
 */
document.addEventListener('click', (event) => {
    const sidebar = document.getElementById('mobileSidebar');
    const menuBtn = document.getElementById('menuBtn');
    if (sidebar && sidebar.classList.contains('active')) {
        if (!sidebar.contains(event.target) && !menuBtn.contains(event.target)) {
            toggleMenu(false);
        }
    }
});

/**
 * Escape Key Listener
 */
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        toggleMenu(false);
        closeAuth();
        closeModal();
    }
});

// --- 2. PRODUCT MODAL LOGIC ---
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

function setupToggles() {
    const headers = document.querySelectorAll('.spec-header');
    headers.forEach(header => {
        header.onclick = function() {
            const item = this.parentElement;
            const isActive = item.classList.contains('active');
            document.querySelectorAll('.spec-item').forEach(el => {
                el.classList.remove('active');
                const icon = el.querySelector('i');
                if (icon) icon.className = 'ph ph-plus';
            });
            if (!isActive) {
                item.classList.add('active');
                const icon = this.querySelector('i');
                if (icon) icon.className = 'ph ph-minus';
            }
        };
    });
}

function changeQty(val) {
    const qtyInput = document.getElementById('prodQty');
    if (!qtyInput) return;
    let currentQty = parseInt(qtyInput.value) || 1;
    let newQty = currentQty + val;
    if (newQty >= 1) qtyInput.value = newQty;
}

function resetQty() {
    const qtyInput = document.getElementById('prodQty');
    if (qtyInput) qtyInput.value = 1;
}

// --- 3. UPDATED: AUTH & MASTER ADD TO CART ---
function handleAddToCart() {
    const session = localStorage.getItem('userSession');

    if (session && session !== "null" && session !== "") {
        // --- ASLI SAVING LOGIC START ---
        const title = document.getElementById('modalTitle').innerText;
        const priceRaw = document.getElementById('modalPrice').innerText;
        const img = document.getElementById('mainDetailImg').src;
        const id = document.getElementById('designCode').innerText || title;
        
        // Quantity aur Size collect karein
        const qty = parseInt(document.getElementById('prodQty').value) || 1;
        const size = document.querySelector('.size-options span.active')?.innerText || "Standard";

        // Price se numbers nikalna (e.g. Rs. 8,500 -> 8500)
        const price = parseFloat(priceRaw.replace(/[^\d.]/g, '')) || 0;

        // Storage mein save karein (Using 'cartItems' key to match all pages)
        let cart = JSON.parse(localStorage.getItem('cartItems')) || [];
        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity += qty;
        } else {
            cart.push({
                id: id,
                name: title,
                price: price,
                image: img,
                quantity: qty,
                size: size
            });
        }

        localStorage.setItem('cartItems', JSON.stringify(cart));
        // --- ASLI SAVING LOGIC END ---

        alert("✨ Successfully added to your ALYERA bag!");
        
        if (authPopup) {
            authPopup.style.display = 'none';
            authPopup.classList.remove('show-popup');
        }
        closeModal();
    } 
    else {
        openAuth();
    }
}

function openAuth() {
    const session = localStorage.getItem('userSession');
    if (session && session !== "null" && session !== "") {
        handleAddToCart();
        return;
    }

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

function closeModal() {
    if (productModal) productModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

/**
 * Global Clicks
 */
window.addEventListener('click', (e) => {
    if (e.target === productModal) closeModal();
    if (e.target === authPopup) closeAuth();
});

function selectSize(btn) {
    document.querySelectorAll('.size-options span').forEach(s => s.classList.remove('active'));
    btn.classList.add('active');
}

/**
 * Search Logic
 */
const productsList = [
    { name: "Unstitched Printed Lawn 3 Piece", price: 2999, img: "p1.jpg" },
    { name: "Luxury Embroidered Kaftaan", price: 8500, img: "p2.jpg" },
    { name: "Stitched Coords Set", price: 4200, img: "p3.jpg" },
    { name: "Jacquard Printed Shirt", price: 2500, img: "p4.jpg" }
];

function toggleSearch() {
    const drawer = document.getElementById('searchDrawer');
    const overlay = document.getElementById('searchOverlay');
    if (!drawer) return;

    if (drawer.classList.contains('open')) {
        drawer.classList.remove('open');
        if(overlay) overlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    } else {
        drawer.classList.add('open');
        if(overlay) overlay.style.display = 'block';
        document.body.style.overflow = 'hidden';
        setTimeout(() => document.getElementById('drawerSearchInput').focus(), 300);
    }
}

function executeSearch() {
    const input = document.getElementById('drawerSearchInput');
    const resultsContainer = document.getElementById('liveSearchResults');
    const query = input.value.toLowerCase().trim();

    if (query === "") {
        resultsContainer.innerHTML = "";
        return;
    }

    const routes = {
        "home": "index.html",
        "about": "about.html",
        "traditional": "traditional.html",
        "everyday": "everyday.html",
        "coords": "cord sets.html",
        "kaftan": "kaftan.html",
        "maxi": "maxis.html",
        "new": "new arrival.html"
    };

    if (routes[query]) {
        window.location.href = routes[query];
        return; 
    }

    const filtered = productsList.filter(item => 
        item.name.toLowerCase().includes(query)
    );

    if (filtered.length > 0) {
        resultsContainer.innerHTML = filtered.map(item => `
            <div class="product-item" style="display: flex; gap: 12px; margin-bottom: 15px; align-items: center; border-bottom: 1px solid #eee; padding-bottom: 10px;">
                <img src="${item.img}" style="width: 60px; height: 80px; object-fit: cover;" onerror="this.src='https://via.placeholder.com/60x80?text=ALYERA'">
                <div>
                    <h4 style="font-size: 13px; font-weight: 400; margin: 0;">${item.name}</h4>
                    <p style="font-size: 14px; font-weight: 600; color: #d32f2f; margin-top: 5px;">Rs. ${item.price.toLocaleString()}</p>
                </div>
            </div>
        `).join('');
    } else {
        resultsContainer.innerHTML = `<p style="font-size: 12px; color: #888; padding: 10px;">No results for "${query}"</p>`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('drawerSearchInput');
    if (searchInput) {
        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                executeSearch();
            }
        });
    }
});