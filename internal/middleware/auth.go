package middleware

import (
	"net/http"
	"strings"
	"github.com/golang-jwt/jwt/v5"
)

var Secret = []byte("MY_SECRET_KEY")

// func RequireAuth(next http.HandlerFunc) http.HandlerFunc {
// 	return func(w http.ResponseWriter, r *http.Request) {
// 		header := r.Header.Get("Authorization")

// 		if header == "" || !strings.HasPrefix(header, "Bearer ") {
// 			http.Error(w, "No token", http.StatusUnauthorized)
// 			return
// 		}

// 		tokenString := strings.TrimPrefix(header, "Bearer ")

// 		_, err := jwt.Parse(tokenString, func(t *jwt.Token) (interface{}, error) {
// 			return Secret, nil
// 		})

// 		if err != nil {
// 			http.Error(w, "Invalid token", http.StatusUnauthorized)
// 			return
// 		}

// 		next(w, r)
// 	}
// }


func RequireAuth(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {

		// 👇 добавляем это
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		header := r.Header.Get("Authorization")

		if header == "" || !strings.HasPrefix(header, "Bearer ") {
			http.Error(w, "No token", http.StatusUnauthorized)
			return
		}

		tokenString := strings.TrimPrefix(header, "Bearer ")

		_, err := jwt.Parse(tokenString, func(t *jwt.Token) (interface{}, error) {
			return Secret, nil
		})

		if err != nil {
			http.Error(w, "Invalid token", http.StatusUnauthorized)
			return
		}

		next(w, r)
	}
}


// 🔹 Проверка роли Admin
func RequireAdmin(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		header := r.Header.Get("Authorization")
		tokenString := strings.TrimPrefix(header, "Bearer ")

		token, err := jwt.Parse(tokenString, func(t *jwt.Token) (interface{}, error) {
			return Secret, nil
		})

		if err != nil {
			http.Error(w, "Unauthorized", http.StatusUnauthorized)
			return
		}

		claims := token.Claims.(jwt.MapClaims)

		if claims["role"] != "admin" {
			http.Error(w, "Admin only", http.StatusForbidden)
			return
		}

		next(w, r)
	}
}