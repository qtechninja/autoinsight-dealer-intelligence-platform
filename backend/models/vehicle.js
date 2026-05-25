function getAll(db) {
  return db.prepare(`
    SELECT v.*, a.recommendation, a.estimatedProfit, a.estimatedSellDays, a.pricePercentile, a.avgMarketPrice, a.analyzedAt
    FROM vehicles v
    LEFT JOIN analyses a ON a.vehicleId = v.id
    ORDER BY v.createdAt DESC
  `).all();
}

function getById(db, id) {
  return db.prepare('SELECT * FROM vehicles WHERE id = ?').get(id);
}

function create(db, data) {
  const stmt = db.prepare(`
    INSERT INTO vehicles (url, source, make, model, year, mileage, askingPrice, fuelType, transmission, sellerName, sellerLocation)
    VALUES (@url, @source, @make, @model, @year, @mileage, @askingPrice, @fuelType, @transmission, @sellerName, @sellerLocation)
  `);
  const result = stmt.run(data);
  return getById(db, result.lastInsertRowid);
}

function remove(db, id) {
  return db.prepare('DELETE FROM vehicles WHERE id = ?').run(id);
}

module.exports = { getAll, getById, create, remove };
