// async function login() {
//     let email = document.getElementById("email").value;
//     let password = document.getElementById("password").value;

//     let res = await send("POST", "/login", { email, password });

//     if (res.token) {
//         localStorage.setItem("token", res.token);
//         localStorage.setItem("role", res.role);

//         if (res.role === "admin") location.href = "admin.html";
//         else location.href = "dashboard.html";
//     } else alert("Ошибка входа");
// }

// async function registerUser() {
//     let name = document.getElementById("name").value;
//     let email = document.getElementById("email").value;
//     let password = document.getElementById("password").value;

//     let res = await send("POST", "/register", { name, email, password });

//     if (res.message) location.href = "login.html";
// }
// Если на Render (не localhost), API идёт на тот же домен
const API_URL = "https://jihc-club.onrender.com"; // твой Render URL


async function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const res = await fetch(`${API_URL}/login`, {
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
// async function registerUser() {
//     const name = document.getElementById("name").value.trim();
//     const email = document.getElementById("email").value.trim();
//     const password = document.getElementById("password").value;

//     // Валидация email
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//         alert("Введите корректный email");
//         return;
//     }

//     if (password.length < 6) {
//         alert("Пароль должен быть минимум 6 символов");
//         return;
//     }

//     let res; // объявляем переменную заранее
//     try {
//         console.log("Register data:", {name, email, password});
//         res = await fetch(API_URL + "/register", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ name, email, password })
//         });

//         const data = await res.json();
//         console.log("Server response:", data);
//         console.log("Status:", res.status);
//         console.log("Response body:", data);

//         if (!res.ok) {
//             alert(data.error || "Ошибка регистрации");
//             return;
//         }

//         alert("Успешная регистрация!");
//         location.href = "login.html";

//     } catch (e) {
//         alert("Ошибка регистрации: " + e.message);
//     }
// }
async function registerUser() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    try {
        const res = await fetch(`${API_URL}/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password })
        });

        const text = await res.text();
        console.log("Server response:", text);

        if (!res.ok) {
            alert(text);
            return;
        }

        alert("Успешная регистрация!");
        location.href = "login.html";

    } catch (e) {
        console.error(e);
        alert("Ошибка регистрации: " + e.message);
    }
}
