// Если на Render (не localhost), API идёт на тот же домен
const API_URL = "https://jihc-club.onrender.com"; // твой Render URL

document.addEventListener("DOMContentLoaded", () => {
    const clubInfo = document.getElementById("club-info");

    // 1. Получаем ID клуба из URL
    const urlParams = new URLSearchParams(window.location.search);
    const clubID = urlParams.get("id");

    if (!clubID) {
        clubInfo.innerHTML = "<p>Invalid club ID</p>";
        return;
    }

    // 2. Загружаем данные клуба
    fetch(`${API_URL}/clubs/${clubID}`, {
        headers: {
            "Authorization": "Bearer " + localStorage.getItem("token")
        }
    })
    .then(res => {
        if (!res.ok) {
            throw new Error("Failed to load club");
        }
        return res.json();
    })
    .then(club => {
        // 3. Показываем клуб
        clubInfo.innerHTML = `
            <div class="club-overview">
                <h1 class="club-title">${club.name}</h1>
                <p class="club-description">${club.description || "No description available."}</p>
                <div class="club-badges">
                    <span class="club-badge">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M8 8C10.21 8 12 6.21 12 4C12 1.79 10.21 0 8 0C5.79 0 4 1.79 4 4C4 6.21 5.79 8 8 8Z" fill="#6B7280"/>
                            <path d="M8 10C4.67 10 2 11.34 2 13V16H14V13C14 11.34 11.33 10 8 10Z" fill="#6B7280"/>
                        </svg>
                        <span>142 Members</span>
                    </span>
                    <span class="club-badge">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M14 2H2C0.9 2 0 2.9 0 4V14C0 15.1 0.9 16 2 16H14C15.1 16 16 15.1 16 14V4C16 2.9 15.1 2 14 2ZM14 14H2V6H14V14Z" fill="#6B7280"/>
                            <path d="M4 0V4H6V0H4ZM10 0V4H12V0H10Z" fill="#6B7280"/>
                        </svg>
                        <span>Established 2021</span>
                    </span>
                </div>
                <button id="join-btn" class="join-club-button">
                    Join Club
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M7.5 15L12.5 10L7.5 5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
            </div>
            
            <div class="announcements-section">
                <h2 class="announcements-title">Latest Announcements</h2>
                <div class="announcement-item">
                    <div class="announcement-icon trophy">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M6 9V2H18V9C18 12.31 15.31 15 12 15C8.69 15 6 12.31 6 9Z" stroke="#2563EB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M12 15V22" stroke="#2563EB" stroke-width="2" stroke-linecap="round"/>
                            <path d="M8 22H16" stroke="#2563EB" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    </div>
                    <div class="announcement-content">
                        <h3 class="announcement-title">Winter Hackathon Winners Announced</h3>
                        <p class="announcement-text">Congratulations to Team 'Binary Bandits' for taking first place in our annual winter hackathon! Check out the project gallery.</p>
                        <span class="announcement-time">2 days ago</span>
                    </div>
                </div>
                <div class="announcement-item">
                    <div class="announcement-icon calendar">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M19 4H5C3.89 4 3 4.9 3 6V20C3 21.1 3.89 22 5 22H19C20.1 22 21 21.1 21 20V6C21 4.9 20.1 4 19 4Z" stroke="#2563EB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M16 2V6M8 2V6M3 10H21" stroke="#2563EB" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    </div>
                    <div class="announcement-content">
                        <h3 class="announcement-title">Workshop Rescheduled</h3>
                        <p class="announcement-text">Due to the campus holiday, the 'Intro to Dynamic Programming' workshop has been moved to next Tuesday at 5 PM.</p>
                        <span class="announcement-time">5 days ago</span>
                    </div>
                </div>
                <div class="announcement-item">
                    <div class="announcement-icon document">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M14 2H6C5.47 2 4.96 2.21 4.59 2.59C4.21 2.96 4 3.47 4 4V20C4 20.53 4.21 21.04 4.59 21.41C4.96 21.79 5.47 22 6 22H18C18.53 22 19.04 21.79 19.41 21.41C19.79 21.04 20 20.53 20 20V8L14 2Z" stroke="#2563EB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M14 2V8H20" stroke="#2563EB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    <div class="announcement-content">
                        <h3 class="announcement-title">New Learning Resources Added</h3>
                        <p class="announcement-text">We've updated the club drive with new tutorials on Graph Theory and sorting algorithms. Happy coding!</p>
                        <span class="announcement-time">1 week ago</span>
                    </div>
                </div>
            </div>
        `;

        // 4. Нажатие кнопки JOIN
        document.getElementById("join-btn").addEventListener("click", () => {
            joinClub(club.id);
        });
    })
    .catch(err => {
        clubInfo.innerHTML = `<p style="color:red;">Ошибка загрузки клуба: ${err.message}</p>`;
    });
});

// ⚡ функция для вступления
function joinClub(clubID) {
    const userID = localStorage.getItem("userID");
    const token = localStorage.getItem("token");

    if (!token || !userID) {
        alert("You must be logged in");
        return;
    }

    fetch(`${API_URL}/clubs/join`, {
        method: "POST",
        headers: {
            "Authorization": "Bearer " + token,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            user_id: Number(userID),
            club_id: Number(clubID)
        })
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
    })
    .catch(() => alert("Failed to join club"));
}
