# finance-audit-service

Finance audit service - Sample application for code scanning testing.

## Overview

This repository contains sample applications in multiple programming languages for testing GitHub Advanced Security features including CodeQL analysis.

## Languages

- C# (Console and Web applications)
- Python (Flask application)
- Node.js (Express application)
- Java (Maven project)
- Go
- TypeScript
- Ruby (Sinatra application)
- Rust
- C++

## Structure

`
src/
+-- csharp-console/   # C# Console Application
+-- csharp-web/       # C# ASP.NET Core Web Application
+-- python/           # Python Flask Application
+-- nodejs/           # Node.js Express Application
+-- java/             # Java Maven Project
+-- go/               # Go Application
+-- typescript/       # TypeScript Application
+-- ruby/             # Ruby Sinatra Application
+-- rust/             # Rust Application
+-- cpp/              # C++ Application
`

## CI/CD

This repository includes GitHub Actions workflows for:
- Building the applications
- CodeQL security scanning
- Code linting

## Note

These applications contain intentional security vulnerabilities for testing purposes. Do not use in production.
