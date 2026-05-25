const express = require('express');
const router = express.Router();
const Vehicle = require('../models/vehicle');
const Analysis = require('../models/analysis');
const Comparable = require('../models/comparable');

// Simple deterministic hash for consistent mock data from the same URL
function hashStr(str) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) + h) ^ str.charCodeAt(i);
  }
  return Math.abs(h >>> 0);
}

const MAKES = ['BMW', 'Mercedes-Benz', 'Volkswagen', 'Audi', 'Porsche', 'Toyota', 'Ford', 'Hyundai', 'Skoda', 'Seat'];
const MODELS = {
  'BMW': ['3 Series 320d', '5 Series 520d', 'X3 xDrive20d', 'X5 xDrive30d', '1 Series 118i'],
  'Mercedes-Benz': ['C-Class C220d', 'E-Class E220d', 'GLC 220d', 'A-Class A200d', 'GLE 350d'],
  'Volkswagen': ['Golf 8 GTD', 'Passat 2.0 TDI', 'Tiguan 2.0 TDI', 'Polo 1.0 TSI', 'Touareg 3.0 TDI'],
  'Audi': ['A4 Avant 2.0 TDI', 'A6 40 TDI', 'Q5 40 TDI', 'Q7 45 TDI', 'A3 35 TDI'],
  'Porsche': ['Cayenne S', 'Macan S', '911 Carrera', 'Panamera 4', 'Taycan 4S'],
  'Toyota': ['RAV4 Hybrid', 'Corolla 1.8 Hybrid', 'Camry 2.5 Hybrid', 'Yaris 1.0', 'C-HR Hybrid'],
  'Ford': ['Kuga Titanium X PHEV', 'Focus 1.5 EcoBlue', 'Mondeo 2.0 TDCi', 'Fiesta 1.0 EcoBoost', 'Puma ST-Line'],
  'Hyundai': ['Tucson 1.6 CRDi', 'i30 1.5 DPi', 'Santa Fe 2.2 CRDi', 'Kona Electric', 'Ioniq 5'],
  'Skoda': ['Octavia 2.0 TDI', 'Superb 2.0 TDI', 'Kodiaq 2.0 TDI', 'Karoq 1.5 TSI', 'Scala 1.0 TSI'],
  'Seat': ['Leon 2.0 TDI', 'Ateca 2.0 TDI', 'Ibiza 1.0 TSI', 'Tarraco 2.0 TDI', 'Arona 1.0 TSI'],
};
const FUEL_TYPES = ['Diesel', 'Petrol', 'Hybrid', 'Plug-in Hybrid', 'Electric'];
const TRANSMISSIONS = ['Automatic', 'Manual'];
const LOCATIONS = ['München', 'Berlin', 'Hamburg', 'Frankfurt am Main', 'Stuttgart', 'Köln', 'Düsseldorf', 'Leipzig'];
const BASE_PRICES = {
  'BMW': 32000, 'Mercedes-Benz': 34000, 'Volkswagen': 22000, 'Audi': 30000,
  'Porsche': 68000, 'Toyota': 24000, 'Ford': 20000, 'Hyundai': 19000,
  'Skoda': 18000, 'Seat': 17000,
};

