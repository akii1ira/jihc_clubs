package handlers

import (
	"encoding/json"
	"net/http"
	"golang.org/x/crypto/bcrypt"
	"database/sql"

	"github.com/golang-jwt/jwt/v5"
	"time"
)

var jwtSecret = []byte("MY_SECRET_KEY") 

type AuthHandler struct {
	DB *sql.DB
}

func NewAuthHandler(db *sql.DB) *AuthHandler {
	return &AuthHandler{DB: db}
}

type RegisterRequest struct {
	Name     string `json:"name"`
	Email    string `json:"email"`
	Password string `json:"password"`
}


type LoginRequest struct {
	Email    string `json:"email"`
	Password string `json:"password"`
}

// func (h *AuthHandler) Register(w http.ResponseWriter, r *http.Request) {
// 	if r.Method != http.MethodPost {
// 		w.WriteHeader(http.StatusMethodNotAllowed)
// 		json.NewEncoder(w).Encode(map[string]string{"error": "Method not allowed"})
// 		return
// 	}

// 	var req RegisterRequest
// 	json.NewDecoder(r.Body).Decode(&req)

// 	// Хэшируем пароль
// 	hashed, _ := bcrypt.GenerateFromPassword([]byte(req.Password), bcrypt.DefaultCost)

// 	_, err := h.DB.Exec(
// 		"INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'student')",
// 		req.Name, req.Email, string(hashed),
// 	)
// 	if err != nil {
// 		http.Error(w, "User already exists", http.StatusBadRequest)
// 		return
// 	}

// 	w.Write([]byte("User registered"))
// }









// func (h *AuthHandler) Login(w http.ResponseWriter, r *http.Request) {
// 	if r.Method != http.MethodPost {
// 		w.WriteHeader(http.StatusMethodNotAllowed)
// 		return
// 	}

// 	var req LoginRequest
// 	json.NewDecoder(r.Body).Decode(&req)

// 	var (
// 		id       int
// 		name     string
// 		password string
// 		role     string
// 	)

// 	err := h.DB.QueryRow(
// 		"SELECT id, name, password, role FROM users WHERE email = ?",
// 		req.Email,
// 	).Scan(&id, &name, &password, &role)

// 	if err != nil {
// 		http.Error(w, "Invalid email or password", http.StatusUnauthorized)
// 		return
// 	}

// 	if bcrypt.CompareHashAndPassword([]byte(password), []byte(req.Password)) != nil {
// 		http.Error(w, "Wrong password", http.StatusUnauthorized)
// 		return
// 	}

// 	// Создаём токен
// 	claims := jwt.MapClaims{
// 		"id":   id,
// 		"role": role,
// 		"exp":  time.Now().Add(24 * time.Hour).Unix(),
// 	}

// 	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
// 	tokenString, _ := token.SignedString(jwtSecret)

// 	// json.NewEncoder(w).Encode(map[string]string{
// 	// 	"token": tokenString,
// 	// })
// 	json.NewEncoder(w).Encode(map[string]interface{}{
// 		"token": tokenString,
// 		"id":    id,
// 		"role":  role,
// 		"name":  name,
// 	})

// }
// --- REGISTER ---
func (h *AuthHandler) Register(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		w.WriteHeader(http.StatusMethodNotAllowed)
		json.NewEncoder(w).Encode(map[string]string{"error": "Method not allowed"})
		return
	}

	var req RegisterRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		w.WriteHeader(http.StatusBadRequest)
		json.NewEncoder(w).Encode(map[string]string{"error": "Invalid request body"})
		return
	}

	// Проверяем, есть ли такой email
	var exists int
	err := h.DB.QueryRow("SELECT COUNT(*) FROM users WHERE email = ?", req.Email).Scan(&exists)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		json.NewEncoder(w).Encode(map[string]string{"error": "Database error"})
		return
	}
	if exists > 0 {
		w.WriteHeader(http.StatusBadRequest)
		json.NewEncoder(w).Encode(map[string]string{"error": "User already exists"})
		return
	}

	// Хэшируем пароль
	hashed, _ := bcrypt.GenerateFromPassword([]byte(req.Password), bcrypt.DefaultCost)

	_, err = h.DB.Exec(
		"INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'student')",
		req.Name, req.Email, string(hashed),
	)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		json.NewEncoder(w).Encode(map[string]string{"error": "Could not register user"})
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]string{"message": "User registered"})
}

// --- LOGIN ---
func (h *AuthHandler) Login(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		w.WriteHeader(http.StatusMethodNotAllowed)
		json.NewEncoder(w).Encode(map[string]string{"error": "Method not allowed"})
		return
	}

	var req LoginRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		w.WriteHeader(http.StatusBadRequest)
		json.NewEncoder(w).Encode(map[string]string{"error": "Invalid request body"})
		return
	}

	var (
		id       int
		name     string
		password string
		role     string
	)

	err := h.DB.QueryRow(
		"SELECT id, name, password, role FROM users WHERE email = ?",
		req.Email,
	).Scan(&id, &name, &password, &role)
	if err != nil {
		w.WriteHeader(http.StatusUnauthorized)
		json.NewEncoder(w).Encode(map[string]string{"error": "Invalid email or password"})
		return
	}

	if bcrypt.CompareHashAndPassword([]byte(password), []byte(req.Password)) != nil {
		w.WriteHeader(http.StatusUnauthorized)
		json.NewEncoder(w).Encode(map[string]string{"error": "Invalid email or password"})
		return
	}

	claims := jwt.MapClaims{
		"id":   id,
		"role": role,
		"exp":  time.Now().Add(24 * time.Hour).Unix(),
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	tokenString, err := token.SignedString(jwtSecret)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		json.NewEncoder(w).Encode(map[string]string{"error": "Could not create token"})
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]interface{}{
		"token": tokenString,
		"id":    id,
		"role":  role,
		"name":  name,
	})
}