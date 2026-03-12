const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'sales.db');
let db = null;

const initializeDatabase = () => {
  db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
      console.error('Error opening database:', err);
    } else {
      console.log('Connected to SQLite database');
      createTables();
    }
  });
};

const createTables = () => {
  db.serialize(() => {
    // Create sales table
    db.run(`
      CREATE TABLE IF NOT EXISTS sales (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT NOT NULL,
        month TEXT NOT NULL,
        region TEXT NOT NULL,
        product TEXT NOT NULL,
        category TEXT NOT NULL,
        quantity INTEGER NOT NULL,
        revenue REAL NOT NULL,
        cost REAL NOT NULL,
        profit REAL NOT NULL
      )
    `, (err) => {
      if (err) {
        console.error('Error creating sales table:', err);
      } else {
        console.log('Sales table created/exists');
        // Check if table has data
        db.get('SELECT COUNT(*) as count FROM sales', (err, row) => {
          if (row.count === 0) {
            insertSampleData();
          }
        });
      }
    });
  });
};

const insertSampleData = () => {
  const sampleData = [
    // Jan 2024 - North
    { date: '2024-01-05', month: 'January', region: 'North', product: 'Laptop', category: 'Electronics', quantity: 5, revenue: 7000, cost: 3500, profit: 3500 },
    { date: '2024-01-10', month: 'January', region: 'North', product: 'Monitor', category: 'Electronics', quantity: 8, revenue: 2400, cost: 1200, profit: 1200 },
    { date: '2024-01-15', month: 'January', region: 'North', product: 'Keyboard', category: 'Accessories', quantity: 15, revenue: 750, cost: 375, profit: 375 },

    // Jan 2024 - South
    { date: '2024-01-08', month: 'January', region: 'South', product: 'Laptop', category: 'Electronics', quantity: 3, revenue: 4200, cost: 2100, profit: 2100 },
    { date: '2024-01-12', month: 'January', region: 'South', product: 'Mouse', category: 'Accessories', quantity: 20, revenue: 400, cost: 200, profit: 200 },
    { date: '2024-01-18', month: 'January', region: 'South', product: 'Monitor', category: 'Electronics', quantity: 6, revenue: 1800, cost: 900, profit: 900 },

    // Jan 2024 - East
    { date: '2024-01-07', month: 'January', region: 'East', product: 'Headphones', category: 'Accessories', quantity: 10, revenue: 1500, cost: 750, profit: 750 },
    { date: '2024-01-14', month: 'January', region: 'East', product: 'Laptop', category: 'Electronics', quantity: 4, revenue: 5600, cost: 2800, profit: 2800 },
    { date: '2024-01-20', month: 'January', region: 'East', product: 'Monitor', category: 'Electronics', quantity: 7, revenue: 2100, cost: 1050, profit: 1050 },

    // Jan 2024 - West
    { date: '2024-01-06', month: 'January', region: 'West', product: 'Keyboard', category: 'Accessories', quantity: 12, revenue: 600, cost: 300, profit: 300 },
    { date: '2024-01-13', month: 'January', region: 'West', product: 'Mouse', category: 'Accessories', quantity: 25, revenue: 500, cost: 250, profit: 250 },
    { date: '2024-01-19', month: 'January', region: 'West', product: 'Laptop', category: 'Electronics', quantity: 2, revenue: 2800, cost: 1400, profit: 1400 },

    // Feb 2024 - North
    { date: '2024-02-05', month: 'February', region: 'North', product: 'Laptop', category: 'Electronics', quantity: 6, revenue: 8400, cost: 4200, profit: 4200 },
    { date: '2024-02-10', month: 'February', region: 'North', product: 'Headphones', category: 'Accessories', quantity: 12, revenue: 1800, cost: 900, profit: 900 },
    { date: '2024-02-15', month: 'February', region: 'North', product: 'Monitor', category: 'Electronics', quantity: 9, revenue: 2700, cost: 1350, profit: 1350 },

    // Feb 2024 - South
    { date: '2024-02-08', month: 'February', region: 'South', product: 'Laptop', category: 'Electronics', quantity: 4, revenue: 5600, cost: 2800, profit: 2800 },
    { date: '2024-02-12', month: 'February', region: 'South', product: 'Keyboard', category: 'Accessories', quantity: 18, revenue: 900, cost: 450, profit: 450 },
    { date: '2024-02-18', month: 'February', region: 'South', product: 'Monitor', category: 'Electronics', quantity: 5, revenue: 1500, cost: 750, profit: 750 },

    // Feb 2024 - East
    { date: '2024-02-07', month: 'February', region: 'East', product: 'Headphones', category: 'Accessories', quantity: 14, revenue: 2100, cost: 1050, profit: 1050 },
    { date: '2024-02-14', month: 'February', region: 'East', product: 'Laptop', category: 'Electronics', quantity: 5, revenue: 7000, cost: 3500, profit: 3500 },
    { date: '2024-02-20', month: 'February', region: 'East', product: 'Monitor', category: 'Electronics', quantity: 8, revenue: 2400, cost: 1200, profit: 1200 },

    // Feb 2024 - West
    { date: '2024-02-06', month: 'February', region: 'West', product: 'Mouse', category: 'Accessories', quantity: 22, revenue: 440, cost: 220, profit: 220 },
    { date: '2024-02-13', month: 'February', region: 'West', product: 'Keyboard', category: 'Accessories', quantity: 14, revenue: 700, cost: 350, profit: 350 },
    { date: '2024-02-19', month: 'February', region: 'West', product: 'Laptop', category: 'Electronics', quantity: 3, revenue: 4200, cost: 2100, profit: 2100 },

    // Mar 2024 - North
    { date: '2024-03-05', month: 'March', region: 'North', product: 'Laptop', category: 'Electronics', quantity: 7, revenue: 9800, cost: 4900, profit: 4900 },
    { date: '2024-03-10', month: 'March', region: 'North', product: 'Monitor', category: 'Electronics', quantity: 10, revenue: 3000, cost: 1500, profit: 1500 },
    { date: '2024-03-15', month: 'March', region: 'North', product: 'Headphones', category: 'Accessories', quantity: 16, revenue: 2400, cost: 1200, profit: 1200 },

    // Mar 2024 - South
    { date: '2024-03-08', month: 'March', region: 'South', product: 'Laptop', category: 'Electronics', quantity: 5, revenue: 7000, cost: 3500, profit: 3500 },
    { date: '2024-03-12', month: 'March', region: 'South', product: 'Mouse', category: 'Accessories', quantity: 24, revenue: 480, cost: 240, profit: 240 },
    { date: '2024-03-18', month: 'March', region: 'South', product: 'Monitor', category: 'Electronics', quantity: 7, revenue: 2100, cost: 1050, profit: 1050 },

    // Mar 2024 - East
    { date: '2024-03-07', month: 'March', region: 'East', product: 'Keyboard', category: 'Accessories', quantity: 13, revenue: 650, cost: 325, profit: 325 },
    { date: '2024-03-14', month: 'March', region: 'East', product: 'Laptop', category: 'Electronics', quantity: 6, revenue: 8400, cost: 4200, profit: 4200 },
    { date: '2024-03-20', month: 'March', region: 'East', product: 'Monitor', category: 'Electronics', quantity: 9, revenue: 2700, cost: 1350, profit: 1350 },

    // Mar 2024 - West
    { date: '2024-03-06', month: 'March', region: 'West', product: 'Headphones', category: 'Accessories', quantity: 11, revenue: 1650, cost: 825, profit: 825 },
    { date: '2024-03-13', month: 'March', region: 'West', product: 'Keyboard', category: 'Accessories', quantity: 16, revenue: 800, cost: 400, profit: 400 },
    { date: '2024-03-19', month: 'March', region: 'West', product: 'Laptop', category: 'Electronics', quantity: 4, revenue: 5600, cost: 2800, profit: 2800 },
  ];

  const stmt = db.prepare(`
    INSERT INTO sales (date, month, region, product, category, quantity, revenue, cost, profit)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  sampleData.forEach(row => {
    stmt.run(row.date, row.month, row.region, row.product, row.category, row.quantity, row.revenue, row.cost, row.profit);
  });

  stmt.finalize((err) => {
    if (err) {
      console.error('Error inserting sample data:', err);
    } else {
      console.log('Sample data inserted successfully');
    }
  });
};

const getDatabase = () => db;

const createTableFromCSV = (database, tableName, rows) => {
  if (!rows || rows.length === 0) {
    throw new Error('No data in CSV file');
  }

  const columns = Object.keys(rows[0]);
  const columnDefs = columns.map(col => `${col} TEXT`).join(', ');

  const createSQL = `CREATE TABLE IF NOT EXISTS ${tableName} (id INTEGER PRIMARY KEY AUTOINCREMENT, ${columnDefs})`;

  database.run(createSQL, (err) => {
    if (err) {
      console.error('Error creating table:', err);
      throw err;
    }

    const insertSQL = `INSERT INTO ${tableName} (${columns.join(', ')}) VALUES (${columns.map(() => '?').join(', ')})`;
    const stmt = database.prepare(insertSQL);

    rows.forEach(row => {
      stmt.run(...columns.map(col => row[col]));
    });

    stmt.finalize((err) => {
      if (err) {
        console.error('Error inserting data:', err);
        throw err;
      }
      console.log(`✅ Table '${tableName}' created with ${rows.length} rows`);
    });
  });
};

module.exports = {
  initializeDatabase,
  getDatabase,
  createTableFromCSV
};
