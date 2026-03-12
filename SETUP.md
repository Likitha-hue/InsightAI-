🎉 **INSIGHTAI DASHBOARD - SETUP COMPLETE!**

═══════════════════════════════════════════════════════════

📱 LOCAL ACCESS
═══════════════════════════════════════════════════════════

Frontend URL:  http://localhost:3001
Backend API:   http://localhost:5000/api
Health Check:  http://localhost:5000/api/health

✅ Both servers are running and ready!

═══════════════════════════════════════════════════════════

📂 SERVERS STATUS
═══════════════════════════════════════════════════════════

✅ Backend Server
   - Port: 5000
   - Status: Running
   - Framework: Express.js
   - Database: SQLite3
   - Features: Gemini API, CSV Upload, Query Execution

✅ Frontend Server  
   - Port: 3001
   - Status: Running
   - Framework: React 18 + Vite
   - Build Tool: Vite 4.5.14
   - Features: HD UI, Real-time Dashboard, File Upload

═══════════════════════════════════════════════════════════

🚀 QUICK START
═══════════════════════════════════════════════════════════

1. Open your browser and go to:  
   👉 http://localhost:3001

2. Try a sample query:
   - "Show revenue by region"
   - "What's the profit by product?"
   - "Display monthly sales"

3. Upload your own data:
   - Click "📁 Upload CSV Data" button
   - Select a CSV file (max 50MB)
   - Start querying!

═══════════════════════════════════════════════════════════

🌐 PRODUCTION DEPLOYMENT
═══════════════════════════════════════════════════════════

For hosting your app online, follow the detailed guide in:

📄 DEPLOYMENT.md

Quick options:
- Frontend: Deploy to Vercel (vercel.com) ✅ FREE
- Backend: Deploy to Railway (railway.app) ✅ FREE
- Alternative: Render, Heroku, or any Node.js host

═══════════════════════════════════════════════════════════

🔑 OPTIONAL: GOOGLE GEMINI API
═══════════════════════════════════════════════════════════

For enhanced AI-powered queries:

1. Get your API key:
   https://makersuite.google.com/app/apikey

2. Add to backend/.env:
   GEMINI_API_KEY=your-api-key-here

3. Restart backend server

Note: App works perfectly WITHOUT API key (uses fallback NLP)

═══════════════════════════════════════════════════════════

📊 FEATURES AVAILABLE
═══════════════════════════════════════════════════════════

✅ Natural Language Queries     (Powered by Gemini AI)
✅ Smart Chart Selection         (Auto-detects best viz)
✅ Real-time Dashboard           (Interactive charts)
✅ Advanced Filtering            (Region, Product, Month)
✅ CSV File Upload              (Your own data, 50MB max)
✅ HD-Quality UI                (Modern glass-morphism)
✅ SQL Safety Checks            (Prevents bad queries)
✅ Error Handling               (Clear guidance)
✅ Mobile Responsive            (Works on all devices)

═══════════════════════════════════════════════════════════

🐛 TROUBLESHOOTING
═══════════════════════════════════════════════════════════

❌ "Cannot connect to backend"
   → Check if backend is running on http://localhost:5000
   → Verify API proxy in frontend/vite.config.js

❌ "Port 5000 already in use"
   → Open Task Manager → End node process
   → Or run: PORT=5001 node server.js

❌ "Port 3001 already in use"
   → Change port in frontend/vite.config.js
   → Or just use the next available port (usually :3001)

❌ "API calls failing"
   → Check browser console (F12)
   → Verify CORS is enabled in backend
   → Check network tab for exact error

═══════════════════════════════════════════════════════════

📁 PROJECT FILES
═══════════════════════════════════════════════════════════

Key Files to Know:

Backend:
- backend/server.js              → Main Express server
- backend/routes/queryRoutes.js  → Query execution
- backend/utils/geminiConverter.js → AI integration
- backend/.env                   → Configuration

Frontend:
- frontend/src/App.jsx           → Main React component
- frontend/src/App.css           → Modern styling
- frontend/vite.config.js        → API proxy config

Documentation:
- README.md                      → Full project info
- DEPLOYMENT.md                  → Hosting guide
- SETUP.md                       → This file!

═══════════════════════════════════════════════════════════

🎯 SAMPLE QUERIES TO TRY
═══════════════════════════════════════════════════════════

Natural Language Examples:

1. "Show total revenue by region"
2. "What's the profit trend by month?"
3. "Display top products by sales"
4. "Revenue comparison between regions"
5. "Monthly profit analysis for Q1"
6. "Average sales per month"
7. "Total revenue from East region"
8. "Products sorted by profit"

═══════════════════════════════════════════════════════════

📞 SUPPORT & RESOURCES
═══════════════════════════════════════════════════════════

Documentation:
- README.md: Full feature overview
- DEPLOYMENT.md: Hosting & production setup

Official Links:
- React: https://react.dev
- Express: https://expressjs.com
- Vite: https://vitejs.dev
- Google Gemini: https://makersuite.google.com
- Recharts: https://recharts.org

═══════════════════════════════════════════════════════════

✨ YOU'RE ALL SET!
═══════════════════════════════════════════════════════════

🎉 InsightAI Dashboard is ready to use!

👉 Open browser: http://localhost:3001
👉 Start asking questions about your data!
👉 Upload your own CSV files to analyze them

Questions? Check DEPLOYMENT.md or README.md

Happy analyzing! 🚀📊
