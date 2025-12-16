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
	"strconv"

	"os"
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
	// mux.HandleFunc("/clubs/", middleware.RequireAuth(clubHandler.GetClubByID)) // /clubs/4

	mux.HandleFunc("/clubs/create", middleware.RequireAdmin(clubHandler.CreateClub))
	mux.HandleFunc("/clubs/join", middleware.RequireAuth(clubHandler.JoinClub))
	mux.HandleFunc("/clubs/", func(w http.ResponseWriter, r *http.Request) {
		// получаем ID
		path := r.URL.Path[len("/clubs/"):]
		if path == "" {
			http.Error(w, "Club ID required", http.StatusBadRequest)
			return
		}
		id, err := strconv.Atoi(path)
		if err != nil {
			http.Error(w, "Invalid club ID", http.StatusBadRequest)
			return
		}

		switch r.Method {
		case http.MethodGet:
			middleware.RequireAuth(func(w http.ResponseWriter, r *http.Request) {
				clubHandler.GetClubByIDWithID(w, r, id) 
			})(w, r)
		case http.MethodDelete:
			middleware.RequireAdmin(func(w http.ResponseWriter, r *http.Request) {
				clubHandler.DeleteClubWithID(w, r, id) 
			})(w, r)
		default:
			w.WriteHeader(http.StatusMethodNotAllowed)
		}
	})



	// Статика

	// JS и CSS
	mux.Handle("/js/", http.StripPrefix("/js/", http.FileServer(http.Dir("../frontend/js"))))
	mux.Handle("/css/", http.StripPrefix("/css/", http.FileServer(http.Dir("../frontend/css"))))

	// HTML
	mux.Handle("/index.html", http.FileServer(http.Dir("../frontend")))
	mux.Handle("/login.html", http.FileServer(http.Dir("../frontend")))
	mux.Handle("/register.html", http.FileServer(http.Dir("../frontend")))
	mux.Handle("/dashboard.html", http.FileServer(http.Dir("../frontend")))
	mux.Handle("/admin.html", http.FileServer(http.Dir("../frontend")))
	mux.Handle("/ai.html", http.FileServer(http.Dir("../frontend")))
	mux.Handle("/club.html", http.FileServer(http.Dir("../frontend")))

	// Корень отдаёт index.html
	mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		http.ServeFile(w, r, "../frontend/index.html")
	})


	// Оборачиваем CORS
	handler := middleware.CORS(mux)
	port := os.Getenv("PORT")
    if port == "" {
        port = "8080" // fallback для локального запуска
    }

    log.Println("Server running on port:", port)
    log.Fatal(http.ListenAndServe(":"+port, handler))
}
