// async function loadClubs() {
//     let data = await send("GET", "/clubs/list");

//     let container = document.getElementById("clubs");
//     container.innerHTML = "";

//     data.forEach(club => {
//         container.innerHTML += `
//             <div class="club">
//                 <h3>${club.name}</h3>
//                 <p>${club.description}</p>
//                 <button class="join-btn" onclick="joinClub(${club.id})">Join</button>
//             </div>`;
//     });
// }

// async function joinClub(id) {
//     await send("POST", `/clubs/join/${id}`, null, true);
//     alert("Вы успешно присоединились");
// }

// loadClubs();

// async function loadClubs() {
//     try {
//         const clubs = await request("/clubs", "GET", null, true);

//         const list = document.getElementById("clubs");
//         list.innerHTML = "";

//         clubs.forEach(c => {
//             let block = document.createElement("div");
//             block.className = "club";
//             block.innerHTML = `
//                 <h3>${c.name}</h3>
//                 <p>${c.description}</p>
//                 <button onclick="joinClub(${c.id}, '${c.name}')">Вступить</button>
//             `;
//             list.appendChild(block);
//         });
//     } catch (e) {
//         alert("Ошибка загрузки клубов: " + e.message);
//     }
// }

async function loadClubs() {
    try {
        const clubs = await request("/clubs", "GET", null, true);

        const list = document.getElementById("clubs");
        list.innerHTML = "";

        if (!clubs || clubs.length === 0) {
            list.innerHTML = '<p style="text-align: center; color: #6B7280; padding: 40px;">No clubs available at the moment.</p>';
            return;
        }

        const statuses = ["Open for Registration", "Active", "Full", "Waitlist"];
        const icons = {
            "coding": `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M10 8L6 12L10 16M22 8L26 12L22 16M20 6L12 26" stroke="#2563EB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
            "robotics": `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="8" y="8" width="16" height="16" rx="2" stroke="#2563EB" stroke-width="2"/><circle cx="12" cy="12" r="1.5" fill="#2563EB"/><circle cx="20" cy="12" r="1.5" fill="#2563EB"/><path d="M12 20H20" stroke="#2563EB" stroke-width="2" stroke-linecap="round"/></svg>`,
            "debate": `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M16 8C12.69 8 10 10.69 10 14C10 17.31 12.69 20 16 20C19.31 20 22 17.31 22 14C22 10.69 19.31 8 16 8Z" stroke="#2563EB" stroke-width="2"/><path d="M8 24C8 20.69 11.58 18 16 18C20.42 18 24 20.69 24 24" stroke="#2563EB" stroke-width="2" stroke-linecap="round"/></svg>`,
            "default": `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="6" y="6" width="20" height="20" rx="2" stroke="#2563EB" stroke-width="2"/></svg>`
        };

        clubs.forEach((c, index) => {
            let card = document.createElement("div");
            card.className = "club-card";
            
            const firstLetter = c.name.charAt(0).toUpperCase();
            const statusIndex = index % statuses.length;
            const status = statuses[statusIndex];
            const statusClass = status === "Open for Registration" || status === "Active" ? "status-open" : 
                               status === "Full" ? "status-full" : "status-waitlist";
            
            let icon = icons.default;
            const nameLower = c.name.toLowerCase();
            if (nameLower.includes("coding") || nameLower.includes("algorithm")) icon = icons.coding;
            else if (nameLower.includes("robot")) icon = icons.robotics;
            else if (nameLower.includes("debate")) icon = icons.debate;

            card.innerHTML = `
                <div class="club-card-status ${statusClass}">${status}</div>
                <div class="club-card-icon">${icon}</div>
                <h3 class="club-card-title">${c.name}</h3>
                <p class="club-card-description">${c.description || "Join us for exciting activities and learning opportunities."}</p>
                <a href="club.html?id=${c.id}" class="club-card-button">View Club</a>
            `;
            list.appendChild(card);
        });
    } catch (e) {
        const list = document.getElementById("clubs");
        list.innerHTML = `<p style="text-align: center; color: #EF4444; padding: 40px;">Error loading clubs: ${e.message}</p>`;
    }
}

async function joinClub(id, name) {
    try {
        await request(`/clubs/join/${id}`, "POST", {}, true);
        alert("Вы вступили в клуб: " + name);
    } catch (e) {
        alert("Ошибка: " + e.message);
    }
}

loadClubs();
