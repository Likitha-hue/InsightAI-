// Natural Language to SQL Converter
// This is a simplified pattern-based converter. For production, consider using LLMs like OpenAI GPT

const nlpToSql = (query, filters = {}) => {
    const lowerQuery = query.toLowerCase();

    // Default select columns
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
        // For group by queries, order by the aggregated value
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
    nlpToSql
};
