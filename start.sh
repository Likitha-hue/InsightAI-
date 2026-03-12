#!/bin/bash

# Quick Start Script - Runs both backend and frontend

echo "================================"
echo "InsightAI Dashboard - Quick Start"
echo "================================"
echo ""

echo "Starting Backend Server..."
cd backend
npm start &
BACKEND_PID=$!

cd ..

echo ""
echo "Waiting 3 seconds before starting Frontend..."
sleep 3

echo "Starting Frontend Server..."
cd frontend
npm run dev &
FRONTEND_PID=$!

cd ..

echo ""
echo "Both servers are starting!"
echo ""
echo "Frontend: http://localhost:3000"
echo "Backend:  http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
