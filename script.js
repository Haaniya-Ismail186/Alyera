/**
 * SAYA - FINAL STABLE SCRIPT
 */

// --- 1. PAGE LOAD PAR FORAN CHECK KAREIN ---
document.addEventListener('DOMContentLoaded', () => {
    checkUserSession();
});

function checkUserSession() {
    const session = localStorage.getItem('userSession');
    const authPopup = document.getElementById('authPopup');

    if (session) {
        console.log("User Logged In: Card will be bypassed.");
        // Agar ghalti se popup open reh gaya ho toh band kardein
        if (authPopup) authPopup.style.display = 'none';
    } else {
        console.log("No User Found: Card will show on Add to Cart.");
    }
}

// --- 2. ADD TO CART LOGIC (FORCEFUL) ---
function handleAddToCart() {
    // Refresh the check from storage
    const session = localStorage.getItem('userSession');

    if (!session) {
        // Agar session nahi hai (Khali hai ya null)
        openAuth();
    } else {
        // Agar session mil gaya (Login hai)
        closeAuth(); // Ensure popup is hidden
        alert("SAYA: Item added to your bag! ✨");
        
        // Yahan aap apna cart ka functional code likh sakti hain
    }
}

// --- 3. AUTH POPUP CONTROLS ---
function openAuth() {
    const authPopup = document.getElementById('authPopup');
    if (authPopup) {
        authPopup.style.display = 'flex';
        authPopup.classList.add('show-popup');
        document.body.style.overflow = 'hidden';
    }
}

function closeAuth() {
    const authPopup = document.getElementById('authPopup');
    if (authPopup) {
        authPopup.style.display = 'none';
        authPopup.classList.remove('show-popup');
        document.body.style.overflow = 'auto';
    }
}

// --- 4. SIDEBAR & SEARCH ---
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

// --- 5. OUTSIDE CLICK PROTECTION ---
window.onclick = function(event) {
    const authPopup = document.getElementById('authPopup');
    if (event.target === authPopup) {
        closeAuth();
    }
};