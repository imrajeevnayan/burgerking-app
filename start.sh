#!/bin/bash

# Burger King Web Application Startup Script

echo "🍔 Burger King Web Application Setup"
echo "=================================="

# Check if Java is installed
if ! command -v java &> /dev/null; then
    echo "❌ Java is not installed. Please install Java 17 or higher."
    exit 1
fi

# Check if Maven is installed
if ! command -v mvn &> /dev/null; then
    echo "❌ Maven is not installed. Please install Maven 3.6 or higher."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16 or higher."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm."
    exit 1
fi

echo "✅ Prerequisites satisfied"
echo ""

# Ask user for database choice
echo "Choose your database:"
echo "1. H2 (In-Memory) - Development only (default)"
echo "2. MySQL - Production recommended"
read -p "Enter your choice (1 or 2): " db_choice

if [ "$db_choice" = "2" ]; then
    echo ""
    echo "📋 MySQL Setup Required:"
    echo "1. Install MySQL 8.0 or higher"
    echo "2. Create database: CREATE DATABASE burgerking_db;"
    echo "3. Run: mysql -u root -p burgerking_db < database/schema.sql"
    echo ""
    read -p "Press Enter when MySQL is ready..."
fi

echo ""
echo "🚀 Starting application..."

# Start backend in background
echo "🔧 Starting Spring Boot backend..."
cd backend
mvn clean spring-boot:run &
BACKEND_PID=$!

# Wait for backend to start
echo "⏳ Waiting for backend to start..."
sleep 30

# Check if backend is running
if curl -s http://localhost:8080/api/categories > /dev/null; then
    echo "✅ Backend started successfully!"
else
    echo "❌ Backend failed to start"
    kill $BACKEND_PID
    exit 1
fi

# Start frontend
echo "🔧 Starting React frontend..."
cd ../frontend
npm install
npm start &
FRONTEND_PID=$!

echo ""
echo "🎉 Application started!"
echo "Frontend: http://localhost:3000"
echo "Backend API: http://localhost:8080/api"
echo "Admin credentials: admin / admin123"
echo "Customer credentials: customer1 / customer123"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for user interrupt
wait