function mockScrape(url) {
  const h = hashStr(url);
  // Use unsigned right shift (>>>) to avoid negative values with large hashes
  const source = url.includes('autoscout24') ? 'autoscout24.com' : 'mobile.de';
  const make = MAKES[h % MAKES.length];
  const modelList = MODELS[make];
  const model = modelList[(h >>> 3) % modelList.length];
  const year = 2017 + ((h >>> 6) % 7); // 2017-2023
  const mileage = 15000 + ((h >>> 10) % 140000); // 15k-155k km
  const basePrice = BASE_PRICES[make];
  const ageFactor = 1 - (2025 - year) * 0.065;
  const mileageFactor = Math.max(0.4, 1 - mileage / 250000);
  const priceNoise = 0.82 + ((h >>> 14) % 36) / 100; // 0.82 - 1.18
  const askingPrice = Math.round(basePrice * ageFactor * mileageFactor * priceNoise / 100) * 100;
  const sellerNames = ['Autohaus', 'Auto Zentrum', 'Premium Cars', 'Motor World', 'Fahrzeug Center'];
  const sellerSuffix = ['GmbH', 'AG', '& Co. KG', 'KG'];

  return {
    url,
    source,
    make,
    model,
    year,
    mileage,
    askingPrice,
    fuelType: FUEL_TYPES[(h >>> 18) % FUEL_TYPES.length],
    transmission: TRANSMISSIONS[(h >>> 21) % TRANSMISSIONS.length],
    sellerName: `${sellerNames[(h >>> 22) % sellerNames.length]} ${LOCATIONS[(h >>> 24) % LOCATIONS.length]} ${sellerSuffix[(h >>> 26) % sellerSuffix.length]}`,
    sellerLocation: LOCATIONS[(h >>> 28) % LOCATIONS.length],
  };
}

function generateComparables(vehicle, analysisId, h) {
  const count = 6 + (h % 4); // 6-9 comparables
  const sources = ['mobile.de', 'autoscout24.com'];
  const results = [];

  for (let i = 0; i < count; i++) {
    const hi = hashStr(`${vehicle.url}_comp_${i}`);
    const priceVariation = 0.78 + (hi % 44) / 100; // 0.78 - 1.22
    const price = Math.round(vehicle.askingPrice * priceVariation / 50) * 50;
    const mileageOffset = ((hi >>> 8) % 60000) - 30000;
    const mileage = Math.max(5000, vehicle.mileage + mileageOffset);
    results.push({
      analysisId,
      url: `https://${sources[i % 2]}/de/details/${vehicle.make.toLowerCase().replace(/[^a-z]/g, '')}-${vehicle.year}-${hi % 999999}`,
      price,
      mileage,
      daysListed: 2 + (hi >>> 16) % 75,
      source: sources[i % 2],
    });
  }
  return results;
}

