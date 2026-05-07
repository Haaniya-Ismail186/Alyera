function toggleMenu(isOpen) {
    const sidebar = document.getElementById('mobileSidebar');
    if (sidebar) {
        if (isOpen) {
            sidebar.classList.add('active');
            document.body.style.overflow = 'hidden'; // Scroll stop
        } else {
            sidebar.classList.remove('active');
            document.body.style.overflow = 'auto'; // Scroll start
        }
    }
}

// Sidebar ke bahar click karne se band ho jaye
document.addEventListener('click', (e) => {
    const sidebar = document.getElementById('mobileSidebar');
    const menuBtn = document.getElementById('menuBtn');
    if (sidebar.classList.contains('active')) {
        if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
            toggleMenu(false);
        }
    }
});











// 1. Products Data (For Live Search Display)
const products = [
    { name: "Unstitched Printed Lawn 3 Piece", price: 2999, img: "p1.jpg" },
    { name: "Luxury Embroidered Kaftaan", price: 8500, img: "p2.jpg" },
    { name: "Stitched Coords Set", price: 4200, img: "p3.jpg" },
    { name: "Jacquard Printed Shirt", price: 2500, img: "p4.jpg" }
];

// 2. Sidebar Toggle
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

// 3. Search & Redirect Logic
function executeSearch() {
    const input = document.getElementById('drawerSearchInput');
    const resultsContainer = document.getElementById('liveSearchResults');
    const query = input.value.toLowerCase().trim();

    if (query === "") {
        resultsContainer.innerHTML = "";
        return;
    }

    // --- Page Redirection Logic (Based on your links) ---
    // Agar user Enter dabaye ya specific word likhe
    const routes = {
        "home": "index.html",
        "about us": "about.html",
        "about": "about.html",
        "traditional": "traditional.html",
        "everyday": "everyday.html",
        "cord sets": "cord sets.html",
        "coords": "cord sets.html",
        "kaftan": "kaftan.html",
        "kaftaan": "kaftan.html",
        "maxi": "maxis.html",
        "maxis": "maxis.html",
        "new arrival": "new arrival.html",
        "new": "new arrival.html"
    };

    // Check if query matches any route
    if (routes[query]) {
        window.location.href = routes[query];
        return; 
    }

    // --- Live Search Display (If no direct match) ---
    const filtered = products.filter(item => 
        item.name.toLowerCase().includes(query)
    );

    if (filtered.length > 0) {
        resultsContainer.innerHTML = filtered.map(item => `
            <div class="product-item" style="display: flex; gap: 12px; margin-bottom: 15px; align-items: center; border-bottom: 1px solid #eee; padding-bottom: 10px;">
                <img src="${item.img}" style="width: 60px; height: 80px; object-fit: cover;" onerror="this.src='https://via.placeholder.com/60x80?text=SAYA'">
                <div>
                    <h4 style="font-size: 13px; font-weight: 400; margin: 0;">${item.name}</h4>
                    <p style="font-size: 14px; font-weight: 600; color: #d32f2f; margin-top: 5px;">Rs. ${item.price.toLocaleString()}</p>
                </div>
            </div>
        `).join('');
    } else {
        resultsContainer.innerHTML = `<p style="font-size: 12px; color: #888; padding: 10px;">No products found for "${query}"</p>`;
    }
}

// 4. Keydown Listener (Enter Key Fix)
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('drawerSearchInput');
    if (searchInput) {
        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault(); // Page reload hone se rokega
                executeSearch();    // Redirect ya Search chalayega
            }
        });
    }
});