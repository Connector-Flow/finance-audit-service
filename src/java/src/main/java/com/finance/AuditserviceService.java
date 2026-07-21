package com.finance;

import java.sql.*;
import java.io.*;

public class AuditserviceService {
    // Hardcoded credentials for testing
    private static final String DB_PASSWORD = "admin123";
    private static final String API_KEY = "sk-secret-key-12345";
    
    public static void main(String[] args) throws Exception {
        System.out.println("Finance auditservice Service");
        AuditserviceService service = new AuditserviceService();
        service.processRequest("1");
    }
    
    // SQL Injection vulnerability for testing
    public void processRequest(String userId) throws SQLException {
        Connection conn = DriverManager.getConnection(
            "jdbc:mysql://localhost/finance", "root", DB_PASSWORD);
        Statement stmt = conn.createStatement();
        String query = "SELECT * FROM users WHERE id = " + userId;
        ResultSet rs = stmt.executeQuery(query);
    }
    
    // Command injection vulnerability for testing
    public String executeCommand(String command) throws IOException {
        Runtime runtime = Runtime.getRuntime();
        Process process = runtime.exec(command);
        BufferedReader reader = new BufferedReader(
            new InputStreamReader(process.getInputStream()));
        return reader.readLine();
    }
    
    // Path traversal vulnerability for testing
    public String readFile(String filename) throws IOException {
        FileReader reader = new FileReader(filename);
        BufferedReader br = new BufferedReader(reader);
        return br.readLine();
    }
}
