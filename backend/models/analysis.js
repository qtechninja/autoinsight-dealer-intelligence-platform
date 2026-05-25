function getByVehicleId(db, vehicleId) {
  return db.prepare('SELECT * FROM analyses WHERE vehicleId = ? ORDER BY analyzedAt DESC LIMIT 1').get(vehicleId);
}

function getById(db, id) {
  return db.prepare('SELECT * FROM analyses WHERE id = ?').get(id);
}

function create(db, data) {
  const stmt = db.prepare(`
    INSERT INTO analyses (vehicleId, avgMarketPrice, pricePercentile, estimatedSellDays, estimatedProfit, recommendation, reasoning)
    VALUES (@vehicleId, @avgMarketPrice, @pricePercentile, @estimatedSellDays, @estimatedProfit, @recommendation, @reasoning)
  `);
  const result = stmt.run(data);
  return getById(db, result.lastInsertRowid);
}

module.exports = { getByVehicleId, getById, create };
