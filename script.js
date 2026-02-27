document.addEventListener("DOMContentLoaded", function () {

    // ==========================
    // REGISTRATION
    // ==========================
    const registerForm = document.getElementById("registerForm");

    if (registerForm) {
        registerForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.getElementById("regName").value.trim();
            const email = document.getElementById("regEmail").value.trim();
            const password = document.getElementById("regPassword").value.trim();

            if (!name || !email || !password) {
                alert("Please fill all fields.");
                return;
            }

            if (localStorage.getItem(email)) {
                alert("User already exists. Please login.");
                return;
            }

            const user = {
                name: name,
                email: email,
                password: password,
                role: "student",
                joined: new Date().toLocaleDateString()
            };

            localStorage.setItem(email, JSON.stringify(user));

            alert("Registration successful!");
            window.location.href = "index.html";
        });
    }


    // ==========================
    // LOGIN
    // ==========================
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const email = document.getElementById("loginEmail").value.trim();
            const password = document.getElementById("loginPassword").value.trim();

            const storedUser = JSON.parse(localStorage.getItem(email));

            if (!storedUser) {
                alert("User not found. Please register.");
                return;
            }

            if (storedUser.password !== password) {
                alert("Incorrect password.");
                return;
            }

            localStorage.setItem("loggedInUser", email);

            alert("Login successful!");
            window.location.href = "dashboard.html";
        });
    }


    // ==========================
    // DASHBOARD PROTECTION
    // ==========================
    const currentUserEmail = localStorage.getItem("loggedInUser");

    if (window.location.pathname.includes("dashboard.html")) {

        if (!currentUserEmail) {
            window.location.href = "index.html";
            return;
        }

        const user = JSON.parse(localStorage.getItem(currentUserEmail));

        // Update UI if elements exist
        const nameDisplay = document.getElementById("userName");
        const roleDisplay = document.getElementById("roleDisplay");
        const joinedDate = document.getElementById("joinedDate");

        if (nameDisplay) nameDisplay.innerText = user.name;
        if (roleDisplay) roleDisplay.innerText = user.role;
        if (joinedDate) joinedDate.innerText = user.joined;
    }

});


// ==========================
// ROLE SWITCH FUNCTION
// ==========================
function changeRole(role) {

    const currentUserEmail = localStorage.getItem("loggedInUser");
    if (!currentUserEmail) return;

    const user = JSON.parse(localStorage.getItem(currentUserEmail));

    user.role = role;
    localStorage.setItem(currentUserEmail, JSON.stringify(user));

    location.reload();
}
// SIDEBAR TOGGLE
const toggleBtn = document.getElementById("toggleBtn");
const sidebar = document.getElementById("sidebar");

if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {

        if (window.innerWidth <= 768) {
            sidebar.classList.toggle("active");
        } else {
            sidebar.classList.toggle("collapsed");
        }
    });
}


// ACTIVE MENU HIGHLIGHT
const menuItems = document.querySelectorAll(".sidebar ul li");

menuItems.forEach(item => {
    item.addEventListener("click", function () {
        menuItems.forEach(i => i.classList.remove("active"));
        this.classList.add("active");

        if (window.innerWidth <= 768) {
            sidebar.classList.remove("active");
        }
    });
});
