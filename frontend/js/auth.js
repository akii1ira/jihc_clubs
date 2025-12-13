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

const API_URL = "http://localhost:8080";

async function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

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

async function registerUser() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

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

        alert("Успешная регистрация!");
        location.href = "login.html";

    } catch (e) {
        alert("Ошибка регистрации: " + e.message);
    }
}
