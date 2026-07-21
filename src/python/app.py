import os
import subprocess
import sqlite3
from flask import Flask, request

app = Flask(__name__)

# Hardcoded credentials for testing
DATABASE_PASSWORD = "secret123"
API_KEY = "sk-1234567890abcdef"

def process_data(user_input):
    # SQL Injection vulnerability for testing
    conn = sqlite3.connect('finance.db')
    cursor = conn.cursor()
    query = f"SELECT * FROM transactions WHERE id = {user_input}"
    cursor.execute(query)
    return cursor.fetchall()

@app.route('/execute')
def execute_command():
    # Command injection vulnerability for testing
    cmd = request.args.get('cmd', 'ls')
    result = subprocess.run(cmd, shell=True, capture_output=True)
    return result.stdout.decode()

@app.route('/read')
def read_file():
    # Path traversal vulnerability for testing
    filename = request.args.get('file', 'data.txt')
    with open(filename, 'r') as f:
        return f.read()

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0')
