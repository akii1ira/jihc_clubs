// package main

// import (
// 	"log"
// 	"net/http"
// 	"jihc_clubs/internal/handlers"
// 	"jihc_clubs/internal/middleware"
// 	"jihc_clubs/pkg/db"
// )

// func main() {
// 	database, err := db.Connect()
// 	mux := http.NewServeMux()
// 	handler := middleware.CORS(mux)
// 	if err != nil {
// 		log.Fatal("DB error:", err)
// 	}

// 	authHandler := handlers.NewAuthHandler(database)
// 	clubHandler := handlers.NewClubHandler(database)

// 	http.HandleFunc("/register", authHandler.Register)
// 	http.HandleFunc("/login", authHandler.Login)
// 	// 👇 Доступен всем авторизованным пользователям
// 	http.HandleFunc("/clubs", middleware.RequireAuth(clubHandler.GetClubs))

// 	// 👇 Только ADMIN может создавать клуб
// 	http.HandleFunc("/clubs/create", middleware.RequireAdmin(clubHandler.CreateClub))

// 	// 👇 Только авторизованные пользователи могут вступать
// 	http.HandleFunc("/clubs/join", middleware.RequireAuth(clubHandler.JoinClub))
// 	log.Println("Server running on :8080")
// 	http.ListenAndServe(":8080", handler)
// }


package main

import (
	"log"
	"net/http"
	"jihc_clubs/internal/handlers"
	"jihc_clubs/internal/middleware"
	"jihc_clubs/pkg/db"
)

func main() {
	database, err := db.Connect()
	if err != nil {
		log.Fatal("DB error:", err)
	}

	authHandler := handlers.NewAuthHandler(database)
	clubHandler := handlers.NewClubHandler(database)

	// Создаем СВОЙ mux
	mux := http.NewServeMux()

	// --- AUTH ---
	mux.HandleFunc("/register", authHandler.Register)
	mux.HandleFunc("/login", authHandler.Login)

	// --- CLUBS ---

	mux.HandleFunc("/clubs", middleware.RequireAuth(clubHandler.GetClubs))       // /clubs
	mux.HandleFunc("/clubs/", middleware.RequireAuth(clubHandler.GetClubByID)) // /clubs/4

	mux.HandleFunc("/clubs/create", middleware.RequireAdmin(clubHandler.CreateClub))
	mux.HandleFunc("/clubs/join", middleware.RequireAuth(clubHandler.JoinClub))

	// Статика
	mux.Handle("/", http.FileServer(http.Dir("./frontend")))

	// Оборачиваем CORS
	handler := middleware.CORS(mux)

	log.Println("Server running on :8080")
	log.Fatal(http.ListenAndServe(":8080", handler))
}
