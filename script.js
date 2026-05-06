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