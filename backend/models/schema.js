function createSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS vehicles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      url TEXT NOT NULL,
      source TEXT NOT NULL,
      make TEXT NOT NULL,
      model TEXT NOT NULL,
      year INTEGER NOT NULL,
      mileage INTEGER NOT NULL,
      askingPrice REAL NOT NULL,
      fuelType TEXT,
      transmission TEXT,
      sellerName TEXT,
      sellerLocation TEXT,
      createdAt TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS analyses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      vehicleId INTEGER NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
      avgMarketPrice REAL NOT NULL,
      pricePercentile REAL NOT NULL,
      estimatedSellDays INTEGER NOT NULL,
      estimatedProfit REAL NOT NULL,
      recommendation TEXT NOT NULL CHECK(recommendation IN ('BUY','HOLD','PASS')),
      reasoning TEXT NOT NULL,
      analyzedAt TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS comparables (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      analysisId INTEGER NOT NULL REFERENCES analyses(id) ON DELETE CASCADE,
      url TEXT NOT NULL,
      price REAL NOT NULL,
      mileage INTEGER NOT NULL,
      daysListed INTEGER NOT NULL,
      source TEXT NOT NULL
    );
  `);
}

module.exports = { createSchema };
