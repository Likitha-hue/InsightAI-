#!/bin/bash

# InsightAI Dashboard Setup Script

echo "================================"
echo "InsightAI Dashboard Setup"
echo "================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Install backend dependencies
echo -e "${BLUE}Setting up Backend...${NC}"
cd backend
echo "Installing backend dependencies..."
npm install
echo -e "${GREEN}✓ Backend dependencies installed${NC}"
echo ""

# Go back to root
cd ..

# Install frontend dependencies
echo -e "${BLUE}Setting up Frontend...${NC}"
cd frontend
echo "Installing frontend dependencies..."
npm install
echo -e "${GREEN}✓ Frontend dependencies installed${NC}"
echo ""

# Go back to root
cd ..

echo -e "${GREEN}================================${NC}"
echo -e "${GREEN}Setup Complete! ✨${NC}"
echo -e "${GREEN}================================${NC}"
echo ""
echo "To start the application:"
echo ""
echo -e "${BLUE}Terminal 1 - Start Backend:${NC}"
echo "  cd backend"
echo "  npm start"
echo ""
echo -e "${BLUE}Terminal 2 - Start Frontend:${NC}"
echo "  cd frontend"
echo "  npm run dev"
echo ""
echo "Then open: http://localhost:3000"
echo ""
