/**
 * Sidebar Toggle Function
 * Isse menu slider open aur close hoga
 */
function toggleMenu(isOpen) {
    const sidebar = document.getElementById('mobileSidebar');
    
    if (sidebar) {
        if (isOpen) {
            // Sidebar ko "active" class dena (Left: 0 ho jayega)
            sidebar.classList.add('active');
            // Background scroll disable karna premium feel ke liye
            document.body.style.overflow = 'hidden'; 
        } else {
            // Sidebar se "active" class hatana (Left: -100% ho jayega)
            sidebar.classList.remove('active');
            // Scroll wapas enable karna
            document.body.style.overflow = 'auto';
        }
    }
}

/**
 * Navbar Scroll Effect
 * Jab user 50px se niche scroll karega toh navbar thoda compact ho jayega
 */
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = "5px 0";
        navbar.style.boxShadow = "0 2px 15px rgba(0,0,0,0.08)";
    } else {
        navbar.style.padding = "0";
        navbar.style.boxShadow = "none";
    }
});

/**
 * Click Outside to Close
 * Agar user sidebar ke bahar click kare toh sidebar khud band ho jaye
 */
document.addEventListener('click', (event) => {
    const sidebar = document.getElementById('mobileSidebar');
    const menuBtn = document.getElementById('menuBtn');

    // Check agar click sidebar ke bahar aur menu button ke bahar hua hai
    if (sidebar.classList.contains('active')) {
        if (!sidebar.contains(event.target) && !menuBtn.contains(event.target)) {
            toggleMenu(false);
        }
    }
});

/**
 * Esc Key to Close
 * Keyboard se 'Escape' dabane par bhi menu band ho jayega
 */
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        toggleMenu(false);
    }
});








/**
 * ALYERA - UNIFIED LOGIC CONTROL
 * (Product Modal, Toggles, Quantity, and Auth Card)
 */

const productModal = document.getElementById('productModal');
const authPopup = document.getElementById('authPopup');

// --- 1. PRODUCT MODAL OPEN ---
function openProduct(title, price, imgList, code, color, fabric, description) {
    // Details update karna
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalPrice').innerText = price;
    document.getElementById('designCode').innerText = code;
    document.getElementById('colorName').innerText = color;
    document.getElementById('fabricType').innerText = fabric;
    
    const descP = document.getElementById('modalDescription');
    if (descP) descP.innerText = description;

    // Reset Gallery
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

    // Modal Display
    productModal.style.display = 'block';
    document.body.style.overflow = 'hidden';

    // Quantity reset jab naya product khule
    resetQty();
    
    // Toggles initialize karna
    setupToggles();
}

// --- 2. ACCORDION / TOGGLE LOGIC ---
function setupToggles() {
    const headers = document.querySelectorAll('.spec-header');
    headers.forEach(header => {
        header.onclick = function() {
            const item = this.parentElement;
            const isActive = item.classList.contains('active');

            // Sab band karein
            document.querySelectorAll('.spec-item').forEach(el => {
                el.classList.remove('active');
                const icon = el.querySelector('i');
                if (icon) icon.className = 'ph ph-plus';
            });

            // Current kholien agar pehle band tha
            if (!isActive) {
                item.classList.add('active');
                const icon = this.querySelector('i');
                if (icon) icon.className = 'ph ph-minus';
            }
        };
    });
}

// --- 3. QUANTITY LOGIC ---
function changeQty(val) {
    const qtyInput = document.getElementById('prodQty');
    if (!qtyInput) return;

    let currentQty = parseInt(qtyInput.value) || 1;
    let newQty = currentQty + val;

    if (newQty >= 1) {
        qtyInput.value = newQty;
    }
}

function resetQty() {
    const qtyInput = document.getElementById('prodQty');
    if (qtyInput) qtyInput.value = 1;
}

// --- 4. AUTH POPUP LOGIC (ADD TO CART) ---
function openAuth() {
    if (authPopup) {
        // Overlay show karna (CSS class 'show-popup' use ho rahi hai)
        authPopup.style.display = 'flex'; 
        authPopup.classList.add('show-popup');
        document.body.style.overflow = 'hidden';
    }
}

function closeAuth() {
    if (authPopup) {
        authPopup.classList.remove('show-popup');
        authPopup.style.display = 'none';
        // Agar product modal bhi band hai tabhi scroll enable karein
        if (productModal.style.display !== 'block') {
            document.body.style.overflow = 'auto';
        }
    }
}

// --- 5. MODAL CLOSE ---
function closeModal() {
    if (productModal) productModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// --- 6. GLOBAL CONTROLS (Outside Click) ---
window.addEventListener('click', (e) => {
    // Agar modal ya auth ke bahar click ho
    if (e.target === productModal) {
        closeModal();
    }
    if (e.target === authPopup) {
        closeAuth();
    }
});

// Size Selection
function selectSize(btn) {
    document.querySelectorAll('.size-options span').forEach(s => s.classList.remove('active'));
    btn.classList.add('active');
}