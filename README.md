# 🎯 InsightAI Dashboard

A modern, conversational Business Intelligence dashboard powered by Google Gemini API, enabling non-technical users to generate insights using natural language.

## ✨ Key Features

### Core Capabilities
✅ **Natural Language Queries** - Ask questions in plain English
✅ **Google Gemini AI Integration** - Intelligent SQL generation
✅ **Smart Chart Auto-Selection** - Best visualization format chosen automatically
✅ **Real-time Interactive Dashboard** - Live data visualizations
✅ **Advanced Filtering** - Filter by region, product, date range
✅ **CSV Data Upload** - BONUS: Import your own datasets (50MB max)

### Technical Excellence
✅ **HD-Quality UI** - Modern glass-morphism design system
✅ **SQL Injection Prevention** - Comprehensive safety checks
✅ **Smart Error Handling** - Clear guidance when queries fail
✅ **Fallback NLP Engine** - Works even without Gemini API
✅ **CORS-Enabled** - Full cross-origin request support
✅ **Responsive Design** - Mobile, tablet, and desktop optimized

## 🚀 Quick Start (Local)

### Requirements
- Node.js 18+
- npm/yarn
- Git

### Setup Instructions

**Step 1: Clone and Install**
```bash
# Navigate to project
cd prj

# Install backend
cd backend && npm install && cd ..

# Install frontend
cd frontend && npm install && cd ..
```

**Step 2: Start Services (use separate terminals)**

Terminal 1 - Backend:
```bash
cd backend
node server.js
# Output: ✅ Server is running on http://localhost:5000
```

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
# Output: ➜ Local: http://localhost:3001
```

**Step 3: Access Application**
Open your browser: **http://localhost:3001**

## 📊 Try These Sample Queries

- "Show revenue by region"
- "What's the profit trend over months?"
- "Display top 5 products by sales"
- "Total sales for each month"
- "East region performance analysis"

## 🔑 Setup Gemini API (Optional)

The app works without it, but for better results:

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create API key
3. Add to `backend/.env`:
   ```
   GEMINI_API_KEY=your-key-here
   ```
4. Restart backend

## ☁️ Production Deployment

For hosting guides, see [DEPLOYMENT.md](./DEPLOYMENT.md)

**Popular Options:**
- **Frontend:** Vercel, Netlify
- **Backend:** Railway, Render, Heroku
- **Database:** SQLite (local) or PostgreSQL (cloud)

## 📁 Project Structure

```
prj/
├── backend/
│   ├── server.js              # Express server
│   ├── routes/
│   │   ├── queryRoutes.js    # Query execution + Gemini integration
│   │   ├── filterRoutes.js   # Filter endpoints
│   │   └── uploadRoutes.js   # CSV upload handler
│   ├── utils/
│   │   ├── geminiConverter.js # Gemini API wrapper
│   │   ├── nlpConverter.js    # Fallback NLP engine
│   │   └── chartSuggester.js  # Chart type AI
│   ├── db/
│   │   └── database.js        # SQLite3 setup
│   ├── package.json
│   └── .env                   # API keys config
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx            # Main React component
│   │   ├── App.css            # HD-quality styling
│   │   ├── main.jsx           # React entry point
│   │   └── components/
│   │       ├── ChatInterface/  # Chat UI
│   │       ├── Dashboard/      # Chart visualization
│   │       ├── Filters/        # Filter panel
│   │       └── FileUpload/     # CSV upload modal
│   ├── vite.config.js         # API proxy config
│   ├── package.json
│   └── index.html
│
├── README.md                  # This file
├── DEPLOYMENT.md              # Hosting guide
└── vercel.json               # Vercel config

```

## 🔌 API Reference

### Query Execution
```
POST /api/queries/execute
{
  "query": "Show revenue by region",
  "filters": { "region": ["East"] },
  "useGemini": true
}
```

### Get Filters
```
GET /api/filters/regions
GET /api/filters/products
GET /api/filters/months
```

### CSV Upload
```
POST /api/upload/csv
Content-Type: multipart/form-data
Form data: { file: <CSV>, tableName: "custom_table" }
```

### Health Check
```
GET /api/health
```

## 🎨 Design Features

- **Color Scheme:** Purple (#667eea) → Violet (#764ba2) → Pink (#f093fb)
- **Effects:** Glass-morphism 10px blur, smooth gradients
- **Animations:** Fade-in, slide, float, pulse effects
- **Layout:** Responsive sidebar + main content grid
- **Breakpoints:** 1400px (single col), 768px (mobile)

## 📝 Example Responses

```json
{
  "success": true,
  "sql": "SELECT region, SUM(revenue) FROM sales GROUP BY region",
  "data": [
    { "region": "East", "revenue": 45000 },
    { "region": "West", "revenue": 38000 }
  ],
  "chartType": "bar",
  "rowCount": 2,
  "message": "Found 2 results"
}
```

## 🛠️ Tech Stack

**Frontend:**
- React 18
- Vite 4.5
- Recharts (charts)
- Axios (HTTP)
- CSS3 (styling)

**Backend:**
- Express.js 4.18
- SQLite3 5.1
- Google Generative AI 0.3.1
- Multer 1.4.4 (file upload)
- CORS, dotenv

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### API Connection Failed
- Check backend: `curl http://localhost:5000/api/health`
- Verify `vite.config.js` proxy settings
- Check browser console for CORS errors

