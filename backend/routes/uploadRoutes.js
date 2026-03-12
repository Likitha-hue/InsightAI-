const express = require('express');
const multer = require('multer');
const csv = require('csv-parser');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const { getDatabase, createTableFromCSV } = require('../db/database');

const upload = multer({
    dest: 'uploads/',
    fileFilter: (req, file, cb) => {
        if (file.mimetype !== 'text/csv') {
            cb(new Error('Only CSV files are allowed'));
        } else {
            cb(null, true);
        }
    }
});

router.post('/csv', upload.single('file'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }

    const filePath = req.file.path;
    const results = [];

    fs.createReadStream(filePath)
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', () => {
            try {
                const tableName = req.body.tableName || 'uploaded_data';
                const db = getDatabase();
                createTableFromCSV(db, tableName, results);

                res.json({
                    success: true,
                    tableName,
                    rowCount: results.length,
                    columns: Object.keys(results[0] || {})
                });

                // Clean up uploaded file
                fs.unlinkSync(filePath);
            } catch (error) {
                res.status(500).json({ error: 'Error processing CSV', details: error.message });
                fs.unlinkSync(filePath);
            }
        })
        .on('error', (error) => {
            res.status(500).json({ error: 'Error parsing CSV', details: error.message });
            fs.unlinkSync(filePath);
        });
});

module.exports = router;
