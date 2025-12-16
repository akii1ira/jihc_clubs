// const API = "http://localhost:8080";

// async function send(method, url, body = null, auth = false) {
//     let headers = { "Content-Type": "application/json" };

//     if (auth) {
//         headers["Authorization"] = localStorage.getItem("token");
//     }

//     const res = await fetch(API + url, {
//         method,
//         headers,
//         body: body ? JSON.stringify(body) : undefined
//     });

//     return res.json();
// }

// Если на Render (не localhost), API идёт на тот же домен
const API= "https://jihc-club.onrender.com"; // твой Render URL


async function request(url, method = "GET", body = null, auth = false) {
    let headers = { "Content-Type": "application/json" };

    if (auth) {
        const token = localStorage.getItem("token");
        if (token) headers["Authorization"] = "Bearer " + token;
    }

    let res = await fetch(API + url, {
        method,
        headers,
        body: body ? JSON.stringify(body) : null
    });

    if (!res.ok) {
        let err = await res.text();
        throw new Error(err);
    }

    return await res.json().catch(() => ({}));
}
