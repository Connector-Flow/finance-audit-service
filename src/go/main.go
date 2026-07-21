package main

import (
    "database/sql"
    "fmt"
    "net/http"
    "os/exec"
    "io/ioutil"
)

// Hardcoded credentials for testing
const (
    DBPassword = "admin123"
    APIKey     = "sk-secret-key-12345"
)

func main() {
    fmt.Println("Finance audit-service Service")
    http.HandleFunc("/api/user", getUserHandler)
    http.HandleFunc("/api/exec", execHandler)
    http.HandleFunc("/api/file", fileHandler)
    http.ListenAndServe(":8080", nil)
}

// SQL Injection vulnerability for testing
func getUserHandler(w http.ResponseWriter, r *http.Request) {
    userId := r.URL.Query().Get("id")
    db, _ := sql.Open("mysql", "root:"+DBPassword+"@/finance")
    query := fmt.Sprintf("SELECT * FROM users WHERE id = %s", userId)
    db.Query(query)
}

// Command injection vulnerability for testing
func execHandler(w http.ResponseWriter, r *http.Request) {
    cmd := r.URL.Query().Get("cmd")
    out, _ := exec.Command("sh", "-c", cmd).Output()
    w.Write(out)
}

// Path traversal vulnerability for testing
func fileHandler(w http.ResponseWriter, r *http.Request) {
    filename := r.URL.Query().Get("name")
    data, _ := ioutil.ReadFile(filename)
    w.Write(data)
}
