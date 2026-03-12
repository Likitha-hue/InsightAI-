const express = require('express');
const router = express.Router();
const { getDatabase } = require('../db/database');

router.get('/regions', (req, res) => {
    const db = getDatabase();

    db.all('SELECT DISTINCT region FROM sales ORDER BY region', (err, rows) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to fetch regions' });
        }

        const regions = rows.map(row => row.region);
        res.json({ regions });
    });
});

router.get('/products', (req, res) => {
    const db = getDatabase();

    db.all('SELECT DISTINCT product FROM sales ORDER BY product', (err, rows) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to fetch products' });
        }

        const products = rows.map(row => row.product);
        res.json({ products });
    });
});

router.get('/months', (req, res) => {
    const db = getDatabase();

    db.all('SELECT DISTINCT month FROM sales ORDER BY CASE month WHEN "January" THEN 1 WHEN "February" THEN 2 WHEN "March" THEN 3 WHEN "April" THEN 4 WHEN "May" THEN 5 WHEN "June" THEN 6 WHEN "July" THEN 7 WHEN "August" THEN 8 WHEN "September" THEN 9 WHEN "October" THEN 10 WHEN "November" THEN 11 WHEN "December" THEN 12 END', (err, rows) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to fetch months' });
        }

        const months = rows.map(row => row.month);
        res.json({ months });
    });
});

module.exports = router;
