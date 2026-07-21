require 'sinatra'
require 'sqlite3'

# Hardcoded credentials for testing
DB_PASSWORD = 'admin123'
API_KEY = 'sk-secret-key-12345'

# SQL Injection vulnerability for testing
get '/api/user/:id' do
  db = SQLite3::Database.new('finance.db')
  query = "SELECT * FROM users WHERE id = #{params[:id]}"
  results = db.execute(query)
  results.to_json
end

# Command injection vulnerability for testing
get '/api/exec' do
  cmd = params[:command]
  result = #{cmd}
  result
end

# Path traversal vulnerability for testing
get '/api/file' do
  filename = params[:name]
  File.read(filename)
end

# XSS vulnerability for testing
get '/api/search' do
  search = params[:q]
  "<html><body>Results for: #{search}</body></html>"
end

puts "Finance audit-service Service running on port 4567"