function buildRecommendation(vehicle, avgMarketPrice, pricePercentile, comparables) {
  const gap = (vehicle.askingPrice - avgMarketPrice) / avgMarketPrice;
  const avgDaysListed = comparables.reduce((s, c) => s + c.daysListed, 0) / comparables.length;

  let recommendation, estimatedSellDays;
  const h = hashStr(vehicle.url + '_sell');

  if (gap < -0.12) {
    recommendation = 'BUY';
    estimatedSellDays = 4 + (h >>> 0) % 8; // 4-12 days
  } else if (gap < -0.04) {
    recommendation = 'BUY';
    estimatedSellDays = 10 + (h >>> 0) % 14; // 10-24 days
  } else if (gap < 0.05) {
    recommendation = 'HOLD';
    estimatedSellDays = 20 + (h >>> 0) % 18; // 20-38 days
  } else if (gap < 0.12) {
    recommendation = 'HOLD';
    estimatedSellDays = 35 + (h >>> 0) % 20; // 35-55 days
  } else {
    recommendation = 'PASS';
    estimatedSellDays = 58 + (h >>> 0) % 30; // 58-88 days
  }

  const dealerCosts = avgMarketPrice * 0.06; // reconditioning + holding ~6%
  const estimatedProfit = Math.round((avgMarketPrice * 0.12) - Math.max(0, vehicle.askingPrice - avgMarketPrice) - dealerCosts);
  const absPctGap = Math.round(Math.abs(gap) * 100);
  const dir = gap >= 0 ? 'above' : 'below';
  const pctile = Math.round(pricePercentile);
  const avgDays = Math.round(avgDaysListed);
  const avgFmt = Math.round(avgMarketPrice).toLocaleString('de-DE');

  const reasoningMap = {
    BUY: `This ${vehicle.year} ${vehicle.make} ${vehicle.model} is priced ${absPctGap}% ${dir} the current market median of €${avgFmt}, placing it in the ${pctile}th percentile across ${comparables.length} comparable listings. At this price point the vehicle represents a strong acquisition opportunity with an estimated resale margin of €${Math.max(0, estimatedProfit).toLocaleString('de-DE')}. Comparable units in this market are averaging ${avgDays} days-to-sell — this unit's price positioning should achieve faster turnover, estimated at ${estimatedSellDays} days. The ${vehicle.mileage.toLocaleString('de-DE')} km mileage is appropriate for a ${vehicle.year} model. Recommend acquiring promptly — listings this far below market median are typically absorbed within 24-72 hours by competing dealers and private buyers.`,
    HOLD: `This ${vehicle.year} ${vehicle.make} ${vehicle.model} is priced ${absPctGap}% ${dir} the market median of €${avgFmt}, sitting at the ${pctile}th percentile. The pricing leaves limited arbitrage room. Comparables are averaging ${avgDays} days on market and estimated sell time at current price is ${estimatedSellDays} days, tying up capital longer than ideal. Profit potential after reconditioning and holding costs is thin at €${Math.max(0, estimatedProfit).toLocaleString('de-DE')}. Consider negotiating the asking price down 6-9% before committing — a successful counter-offer would shift this to a BUY signal. At current terms this is a marginal acquisition.`,
    PASS: `This ${vehicle.year} ${vehicle.make} ${vehicle.model} is priced ${absPctGap}% ${dir} the current market median of €${avgFmt}, placing it in the ${pctile}th percentile — significantly overpriced relative to ${comparables.length} comparable listings currently in market. At this ask, the estimated time-to-sell extends to ${estimatedSellDays} days with negative margin after reconditioning and holding costs. The seller is likely anchored to a valuation that does not reflect current market conditions. Unless a price reduction of 15%+ can be negotiated (bringing the ask to approximately €${Math.round(avgMarketPrice * 0.92).toLocaleString('de-DE')} or below), this vehicle does not meet acquisition criteria. Redirect capital to better-positioned inventory.`,
  };

  return { recommendation, estimatedSellDays, estimatedProfit, reasoning: reasoningMap[recommendation] };
}

// POST /api/analyze
router.post('/', async (req, res) => {
  try {
    const { url } = req.body;
    if (!url || typeof url !== 'string' || !url.trim()) {
      return res.status(400).json({ error: 'url is required' });
    }

    const trimmedUrl = url.trim();
    const isValidSource = trimmedUrl.includes('mobile.de') || trimmedUrl.includes('autoscout24');
    if (!isValidSource) {
      return res.status(400).json({ error: 'URL must be from mobile.de or autoscout24.com' });
    }

    const db = req.app.locals.db;
    const h = hashStr(trimmedUrl);

    // Mock scrape — in production this would launch Playwright
    const vehicleData = mockScrape(trimmedUrl);
    const vehicle = Vehicle.create(db, vehicleData);

    // Generate mock comparables (pre-analysis, no ID yet)
    const tempComps = generateComparables(vehicle, 0, h);
    const prices = tempComps.map(c => c.price);
    const avgMarketPrice = Math.round(prices.reduce((a, b) => a + b, 0) / prices.length);
    const sorted = [...prices].sort((a, b) => a - b);
    const rank = sorted.filter(p => p <= vehicle.askingPrice).length;
    const pricePercentile = Math.round((rank / sorted.length) * 100);

    const { recommendation, estimatedSellDays, estimatedProfit, reasoning } =
      buildRecommendation(vehicle, avgMarketPrice, pricePercentile, tempComps);

    const analysis = Analysis.create(db, {
      vehicleId: vehicle.id,
      avgMarketPrice,
      pricePercentile,
      estimatedSellDays,
      estimatedProfit,
      recommendation,
      reasoning,
    });

    const compsWithId = tempComps.map(c => ({ ...c, analysisId: analysis.id }));
    Comparable.createMany(db, compsWithId);
    const comparables = Comparable.getByAnalysisId(db, analysis.id);

    res.status(201).json({ data: { vehicle, analysis, comparables } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Analysis failed' });
  }
});

module.exports = router;
