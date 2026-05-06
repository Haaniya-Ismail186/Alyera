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