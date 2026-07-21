#include <iostream>
#include <fstream>
#include <cstring>
#include <cstdlib>

// Hardcoded credentials for testing
const char* DB_PASSWORD = "admin123";
const char* API_KEY = "sk-secret-key-12345";

class FinanceService {
public:
    // Buffer overflow vulnerability pattern for testing
    void processInput(const char* input) {
        char buffer[64];
        strcpy(buffer, input);  // Unsafe string copy
        std::cout << "Processing: " << buffer << std::endl;
    }
    
    // Format string vulnerability pattern for testing
    void logMessage(const char* message) {
        printf(message);  // Unsafe printf
    }
    
    // Command injection vulnerability pattern for testing
    void executeCommand(const char* cmd) {
        system(cmd);  // Unsafe system call
    }
    
    // Path traversal vulnerability pattern for testing
    std::string readFile(const char* filename) {
        std::ifstream file(filename);
        std::string content;
        std::getline(file, content);
        return content;
    }
};

int main() {
    std::cout << "Finance audit-service Service" << std::endl;
    
    FinanceService service;
    service.processInput("test data");
    
    return 0;
}
