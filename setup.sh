#!/bin/bash

# SOMKNG Quick Setup Script
# Run this script to set up both frontend and backend

echo "🎵 SOMKNG - Music Streaming App Setup"
echo "====================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node.js version
echo -e "${BLUE}Checking Node.js version...${NC}"
node --version

if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}Node.js is not installed. Please install Node.js 16+ from https://nodejs.org${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Node.js is installed${NC}\n"

# Backend Setup
echo -e "${BLUE}Setting up Backend...${NC}"
cd backend
echo "Installing backend dependencies..."
npm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
    echo -e "${YELLOW}⚠ Please edit backend/.env with your configuration${NC}"
fi

cd ..
echo -e "${GREEN}✓ Backend setup complete${NC}\n"

# Frontend Setup
echo -e "${BLUE}Setting up Frontend...${NC}"
cd frontend
echo "Installing frontend dependencies..."
npm install

# Create .env.local file if it doesn't exist
if [ ! -f .env.local ]; then
    echo "Creating .env.local file from .env.example..."
    cp .env.example .env.local
    echo -e "${YELLOW}⚠ Please edit frontend/.env.local with your configuration${NC}"
fi

cd ..
echo -e "${GREEN}✓ Frontend setup complete${NC}\n"

# Final instructions
echo -e "${BLUE}Setup Instructions:${NC}"
echo ""
echo -e "${YELLOW}1. Configure Backend (.env):${NC}"
echo "   - Edit backend/.env with your database URL and JWT secret"
echo ""
echo -e "${YELLOW}2. Configure Frontend (.env.local):${NC}"
echo "   - Edit frontend/.env.local with your API URL"
echo ""
echo -e "${YELLOW}3. Start MongoDB:${NC}"
echo "   - Mac: brew services start mongodb-community"
echo "   - Windows: mongod (in separate terminal)"
echo "   - Or use MongoDB Atlas (cloud)"
echo ""
echo -e "${YELLOW}4. Seed Database:${NC}"
echo "   - cd backend && npm run seed"
echo ""
echo -e "${YELLOW}5. Start Backend:${NC}"
echo "   - cd backend && npm run dev"
echo ""
echo -e "${YELLOW}6. Start Frontend (in new terminal):${NC}"
echo "   - cd frontend && npm run dev"
echo ""
echo -e "${GREEN}Then open http://localhost:3000 in your browser!${NC}"
echo ""
echo -e "${GREEN}✅ Setup complete!${NC}"
