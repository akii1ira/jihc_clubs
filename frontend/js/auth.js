const API_URL = "https://jihc-club.onrender.com"; // или "http://localhost:8080" для локала

// --- LOGIN ---
async function login() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    try {
        const res = await fetch(API_URL + "/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data.error || "Ошибка входа");
            return;
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);
        localStorage.setItem("userID", data.id);

        if (data.role === "admin") {
            location.href = "admin.html";
        } else {
            location.href = "dashboard.html";
        }
    } catch (e) {
        alert("Ошибка входа: " + e.message);
    }
}

// --- REGISTER ---
async function registerUser() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    try {
        const res = await fetch(API_URL + "/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password })
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data.error || "Ошибка регистрации");
            return;
        }

        alert(data.message || "Успешная регистрация!");
        location.href = "login.html";
    } catch (e) {
        alert("Ошибка регистрации: " + e.message);
    }
}
