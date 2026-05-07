/**
 * SAYA - LOGIN LOGIC
 * Yeh code user ko authorize karega aur portal par bhejega.
 */

const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // 1. Input fields se data uthayein
        // Note: Check karein ke aapki HTML mein IDs 'lEmail' aur 'lPass' hi hain
        const email = document.getElementById('lEmail').value;
        const password = document.getElementById('lPass').value;

        // 2. Simple Validation
        if (email && password.length >= 6) {
            
            // 3. User ka naam email se nikalna (e.g., 'ayesha' from 'ayesha@mail.com')
            const extractedName = email.split('@')[0];

            // 4. Data Object banayein (Wahi format jo Account page ko chahiye)
            const userData = {
                name: extractedName,
                email: email,
                loginTime: new Date().toLocaleTimeString()
            };

            // 5. STORAGE LOGIC: 'userSession' key ka istemal karein
            // Purane items ko clear karke sirf ye object save karein
            localStorage.setItem('userSession', JSON.stringify(userData));
            
            // Optional: Connectivity ke liye purani key bhi rakh sakte hain agar kahin aur use ho rahi ho
            localStorage.setItem('isLoggedIn', 'true');

            alert("Login Successful!");

            // 6. REDIRECT: Seedha Account page par bhej dein
            window.location.href = 'account.html';

        } else {
            alert("Please enter a valid email and password (min 6 characters).");
        }
    });
}

/**
 * Agar user pehle se login ho aur login page par aaye, 
 * toh usay seedha portal (account.html) par bhej dena.
 */
window.onload = function() {
    if (localStorage.getItem('userSession')) {
        window.location.href = 'account.html';
    }
};