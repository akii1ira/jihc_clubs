// package handlers

// import (
// 	"database/sql"
// 	"encoding/json"
// 	"net/http"
// 	"context"
// 	"jihc_clubs/internal/utils"
// )

// type Club struct {
// 	ID   int    `json:"id"`
// 	Name string `json:"name"`
// }

// type ClubHandler struct {
// 	DB *sql.DB
// }

// func NewClubHandler(db *sql.DB) *ClubHandler {
// 	return &ClubHandler{DB: db}
// }

// // Admin — создаёт клуб
// func (h *ClubHandler) CreateClub(w http.ResponseWriter, r *http.Request) {
// 	if r.Method != http.MethodPost {
// 		w.WriteHeader(http.StatusMethodNotAllowed)
// 		return
// 	}

// 	var club Club
// 	json.NewDecoder(r.Body).Decode(&club)

// 	_, err := h.DB.Exec("INSERT INTO clubs (name) VALUES (?)", club.Name)
// 	if err != nil {
// 		http.Error(w, "DB error", http.StatusBadRequest)
// 		return
// 	}

// 	json.NewEncoder(w).Encode(map[string]string{
// 		"message": "Club created",
// 	})
// }

// // Получить список клубов
// func (h *ClubHandler) GetClubs(w http.ResponseWriter, r *http.Request) {
// 	rows, err := h.DB.Query("SELECT id, name FROM clubs")
// 	if err != nil {
// 		http.Error(w, "DB error", http.StatusBadRequest)
// 		return
// 	}
// 	defer rows.Close()

// 	var clubs []Club
// 	for rows.Next() {
// 		var c Club
// 		rows.Scan(&c.ID, &c.Name)
// 		clubs = append(clubs, c)
// 	}

// 	json.NewEncoder(w).Encode(clubs)
// }

// func (h *ClubHandler) JoinClub(w http.ResponseWriter, r *http.Request) {
//     if r.Method != http.MethodPost {
//         w.WriteHeader(http.StatusMethodNotAllowed)
//         return
//     }

//     var data struct {
//         UserID int `json:"user_id"`
//         ClubID int `json:"club_id"`
//     }

//     json.NewDecoder(r.Body).Decode(&data)

//     // 1. Добавить в MySQL
//     _, err := h.DB.Exec(
//         "INSERT INTO club_members (user_id, club_id) VALUES (?, ?)",
//         data.UserID, data.ClubID,
//     )
//     if err != nil {
//         http.Error(w, "Already joined or DB error", http.StatusBadRequest)
//         return
//     }

//     // 2. Получить данные пользователя и клуба
//     var name, email, clubName string

//     h.DB.QueryRow("SELECT name, email FROM users WHERE id=?", data.UserID).Scan(&name, &email)
//     h.DB.QueryRow("SELECT name FROM clubs WHERE id=?", data.ClubID).Scan(&clubName)

//     // 3. Добавить в Google Sheets
//     go utils.AddToGoogleSheet(context.Background(), name, email, clubName)

//     w.WriteHeader(http.StatusOK)
//     json.NewEncoder(w).Encode(map[string]string{
//         "message": "Joined club successfully!",
//     })
// }


package handlers

import (
	"database/sql"
	"encoding/json"
	"net/http"
	"context"
	"jihc_clubs/internal/utils"
)

type Club struct {
	ID          int    `json:"id"`
	Name        string `json:"name"`
	Description string `json:"description"`
}

type ClubHandler struct {
	DB *sql.DB
}

func NewClubHandler(db *sql.DB) *ClubHandler {
	return &ClubHandler{DB: db}
}

// Admin — создаёт клуб
func (h *ClubHandler) CreateClub(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		w.WriteHeader(http.StatusMethodNotAllowed)
		return
	}

	var club Club
	json.NewDecoder(r.Body).Decode(&club)

	_, err := h.DB.Exec(
		"INSERT INTO clubs (name, description) VALUES (?, ?)",
		club.Name, club.Description,
	)
	if err != nil {
		http.Error(w, "DB error", http.StatusBadRequest)
		return
	}

	json.NewEncoder(w).Encode(map[string]string{
		"message": "Club created",
	})
}

// Получить список клубов
func (h *ClubHandler) GetClubs(w http.ResponseWriter, r *http.Request) {
	rows, err := h.DB.Query("SELECT id, name, description FROM clubs")
	if err != nil {
		http.Error(w, "DB error", http.StatusBadRequest)
		return
	}
	defer rows.Close()

	var clubs []Club
	for rows.Next() {
		var c Club
		rows.Scan(&c.ID, &c.Name, &c.Description)
		clubs = append(clubs, c)
	}

	json.NewEncoder(w).Encode(clubs)
}

func (h *ClubHandler) JoinClub(w http.ResponseWriter, r *http.Request) {
    if r.Method != http.MethodPost {
        w.WriteHeader(http.StatusMethodNotAllowed)
        return
    }

    var data struct {
        UserID int `json:"user_id"`
        ClubID int `json:"club_id"`
    }

    json.NewDecoder(r.Body).Decode(&data)

    _, err := h.DB.Exec(
        "INSERT INTO club_members (user_id, club_id) VALUES (?, ?)",
        data.UserID, data.ClubID,
    )
    if err != nil {
        http.Error(w, "Already joined or DB error", http.StatusBadRequest)
        return
    }

    var name, email, clubName string

    h.DB.QueryRow("SELECT name, email FROM users WHERE id=?", data.UserID).Scan(&name, &email)
    h.DB.QueryRow("SELECT name FROM clubs WHERE id=?", data.ClubID).Scan(&clubName)

    go utils.AddToGoogleSheet(context.Background(), name, email, clubName)

    w.WriteHeader(http.StatusOK)
    json.NewEncoder(w).Encode(map[string]string{
        "message": "Joined club successfully!",
    })
}

func (h *ClubHandler) GetClubByIDWithID(w http.ResponseWriter, r *http.Request, id int) {
    var club Club
    err := h.DB.QueryRow("SELECT id, name, description FROM clubs WHERE id = ?", id).
        Scan(&club.ID, &club.Name, &club.Description)
    if err != nil {
        http.Error(w, "Club not found", http.StatusNotFound)
        return
    }
    json.NewEncoder(w).Encode(club)
}

func (h *ClubHandler) DeleteClubWithID(w http.ResponseWriter, r *http.Request, id int) {
    _, err := h.DB.Exec("DELETE FROM clubs WHERE id = ?", id)
    if err != nil {
        http.Error(w, "DB error", http.StatusInternalServerError)
        return
    }
    json.NewEncoder(w).Encode(map[string]string{"message": "Club deleted successfully"})
}
