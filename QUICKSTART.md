# Quick Start Guide ⚡

Get InsightAI Dashboard running in 5 minutes!

## Prerequisites
- Node.js v16+ installed
- npm installed

## Step 1: Setup Dependencies

### On Windows:
```
setup.bat
```

### On macOS/Linux:
```bash
chmod +x setup.sh
./setup.sh
```

## Step 2: Start the Application

### Option A: Automated (Recommended)

**Windows:**
```
start.bat
```

This opens two command windows automatically.

**macOS/Linux:**
```bash
chmod +x start.sh
./start.sh
```

### Option B: Manual

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## Step 3: Open in Browser

Navigate to: **http://localhost:3000**

## Step 4: Start Querying!

Try these sample queries:

1. "Show sales by region"
2. "Total revenue by month"
3. "Profit by product"
4. "Show North region sales"

## Common Issues

**Q: Port 3000 already in use?**
- Vite will automatically use next available port (3001, 3002, etc.)

**Q: Port 5000 already in use?**
- Edit `backend/.env` and change PORT=5001

**Q: Dependencies not installing?**
- Make sure Node.js is installed: `node --version`
- Try `npm install --force`

**Q: Nothing showing in the dashboard?**
- Open browser console (F12) and check for errors
- Make sure both servers are running
- Wait for page to fully load

## File Structure

```
/prj
  /backend      - Node.js/Express server (port 5000)
  /frontend     - React app (port 3000)
  README.md     - Full documentation
  GUIDE.md      - Detailed guide
  setup.bat/sh  - Install dependencies
  start.bat/sh  - Run both servers
```

## What's Working

✅ Chat interface with natural language queries  
✅ AI conversion of queries to SQL  
✅ Real-time data visualization  
✅ Smart chart type selection  
✅ Regional and product filters  
✅ Sample sales database (Q1 2024)  
✅ Responsive modern UI  
✅ Loading animations  
✅ Query history  
✅ Interactive tooltips  

## Next Steps

1. Explore different queries
2. Use filters to refine results
3. Check GUIDE.md for advanced customization
4. See README.md for full feature list

## Key URLs

- **Frontend:** http://localhost:3000
- **Backend Health:** http://localhost:5000/api/health
- **Filters API:** http://localhost:5000/api/filters/regions

Enjoy! 🎉
