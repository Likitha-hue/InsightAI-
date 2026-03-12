const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

const nlpToSqlWithGemini = async (query, availableColumns = []) => {
    if (!process.env.GEMINI_API_KEY) {
        console.warn('⚠️  Gemini API key not configured, falling back to pattern-based NLP');
        return nlpToSql(query);
    }

    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

        const systemPrompt = `You are an expert SQL query generator. Convert natural language queries to SQL.
RULES:
1. Only generate SELECT statements
2. Never generate INSERT, UPDATE, DELETE, or DROP statements
3. If a query seems dangerous or malicious, respond with "UNSAFE_QUERY"
4. If the available data doesn't match the query, respond with "DATA_NOT_AVAILABLE"
5. Always use table name "sales" unless specified otherwise
6. For ambiguous queries, make reasonable assumptions
7. Include helpful column aliases

Available columns: ${availableColumns.join(', ') || 'id, date, month, region, product, category, quantity, revenue, cost, profit'}

User Query: ${query}

Respond with ONLY the SQL query or one of these keywords: UNSAFE_QUERY, DATA_NOT_AVAILABLE`;

        const result = await model.generateContent(systemPrompt);
        let sqlQuery = result.response.text().trim();

        // Check for safety keywords
        if (sqlQuery.includes('UNSAFE_QUERY')) {
            throw new Error('Query detected as potentially unsafe');
        }
        if (sqlQuery.includes('DATA_NOT_AVAILABLE')) {
            throw new Error('Data for this query is not available in the database');
        }

        return sqlQuery;
    } catch (error) {
        console.warn('⚠️  Gemini API error, falling back to pattern-based NLP', error.message);
        return nlpToSql(query);
    }
};

// Fallback pattern-based NLP to SQL converter
const nlpToSql = (query, filters = {}) => {
    const lowerQuery = query.toLowerCase();
    let selectColumns = ['*'];
    let whereConditions = [];
    let groupByColumn = null;
    let orderBy = 'revenue DESC';

    // Parse for aggregation functions
    if (lowerQuery.includes('total') || lowerQuery.includes('sum')) {
        if (lowerQuery.includes('revenue')) {
            selectColumns = ['SUM(revenue) as total_revenue'];
        } else if (lowerQuery.includes('profit')) {
            selectColumns = ['SUM(profit) as total_profit'];
        } else if (lowerQuery.includes('cost')) {
            selectColumns = ['SUM(cost) as total_cost'];
        }
    } else if (lowerQuery.includes('average') || lowerQuery.includes('avg')) {
        if (lowerQuery.includes('revenue')) {
            selectColumns = ['AVG(revenue) as average_revenue'];
        } else if (lowerQuery.includes('profit')) {
            selectColumns = ['AVG(profit) as average_profit'];
        }
    } else if (lowerQuery.includes('count')) {
        selectColumns = ['COUNT(*) as count'];
    }

    // Parse for "by region", "by month", "by product"
    if (lowerQuery.includes('by region')) {
        selectColumns.push('region');
        groupByColumn = 'region';
    } else if (lowerQuery.includes('by month')) {
        selectColumns.push('month');
        groupByColumn = 'month';
    } else if (lowerQuery.includes('by product')) {
        selectColumns.push('product');
        groupByColumn = 'product';
    } else if (lowerQuery.includes('by category')) {
        selectColumns.push('category');
        groupByColumn = 'category';
    }

    // Add aggregation functions when grouping
    if (groupByColumn) {
        if (selectColumns[0] === '*') {
            if (lowerQuery.includes('revenue')) {
                selectColumns[0] = 'SUM(revenue) as revenue';
            } else if (lowerQuery.includes('profit')) {
                selectColumns[0] = 'SUM(profit) as profit';
            } else if (lowerQuery.includes('cost')) {
                selectColumns[0] = 'SUM(cost) as cost';
            } else {
                selectColumns[0] = 'SUM(revenue) as revenue';
            }
        }
    }

    // Parse filters
    if (filters.region && filters.region.length > 0) {
        const regionList = filters.region.map(r => `'${r}'`).join(',');
        whereConditions.push(`region IN (${regionList})`);
    }

    if (filters.product && filters.product.length > 0) {
        const productList = filters.product.map(p => `'${p}'`).join(',');
        whereConditions.push(`product IN (${productList})`);
    }

    if (filters.month && filters.month.length > 0) {
        const monthList = filters.month.map(m => `'${m}'`).join(',');
        whereConditions.push(`month IN (${monthList})`);
    }

    // Build the SQL query
    let sql = `SELECT ${selectColumns.join(', ')} FROM sales`;

    if (whereConditions.length > 0) {
        sql += ` WHERE ${whereConditions.join(' AND ')}`;
    }

    if (groupByColumn) {
        sql += ` GROUP BY ${groupByColumn}`;
        if (lowerQuery.includes('revenue')) {
            sql += ` ORDER BY revenue DESC`;
        } else if (lowerQuery.includes('profit')) {
            sql += ` ORDER BY profit DESC`;
        } else {
            sql += ` ORDER BY SUM(revenue) DESC`;
        }
    } else {
        sql += ` ORDER BY ${orderBy}`;
    }

    return sql;
};

module.exports = {
    nlpToSql,
    nlpToSqlWithGemini
};
