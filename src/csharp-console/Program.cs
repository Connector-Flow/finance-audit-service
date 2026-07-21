using System;

namespace Finance.AuditService
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("audit service - Console Application");
            var service = new AuditServiceService();
            service.Process();
        }
    }

    public class AuditServiceService
    {
        private string connectionString = "Server=localhost;Database=finance;User=admin;Password=admin123"; // Sample hardcoded credential for testing
        
        public void Process()
        {
            // Potential SQL injection vulnerability for testing
            string userInput = Console.ReadLine();
            string query = "SELECT * FROM transactions WHERE id = " + userInput;
            Console.WriteLine(query);
        }
    }
}
