# API Documentation

## Base URL
- **Development:** `http://localhost:5000`
- **API Prefix:** `/api`

## Endpoints

### 1. Execute Query

**Endpoint:** `POST /api/queries/execute`

**Description:** Execute a natural language query and get results with recommended chart type.

**Request:**
```json
{
  "query": "Show monthly sales revenue by region",
  "filters": {
    "region": ["North"],
    "product": [],
    "month": ["January"]
  }
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "sql": "SELECT month, region, SUM(revenue) as revenue FROM sales WHERE region IN ('North') AND month IN ('January') GROUP BY month, region ORDER BY revenue DESC",
  "data": [
    {
      "month": "January",
      "region": "North",
      "revenue": 10150
    }
  ],
  "chartType": "bar",
  "rowCount": 1
}
```

**Error Response (400/500):**
```json
{
  "error": "Database query failed",
  "details": "Error message details"
}
```

**Parameters:**
- `query` (string, required) - Natural language question
- `filters.region` (array, optional) - Region names to filter
- `filters.product` (array, optional) - Product names to filter
- `filters.month` (array, optional) - Month names to filter

**Chart Types Returned:**
- `bar` - For categorical comparisons
- `line` - For time-series trends
- `area` - For cumulative data
- `pie` - For distribution data
- `table` - For detailed lists

---

### 2. Get Available Regions

**Endpoint:** `GET /api/filters/regions`

**Description:** Get list of all available regions for filtering.

**Request:**
```bash
curl http://localhost:5000/api/filters/regions
```

**Response (200 OK):**
```json
{
  "regions": [
    "East",
    "North",
    "South",
    "West"
  ]
}
```

**Error Response (500):**
```json
{
  "error": "Failed to fetch regions"
}
```

---

### 3. Get Available Products

**Endpoint:** `GET /api/filters/products`

**Description:** Get list of all available products for filtering.

**Request:**
```bash
curl http://localhost:5000/api/filters/products
```

**Response (200 OK):**
```json
{
  "products": [
    "Headphones",
    "Keyboard",
    "Laptop",
    "Monitor",
    "Mouse"
  ]
}
```

**Error Response (500):**
```json
{
  "error": "Failed to fetch products"
}
```

---

### 4. Get Available Months

**Endpoint:** `GET /api/filters/months`

**Description:** Get list of all available months in the database.

**Request:**
```bash
curl http://localhost:5000/api/filters/months
```

**Response (200 OK):**
```json
{
  "months": [
    "January",
    "February",
    "March"
  ]
}
```

**Error Response (500):**
```json
{
  "error": "Failed to fetch months"
}
```

---

### 5. Health Check

**Endpoint:** `GET /api/health`

**Description:** Check if the server is running.

**Request:**
```bash
curl http://localhost:5000/api/health
```

**Response (200 OK):**
```json
{
  "status": "Server is running"
}
```

---

## Query Examples

### Example 1: Simple Region Query
```bash
curl -X POST http://localhost:5000/api/queries/execute \
  -H "Content-Type: application/json" \
  -d '{
    "query": "Show sales by region",
    "filters": {
      "region": [],
      "product": [],
      "month": []
    }
  }'
```

### Example 2: With Filters
```bash
curl -X POST http://localhost:5000/api/queries/execute \
  -H "Content-Type: application/json" \
  -d '{
    "query": "Total profit by product",
    "filters": {
      "region": ["North", "South"],
      "product": [],
      "month": ["January"]
    }
  }'
```

### Example 3: Trend Analysis
```bash
curl -X POST http://localhost:5000/api/queries/execute \
  -H "Content-Type: application/json" \
  -d '{
    "query": "Show revenue trend by month",
    "filters": {
      "region": [],
      "product": ["Laptop"],
      "month": []
    }
  }'
```

---

## Supported Queries

### Aggregation Functions
- `total revenue` / `sum revenue` → SUM(revenue)
- `average profit` / `avg profit` → AVG(profit)
- `count` → COUNT(*)
- `total cost` → SUM(cost)

### Grouping
- `by region` → GROUP BY region
- `by month` → GROUP BY month
- `by product` → GROUP BY product
- `by category` → GROUP BY category

### Examples
- ✅ "Show monthly sales revenue by region"
- ✅ "Total profit by product"
- ✅ "Average revenue by month"
- ✅ "Count sales by region"
- ✅ "Show North region sales"
- ✅ "Laptop revenue by month"

---

## Response Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | Success | Query executed successfully |
| 400 | Bad Request | Missing required parameter |
| 500 | Server Error | Database connection failed |

---

## Rate Limiting

Currently no rate limiting. In production, consider implementing:
- Maximum 100 requests per minute per IP
- Connection pooling for database
- Query timeout (30 seconds max)

---

## CORS Headers

Enabled for all origins in development:
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

For production, restrict to frontend domain.

---

## Database Schema

```sql
CREATE TABLE sales (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  date TEXT NOT NULL,           -- YYYY-MM-DD format
  month TEXT NOT NULL,          -- January, February, March
  region TEXT NOT NULL,         -- North, South, East, West
  product TEXT NOT NULL,        -- Laptop, Monitor, Keyboard, Mouse, Headphones
  category TEXT NOT NULL,       -- Electronics, Accessories
  quantity INTEGER NOT NULL,    -- Units sold
  revenue REAL NOT NULL,        -- Total revenue
  cost REAL NOT NULL,           -- Total cost
  profit REAL NOT NULL          -- Total profit (revenue - cost)
)
```

---

## Client Library Integration

### Using JavaScript/Axios
```javascript
import axios from 'axios';

const queryData = async (question) => {
  const response = await axios.post('/api/queries/execute', {
    query: question,
    filters: { region: [], product: [], month: [] }
  });
  return response.data;
};
```

### Using Python
```python
import requests

url = 'http://localhost:5000/api/queries/execute'
payload = {
    'query': 'Show sales by region',
    'filters': {'region': [], 'product': [], 'month': []}
}
response = requests.post(url, json=payload)
data = response.json()
```

---

## Error Handling

### Invalid Query
```json
{
  "error": "Database query failed",
  "details": "SQL syntax error or invalid column name"
}
```

### Missing Parameter
```json
{
  "error": "Query is required"
}
```

### Database Error
```json
{
  "error": "Database query failed",
  "details": "database disk image is malformed"
}
```

---

## Performance Metrics

- **Average Response Time:** 50-150ms
- **Max Query Time:** 5 seconds
- **Database Size:** ~50KB (with sample data)
- **Concurrent Connections:** Unlimited (SQLite limitation)

---

## Testing

### Test All Endpoints
```bash
# Health check
curl http://localhost:5000/api/health

# Get filters
curl http://localhost:5000/api/filters/regions
curl http://localhost:5000/api/filters/products
curl http://localhost:5000/api/filters/months

# Execute query
curl -X POST http://localhost:5000/api/queries/execute \
  -H "Content-Type: application/json" \
  -d '{"query":"Show sales by region","filters":{"region":[],"product":[],"month":[]}}'
```

---

## Changelog

**v1.0.0** (Current)
- ✅ Natural language query processing
- ✅ Multiple chart types
- ✅ Advanced filtering
- ✅ Smart chart selection
- ✅ Sample data included

---

## Support

For issues or questions:
1. Check README.md for configuration
2. Check GUIDE.md for technical details
3. Check browser console for frontend errors
4. Check terminal output for backend errors
