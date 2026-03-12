# InsightAI Dashboard - Complete Deployment Guide

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 18+ installed
- npm installed
- Google Gemini API key (optional - has fallback)

### Local Setup

```bash
# Backend Setup
cd backend
npm install
# Add GEMINI_API_KEY to .env (optional)
node server.js
# Runs on http://localhost:5000

# Frontend Setup (in another terminal)
cd frontend
npm install
npm run dev
# Runs on http://localhost:3001
```

**Local URL:** http://localhost:3001

---

## ☁️ Production Deployment

### Option 1: Deploy to Vercel + Railway (Recommended)

#### A. Deploy Frontend to Vercel

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/insightai-dashboard.git
git push -u origin main
```

2. **Create Vercel Account:** Go to [vercel.com](https://vercel.com)

3. **Import Project:**
   - Click "New Project"
   - Select your GitHub repo
   - Framework preset: **Vite**
   - Root directory: `frontend`
   - Build command: `npm run build`
   - Output: `dist`

4. **Add Environment Variables in Vercel:**
   - `VITE_API_URL`: `https://your-backend-url.railway.app/api`

5. **Deploy!** → Your frontend URL will be `https://your-project.vercel.app`

#### B. Deploy Backend to Railway

1. **Create Railway Account:** Go to [railway.app](https://railway.app)

2. **New Project:**
   - Click "Deploy from GitHub"
   - Select your repository
   - Select backend folder

3. **Add Environment Variables:**
   - `PORT`: `5000`
   - `NODE_ENV`: `production`
   - `GEMINI_API_KEY`: `your-actual-api-key` (get from [Google AI Studio](https://makersuite.google.com/app/apikey))

4. **Deploy!** → Your backend URL will be `https://your-project.railway.app`

5. **Update Frontend URLs:**
   - In Vercel project settings, update `VITE_API_URL` to your Railway backend URL

---

### Option 2: Deploy to Render (Alternative)

**Backend on Render:**
1. Go to [render.com](https://render.com)
2. Create new **Web Service**
3. Connect GitHub repo
4. Build command: `npm install`
5. Start command: `cd backend && node server.js`
6. Add environment variables (same as above)
7. Deploy!

**Frontend on Render:**
1. Create new **Static Site**
2. Connect GitHub repo
3. Build command: `cd frontend && npm run build`
4. Publish directory: `frontend/dist`

---

## 🔑 Getting Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the key
4. Add to `.env` file:
   ```
   GEMINI_API_KEY=your-key-here
   ```

---

## 🌐 Example Production URLs

Once deployed:
- **Frontend:** `https://insightai-dashboard.vercel.app`
- **Backend API:** `https://insightai-backend.railway.app/api`
- **Health Check:** `https://insightai-backend.railway.app/api/health`

---

## 📱 Features

✅ Natural Language Queries (NLP-to-SQL)
✅ Google Gemini API Integration
✅ CSV File Upload Capability
✅ HD-Quality Glass-morphism UI
✅ Real-time Data Dashboard
✅ SQL Safety Checks
✅ Smart Error Handling

---

## 🐛 Troubleshooting

### "Port already in use"
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID [PID] /F

# Mac/Linux
lsof -i :5000
kill -9 [PID]
```

### API Connection Issues
- Verify backend is running: `curl http://localhost:5000/api/health`
- Check proxy in `vite.config.js`
- Ensure CORS is enabled

### Gemini API Errors
- Verify API key is set in `.env`
- Check key validity at [AI Studio](https://makersuite.google.com/app/apikey)
- App has fallback NLP if API unavailable

---

## 📚 Project Structure

```
prj/
├── backend/
│   ├── server.js              # Express server
│   ├── routes/
│   │   ├── queryRoutes.js    # Query execution with Gemini
│   │   ├── filterRoutes.js   # Filter data
│   │   └── uploadRoutes.js   # CSV uploads
│   ├── utils/
│   │   ├── geminiConverter.js # Gemini API wrapper
│   │   └── nlpConverter.js    # Fallback NLP
│   ├── db/database.js         # SQLite setup
│   └── .env                   # Environment config
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx            # Main component
│   │   ├── App.css            # HD-quality styling
│   │   └── components/
│   │       ├── ChatInterface/ # Chat UI
│   │       ├── Dashboard/     # Chart visualization
│   │       ├── Filters/       # Data filtering
│   │       └── FileUpload/    # CSV upload
│   ├── vite.config.js         # API proxy config
│   └── index.html
```

---

**Happy querying! 🎉**
