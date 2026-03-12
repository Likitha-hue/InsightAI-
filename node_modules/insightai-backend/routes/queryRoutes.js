const express = require('express');
const router = express.Router();
const { getDatabase } = require('../db/database');
const { nlpToSqlWithGemini, nlpToSql } = require('../utils/geminiConverter');
const { suggestChartType } = require('../utils/chartSuggester');

router.post('/execute', async (req, res) => {
    const db = getDatabase();
    const { query, filters = {}, useGemini = true } = req.body;

    if (!query) {
        return res.status(400).json({ error: 'Query is required' });
    }

    try {
        let sql;

        if (useGemini && process.env.GEMINI_API_KEY) {
            sql = await nlpToSqlWithGemini(query);
        } else {
            sql = nlpToSql(query, filters);
        }

        // Safety check for dangerous queries
        if (sql.toUpperCase().includes('DROP') ||
            sql.toUpperCase().includes('DELETE') ||
            sql.toUpperCase().includes('UPDATE') ||
            sql.toUpperCase().includes('INSERT')) {
            return res.status(400).json({
                error: 'Query contains unsafe operations',
                message: 'Only SELECT queries are allowed'
            });
        }

        db.all(sql, (err, rows) => {
            if (err) {
                console.error('Database error:', err);
                return res.status(500).json({
                    error: 'Database query failed',
                    details: err.message,
                    suggestion: 'Try a simpler query or check your filters'
                });
            }

            if (!rows || rows.length === 0) {
                return res.json({
                    success: true,
                    sql,
                    data: [],
                    chartType: 'table',
                    rowCount: 0,
                    message: 'No data found for this query. Try adjusting your filters.'
                });
            }

            const chartType = suggestChartType(query, rows);

            res.json({
                success: true,
                sql,
                data: rows,
                chartType,
                rowCount: rows.length,
                message: `Found ${rows.length} result(s)`
            });
        });
    } catch (error) {
        console.error('Error processing query:', error);
        res.status(500).json({
            error: 'Failed to process query',
            details: error.message,
            message: 'The query could not be understood. Please try rephrasing it.'
        });
    }
});

module.exports = router;
