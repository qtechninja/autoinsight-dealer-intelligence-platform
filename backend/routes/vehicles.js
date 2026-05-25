const express = require('express');
const router = express.Router();
const Vehicle = require('../models/vehicle');
const Analysis = require('../models/analysis');
const Comparable = require('../models/comparable');

// GET /api/vehicles
router.get('/', (req, res) => {
  try {
    const vehicles = Vehicle.getAll(req.app.locals.db);
    res.json({ data: vehicles });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch vehicles' });
  }
});

// GET /api/vehicles/:id
router.get('/:id', (req, res) => {
  try {
    const db = req.app.locals.db;
    const vehicle = Vehicle.getById(db, req.params.id);
    if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' });
    const analysis = Analysis.getByVehicleId(db, vehicle.id);
    res.json({ data: { ...vehicle, analysis } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch vehicle' });
  }
});

// GET /api/vehicles/:id/comparables
router.get('/:id/comparables', (req, res) => {
  try {
    const db = req.app.locals.db;
    const vehicle = Vehicle.getById(db, req.params.id);
    if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' });
    const analysis = Analysis.getByVehicleId(db, vehicle.id);
    if (!analysis) return res.json({ data: [] });
    const comparables = Comparable.getByAnalysisId(db, analysis.id);
    res.json({ data: comparables });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch comparables' });
  }
});

// DELETE /api/vehicles/:id
router.delete('/:id', (req, res) => {
  try {
    const db = req.app.locals.db;
    const vehicle = Vehicle.getById(db, req.params.id);
    if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' });
    Vehicle.remove(db, req.params.id);
    res.json({ data: { success: true } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete vehicle' });
  }
});

module.exports = router;
