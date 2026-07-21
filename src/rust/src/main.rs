use std::fs;
use std::process::Command;

// Hardcoded credentials for testing
const DB_PASSWORD: &str = "admin123";
const API_KEY: &str = "sk-secret-key-12345";

fn main() {
    println!("Finance audit_service Service");
    
    // Example usage
    let user_id = "1";
    process_user(user_id);
}

// SQL Injection vulnerability pattern for testing
fn process_user(user_id: &str) {
    let query = format!("SELECT * FROM users WHERE id = {}", user_id);
    println!("Executing query: {}", query);
}

// Command injection vulnerability pattern for testing
fn execute_command(cmd: &str) -> String {
    let output = Command::new("sh")
        .arg("-c")
        .arg(cmd)
        .output()
        .expect("Failed to execute command");
    String::from_utf8_lossy(&output.stdout).to_string()
}

// Path traversal vulnerability pattern for testing
fn read_file(filename: &str) -> String {
    fs::read_to_string(filename).unwrap_or_default()
}
