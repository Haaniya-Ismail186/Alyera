/**
 * SAYA - SIGNUP LOGIC
 * Yeh code user ka account banayega aur data save karke portal par bhejega.
 */

const signupForm = document.getElementById('signupForm');

if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // 1. Fields se data nikalna
        // (Check karein ke aapki HTML mein IDs yahi hain: 'fname', 'lname', 'email', 'password')
        const firstName = document.getElementById('fname').value;
        const lastName = document.getElementById('lname').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // 2. Password Validation
        if (password.length < 8) {
            alert("Password must be at least 8 characters long.");
            return;
        }

        // 3. User Data Object (Vahi format jo Account page ko chahiye)
        const userData = {
            name: firstName + " " + lastName,
            email: email,
            joinedDate: new Date().toLocaleDateString()
        };

        // 4. STORAGE LOGIC (Sabse Zaroori)
        // Hum poora object 'userSession' ke naam se save kar rahe hain
        localStorage.setItem('userSession', JSON.stringify(userData));
        
        // Extra security ke liye isLoggedIn bhi set kar sakte hain
        localStorage.setItem('isLoggedIn', 'true');

        alert("Account Created Successfully!");

        // 5. REDIRECT: Seedha Account Portal par bhej dena
        window.location.href = 'account.html'; 
    });
}

/**
 * Agar user pehle se login ho toh signup page access na karne dena
 */
window.onload = function() {
    if (localStorage.getItem('userSession')) {
        window.location.href = 'account.html';
    }
};