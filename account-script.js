/**
 * ALYERA ACCOUNT PORTAL - CORE LOGIC
 * Handles: Session, Tabs, Profile Updates, and Address Management
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Security Check: Agar session nahi hai toh home page par bhej do
    const sessionData = localStorage.getItem('userSession');
    
    if (!sessionData) {
        console.warn("Unauthorized access. Redirecting to home...");
        window.location.href = "index.html"; 
        return;
    }

    try {
        const user = JSON.parse(sessionData);

        // 2. UI Initialize: Sidebar aur Form fields ko fill karna
        populateUserData(user);

        console.log("Portal: Welcome back, " + user.name);

    } catch (error) {
        console.error("Session Error:", error);
        handleLogout(); 
    }
});

/**
 * POPULATE USER DATA
 * LocalStorage se data nikal kar screen par dikhana
 */
function populateUserData(user) {
    // Sidebar Elements
    const sidebarName = document.getElementById('sidebarName');
    const sidebarEmail = document.getElementById('sidebarEmail');
    
    // Profile Form Elements
    const editName = document.getElementById('editName');
    const editEmail = document.getElementById('editEmail');
    const editPhone = document.getElementById('editPhone');
    const editGender = document.getElementById('editGender');
    const editDob = document.getElementById('editDob');

    // Name ko uppercase mein sidebar par dikhana
    const displayName = user.name ? user.name.toUpperCase() : "VALUED CUSTOMER";

    if (sidebarName) sidebarName.innerText = displayName;
    if (sidebarEmail) sidebarEmail.innerText = user.email || "No email linked";

    // Form Inputs (Profile Section)
    if (editName) editName.value = user.name || "";
    if (editEmail) editEmail.value = user.email || "";
    if (editPhone) editPhone.value = user.phone || "";
    if (editGender) editGender.value = user.gender || "female";
    if (editDob) editDob.value = user.dob || "";
}

/**
 * TAB SWITCHING SYSTEM
 * Different sections (Orders, Profile, Addresses) ke beech switch karne ke liye
 */
function showTab(tabId, btnElement) {
    // Saare panels ko hide karein
    const panels = document.querySelectorAll('.tab-panel');
    panels.forEach(panel => panel.classList.remove('active'));

    // Saare nav buttons se active style hatayein
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => item.classList.remove('active'));

    // Current panel aur button ko active karein
    const targetPanel = document.getElementById(tabId + 'Tab');
    if (targetPanel) {
        targetPanel.classList.add('active');
        btnElement.classList.add('active');
    }
}

/**
 * PROFILE UPDATE LOGIC
 * User jab 'Save Changes' dabaye toh LocalStorage update ho jaye
 */
function updateProfile() {
    const session = JSON.parse(localStorage.getItem('userSession'));
    
    // Naya data collect karein
    const updatedUser = {
        ...session,
        name: document.getElementById('editName').value,
        phone: document.getElementById('editPhone').value,
        gender: document.getElementById('editGender').value,
        dob: document.getElementById('editDob').value
    };

    // LocalStorage mein save karein
    localStorage.setItem('userSession', JSON.stringify(updatedUser));
    
    // Sidebar name forun update karein
    document.getElementById('sidebarName').innerText = updatedUser.name.toUpperCase();
    
    // Success feedback
    alert("✨ Your ALYERA profile has been updated successfully!");
}

/**
 * ADDRESS FORM TOGGLE
 * 'Add New' button dabane par form dikhana ya chupana
 */
function toggleAddressForm() {
    const form = document.getElementById('addressForm');
    if (form) {
        const isHidden = form.style.display === 'none';
        form.style.display = isHidden ? 'block' : 'none';
        
        if (isHidden) {
            form.scrollIntoView({ behavior: 'smooth' });
        }
    }
}

/**
 * LOGOUT FUNCTION
 * Session clear karke Home page par bhej deta hai
 */
function handleLogout() {
    const confirmLogout = confirm("Are you sure you want to log out from ALYERA?");
    
    if (confirmLogout) {
        localStorage.removeItem('userSession');
        console.log("Session cleared.");
        window.location.href = "index.html";
    }
}

/**
 * MICRO-INTERACTIONS
 * Extra animations ya small features
 */
// Escape key dabane par Address form band ho jaye
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const form = document.getElementById('addressForm');
        if (form) form.style.display = 'none';
    }
});