### Gemini API Issues
- Validate API key at [AI Studio](https://makersuite.google.com/app/apikey)
- Check API quota usage
- App has fallback NLP - will work without API

### CSV Upload Size Limit
- Max file size: 50MB
- Supported format: `.csv` text files only
- Headers required in first row

## 📚 Additional Resources

- [Express.js Docs](https://expressjs.com/)
- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Google Gemini API](https://makersuite.google.com)
- [Recharts](https://recharts.org)

## 🚀 Deployment Options

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete guides:
- **Vercel** (Frontend) - https://vercel.com
- **Railway** (Backend) - https://railway.app
- **Render** (Alternative) - https://render.com
- **Heroku** (Alternative) - https://heroku.com

## 📄 License

MIT License - Open source and free to use

## 🤝 Support

For issues, create a GitHub issue or contact the maintainer

---

**Built with ❤️ using React, Express.js, and Google Gemini AI**

1. **User Input**: User enters a natural language question in the chat interface
2. **NLP Processing**: The query is sent to the backend where it's converted to SQL
3. **Database Query**: The SQL is executed against the SQLite database
4. **Chart Selection**: The system automatically suggests the best chart type
5. **Visualization**: Results are displayed with interactive charts and tooltips

## Available Filters 🎯

- **Region**: North, South, East, West
- **Product**: Laptop, Monitor, Keyboard, Mouse, Headphones
- **Month**: January, February, March

## Technology Stack 🛠️

### Backend
- **Node.js & Express**: Server framework
- **SQLite3**: Database
- **CORS**: Cross-origin resource sharing

### Frontend
- **React 18**: UI library
- **Vite**: Build tool
- **Recharts**: Data visualization
- **Axios**: HTTP client

## Features in Detail 📋

### Chat Interface
- Clean, modern chat-style input
- Suggested queries for easy start
- Typing indicators for feedback
- SQL query visibility for transparency

### Dashboard
- **Bar Charts**: For category comparisons
- **Line Charts**: For trend analysis
- **Pie Charts**: For distribution data
- **Area Charts**: For cumulative trends
- **Tables**: For detailed data view
- **Tooltips**: Interactive data tooltips

### Filters
- Collapsible filter panel
- Multi-select options
- Active filter indicators
- Clear all functionality

### Responsive Design
- Works on desktop, tablet, and mobile
- Adaptive layout based on screen size
- Touch-friendly interface

## NLP to SQL Conversion 🤖

The system understands queries like:
- "Show ... by region/product/month"
- "Total/Sum revenue/profit"
- "Average/Count"
- "Where [filters applied]"

Examples:
```
"Show monthly sales revenue by region"
→ SELECT month, region, SUM(revenue) FROM sales GROUP BY month, region

"Total profit by product"
→ SELECT product, SUM(profit) FROM sales GROUP BY product
```

## Sample Data 📈

The database includes Q1 2024 sales data with:
- **4 Regions**: North, South, East, West
- **5 Products**: Laptop, Monitor, Keyboard, Mouse, Headphones
- **3 Months**: January, February, March
- **Key Metrics**: Revenue, Cost, Profit, Quantity

## Future Enhancements 🚀

- Integration with OpenAI GPT for advanced NLP
- Export to PDF/Excel
- Dashboard templates
- User authentication
- Data upload capability
- Custom visualizations
- Real-time data sync

## Troubleshooting 🔍

**Port already in use**
- Backend: Change PORT in `.env` file
- Frontend: Vite will use next available port

**Database not loading**
- Check that `backend/db/` folder exists
- Delete any corrupted `sales.db` and restart

**CORS errors**
- Ensure backend is running on `http://localhost:5000`
- Check Vite proxy configuration in `vite.config.js`

## License 📄

MIT License - Feel free to use this project for learning and development.

## Contributing 🤝

Contributions are welcome! Feel free to submit issues and pull requests.
