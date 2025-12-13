package main

import (
    "net/http"
)

func main() {
    http.Handle("/", http.FileServer(http.Dir("./frontend")))
    println("Frontend running at: http://localhost:3000")
    http.ListenAndServe(":3000", nil)
}
