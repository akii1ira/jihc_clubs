// async function loadAdminClubs() {
//     let data = await send("GET", "/clubs/list");

//     let container = document.getElementById("adminClubs");
//     container.innerHTML = "";

//     data.forEach(c => {
//         container.innerHTML += `
//         <div class="club">
//             <h3>${c.name}</h3>
//             <p>${c.description}</p>
//             <button class="remove-btn" onclick="deleteClub(${c.id})">Удалить</button>
//         </div>`;
//     });
// }

// async function createClub() {
//     let name = document.getElementById("clubName").value;
//     let description = document.getElementById("clubDescription").value;

//     await send("POST", "/clubs/create", { name, description }, true);
//     loadAdminClubs();
// }

// async function deleteClub(id) {
//     await send("DELETE", `/clubs/${id}`, null, true);
//     loadAdminClubs();
// }

// loadAdminClubs();
async function createClub() {
    const name = document.getElementById("clubName").value;
    const description = document.getElementById("clubDescription").value;

    if (!name || !description) {
        alert("Please fill in all fields");
        return;
    }

    try {
        await request("/clubs/create", "POST", { name, description }, true);
        alert("Club created successfully!");
        hideCreateForm();
        loadAdminClubs();
    } catch (e) {
        alert("Error: " + e.message);
    }
}

async function loadAdminClubs() {
    try {
        const clubs = await request("/clubs", "GET", null, true);

        const list = document.getElementById("adminClubs");
        list.innerHTML = "";

        // Update stats
        document.getElementById("total-clubs").textContent = clubs.length;
        document.getElementById("active-members").textContent = clubs.reduce((sum, c) => sum + (c.members_count || 0), 0).toLocaleString();
        document.getElementById("pending-approvals").textContent = clubs.filter(c => c.status === "pending").length;
        document.getElementById("events-month").textContent = "18"; // Placeholder

        clubs.forEach(c => {
            let row = document.createElement("tr");//вот тут добавляются клубы в таблицу
            
            const firstLetter = c.name.charAt(0).toUpperCase();
            const colors = ["#3B82F6", "#8B5CF6", "#F59E0B", "#10B981", "#EF4444"];
            const colorIndex = firstLetter.charCodeAt(0) % colors.length;
            const badgeColor = colors[colorIndex];
            
            const status = "Active";

            const statusClass = status === "Active" ? "status-badge active" : "status-badge pending";
            
            const createdDate = c.created_at ? new Date(c.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : "N/A";
            
            row.innerHTML = `
                <td>
                    <div class="club-name-cell">
                        <div class="club-badge-circle" style="background-color: ${badgeColor}">${firstLetter}</div>
                        <span>${c.name}</span>
                    </div>
                </td>
                <td>${c.category || "General"}</td>
                <td>${c.members_count || 0}</td>
                <td><span class="${statusClass}">${status}</span></td>
                <td>${createdDate}</td>
                <td>
                    <div class="action-buttons">
                        ${status === "Active" ? `
                            <button class="action-btn edit" onclick="editClub(${c.id})" title="Edit">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M11.333 2.00001C11.5084 1.82445 11.7163 1.68506 11.9447 1.59033C12.1731 1.4956 12.4173 1.44739 12.6667 1.44739C12.9161 1.44739 13.1603 1.4956 13.3887 1.59033C13.6171 1.68506 13.825 1.82445 14 2.00001C14.1756 2.17546 14.315 2.38338 14.4097 2.61179C14.5044 2.8402 14.5526 3.0844 14.5526 3.33379C14.5526 3.58318 14.5044 3.82738 14.4097 4.05579C14.315 4.2842 14.1756 4.49212 14 4.66757L5.00001 13.6676L1.33334 14.6676L2.33334 11.0009L11.333 2.00001Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </button>
                            <button class="action-btn delete" onclick="deleteClub(${c.id})" title="Delete">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M2 4H14M12.6667 4V13.3333C12.6667 13.687 12.5262 14.0261 12.2761 14.2762C12.026 14.5263 11.6869 14.6667 11.3333 14.6667H4.66667C4.31305 14.6667 3.97391 14.5263 3.72381 14.2762C3.47371 14.0261 3.33334 13.687 3.33334 13.3333V4M5.33334 4V2.66667C5.33334 2.31305 5.47371 1.97391 5.72381 1.72381C5.97391 1.47371 6.31305 1.33334 6.66667 1.33334H9.33334C9.68696 1.33334 10.0261 1.47371 10.2762 1.72381C10.5263 1.97391 10.6667 2.31305 10.6667 2.66667V4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </button>
                        ` : `
                            <button class="action-btn approve" onclick="approveClub(${c.id})" title="Approve">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </button>
                            // <button class="action-btn reject" onclick="rejectClub(${c.id})" title="Reject">
                            //     <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            //         <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            //     </svg>
                            // </button>
                            <td>
                                <button onclick="deleteClub(${c.id})">🗑 Delete</button>
                            </td>

                        `}
                    </div>
                </td>
            `;
            list.appendChild(row);
        });
    } catch (e) {
        alert("Ошибка: " + e.message);
    }
}

function editClub(id) {
    alert("Edit club " + id + " - Feature not implemented");
}
function deleteClub(id) {
    console.log("DELETE club id =", id);

    if (confirm("Are you sure you want to delete this club?")) {
        request(`/clubs/${id}`, "DELETE", null, true)
            .then(() => {
                alert("Club deleted");
                loadAdminClubs();
            })
            .catch(e => alert("Error: " + e.message));
    }
}


function approveClub(id) {
    alert("Approve club " + id + " - Feature not implemented");
}

// function rejectClub(id) {
//     if (confirm("Are you sure you want to reject this club?")) {
//         alert("Club rejected");
//         loadAdminClubs();
//     }
// }

loadAdminClubs();
