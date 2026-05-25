function getByAnalysisId(db, analysisId) {
  return db.prepare('SELECT * FROM comparables WHERE analysisId = ? ORDER BY price ASC').all(analysisId);
}

function createMany(db, rows) {
  const stmt = db.prepare(`
    INSERT INTO comparables (analysisId, url, price, mileage, daysListed, source)
    VALUES (@analysisId, @url, @price, @mileage, @daysListed, @source)
  `);
  const insertMany = db.transaction((items) => items.map(item => stmt.run(item)));
  return insertMany(rows);
}

module.exports = { getByAnalysisId, createMany };
