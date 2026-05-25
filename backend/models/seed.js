const SEED_DATA = [
  {
    vehicle: {
      url: 'https://www.mobile.de/de/fahrzeug/bmw-3er-320d-touring-2020-id-123456789',
      source: 'mobile.de',
      make: 'BMW', model: '3 Series 320d Touring', year: 2020, mileage: 44800,
      askingPrice: 26900, fuelType: 'Diesel', transmission: 'Automatic',
      sellerName: 'Autohaus München GmbH', sellerLocation: 'München',
    },
    analysis: {
      avgMarketPrice: 31200, pricePercentile: 18, estimatedSellDays: 7,
      estimatedProfit: 3840, recommendation: 'BUY',
      reasoning: 'This 2020 BMW 3 Series 320d Touring is priced 14% below the current market median of €31,200, placing it in the 18th percentile of comparable listings. At this price point the vehicle represents a strong acquisition opportunity with an estimated resale margin of €3,840 after costs. The 44,800 km mileage is well within expected range for a 2020 model, and diesel touring estates in this configuration consistently command premium resale values in the German market. Demand signal for this model/year is high — comparable units average just 9 days on market. Recommend acquiring immediately; listings this far below median typically disappear within 24-48 hours.',
    },
    comparables: [
      { url: 'https://mobile.de/de/fahrzeug/bmw-3er-id-111', price: 28500, mileage: 51200, daysListed: 4, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/bmw-3er-id-222', price: 29900, mileage: 39800, daysListed: 12, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/bmw-3er-id-333', price: 31500, mileage: 47000, daysListed: 8, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/bmw-3er-id-444', price: 32800, mileage: 36000, daysListed: 22, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/bmw-3er-id-555', price: 33200, mileage: 29500, daysListed: 31, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/bmw-3er-id-666', price: 34900, mileage: 22000, daysListed: 44, source: 'autoscout24.com' },
    ],
  },
  {
    vehicle: {
      url: 'https://www.autoscout24.com/de/details/mercedes-benz-c-klasse-c220d-2019-id-987654321',
      source: 'autoscout24.com',
      make: 'Mercedes-Benz', model: 'C-Class C220d', year: 2019, mileage: 63200,
      askingPrice: 29800, fuelType: 'Diesel', transmission: 'Automatic',
      sellerName: 'Stern Auto Berlin', sellerLocation: 'Berlin',
    },
    analysis: {
      avgMarketPrice: 30100, pricePercentile: 46, estimatedSellDays: 28,
      estimatedProfit: 1620, recommendation: 'HOLD',
      reasoning: 'This 2019 Mercedes-Benz C-Class C220d is priced 1% below the market median of €30,100, sitting at the 46th percentile — essentially at market rate. The pricing leaves limited arbitrage room for a quick flip. The 63,200 km mileage is above average for a 2019 model, which will temper buyer enthusiasm and extend time-on-lot. Estimated sell time of 28 days is average for this segment. Consider negotiating the asking price down 6-8% before committing — if successful (€27,500 or below), this transitions to a BUY signal with healthy margin. At current price, net profit after reconditioning and holding costs leaves thin upside.',
    },
    comparables: [
      { url: 'https://mobile.de/de/fahrzeug/merc-c-id-101', price: 26500, mileage: 78000, daysListed: 18, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/merc-c-id-102', price: 28200, mileage: 69000, daysListed: 9, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/merc-c-id-103', price: 29500, mileage: 61000, daysListed: 14, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/merc-c-id-104', price: 31200, mileage: 54000, daysListed: 33, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/merc-c-id-105', price: 32800, mileage: 48000, daysListed: 41, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/merc-c-id-106', price: 33500, mileage: 39000, daysListed: 52, source: 'autoscout24.com' },
    ],
  },
  {
    vehicle: {
      url: 'https://www.mobile.de/de/fahrzeug/vw-golf-8-gtd-2022-id-456789012',
      source: 'mobile.de',
      make: 'Volkswagen', model: 'Golf 8 GTD', year: 2022, mileage: 19400,
      askingPrice: 28500, fuelType: 'Diesel', transmission: 'Automatic',
      sellerName: 'VW Zentrum Hamburg', sellerLocation: 'Hamburg',
    },
    analysis: {
      avgMarketPrice: 34200, pricePercentile: 12, estimatedSellDays: 5,
      estimatedProfit: 4950, recommendation: 'BUY',
      reasoning: 'Exceptional opportunity. This 2022 Volkswagen Golf 8 GTD is priced 17% below the current market median of €34,200, landing in the 12th percentile of comparables — this is a motivated seller situation. At just 19,400 km the vehicle is nearly new, yet is offered at a significant discount. Golf GTD variants in this configuration carry strong retail demand, averaging under 7 days on market across comparable listings. Estimated profit of €4,950 assumes a standard retail margin after preparation costs. This vehicle should be acquired without negotiation delay — low-mileage GTDs below market rate are absorbed by private buyers and competing dealers within days.',
    },
    comparables: [
      { url: 'https://autoscout24.com/de/details/golf-gtd-id-201', price: 30500, mileage: 28000, daysListed: 3, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/golf-gtd-id-202', price: 32900, mileage: 22000, daysListed: 7, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/golf-gtd-id-203', price: 33800, mileage: 18000, daysListed: 11, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/golf-gtd-id-204', price: 35200, mileage: 14000, daysListed: 18, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/golf-gtd-id-205', price: 36100, mileage: 9000, daysListed: 29, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/golf-gtd-id-206', price: 37500, mileage: 5000, daysListed: 45, source: 'mobile.de' },
    ],
  },
  {
    vehicle: {
      url: 'https://www.autoscout24.com/de/details/audi-a4-avant-2-0-tdi-2018-id-345678901',
      source: 'autoscout24.com',
      make: 'Audi', model: 'A4 Avant 2.0 TDI', year: 2018, mileage: 87500,
      askingPrice: 21900, fuelType: 'Diesel', transmission: 'Manual',
      sellerName: 'Ringe Auto Frankfurt', sellerLocation: 'Frankfurt am Main',
    },
    analysis: {
      avgMarketPrice: 22400, pricePercentile: 41, estimatedSellDays: 32,
      estimatedProfit: 890, recommendation: 'HOLD',
      reasoning: 'This 2018 Audi A4 Avant 2.0 TDI is priced 2% below the market median of €22,400, at the 41st percentile. The mileage of 87,500 km is approaching the upper threshold where buyers become selective, and the manual transmission limits the buyer pool compared to DSG-equipped equivalents — which typically command €1,500-2,000 premium. Estimated sell time of 32 days is longer than the segment average, reflecting mileage sensitivity. Margin after reconditioning is thin at €890. This is a borderline acquisition — only proceed if reconditioning costs can be held under €800 and if you have an existing buyer pipeline for high-mileage Audi estates.',
    },
    comparables: [
      { url: 'https://mobile.de/de/fahrzeug/audi-a4-id-301', price: 18900, mileage: 102000, daysListed: 21, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/audi-a4-id-302', price: 20500, mileage: 91000, daysListed: 14, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/audi-a4-id-303', price: 22200, mileage: 84000, daysListed: 28, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/audi-a4-id-304', price: 23800, mileage: 73000, daysListed: 38, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/audi-a4-id-305', price: 25100, mileage: 61000, daysListed: 47, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/audi-a4-id-306', price: 26500, mileage: 52000, daysListed: 62, source: 'autoscout24.com' },
    ],
  },
  {
    vehicle: {
      url: 'https://www.mobile.de/de/fahrzeug/porsche-macan-s-2022-id-567890123',
      source: 'mobile.de',
      make: 'Porsche', model: 'Macan S', year: 2022, mileage: 18200,
      askingPrice: 74900, fuelType: 'Petrol', transmission: 'Automatic',
      sellerName: 'Porsche Zentrum Stuttgart', sellerLocation: 'Stuttgart',
    },
    analysis: {
      avgMarketPrice: 64500, pricePercentile: 88, estimatedSellDays: 74,
      estimatedProfit: -2800, recommendation: 'PASS',
      reasoning: 'This 2022 Porsche Macan S is priced 16% above the current market median of €64,500, placing it in the 88th percentile — significantly overpriced relative to comparable inventory. At €74,900, the asking price exceeds what the market will support, extending estimated time-to-sell to 74+ days and generating negative margin after holding costs. The seller appears to be anchoring to the original new-car price, ignoring the 18-month depreciation curve that has brought comparable units well below this ask. Unless you can negotiate a substantial reduction (minimum €8,000-10,000 off), this vehicle does not meet acquisition criteria. Pass and redirect budget to the three BUY-rated opportunities currently in the pipeline.',
    },
    comparables: [
      { url: 'https://autoscout24.com/de/details/macan-id-401', price: 58900, mileage: 29000, daysListed: 38, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/macan-id-402', price: 61500, mileage: 24000, daysListed: 22, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/macan-id-403', price: 63800, mileage: 21000, daysListed: 19, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/macan-id-404', price: 65200, mileage: 17000, daysListed: 31, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/macan-id-405', price: 67900, mileage: 13000, daysListed: 58, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/macan-id-406', price: 70500, mileage: 9000, daysListed: 81, source: 'mobile.de' },
    ],
  },
  {
    vehicle: {
      url: 'https://www.autoscout24.com/de/details/toyota-rav4-hybrid-2021-id-678901234',
      source: 'autoscout24.com',
      make: 'Toyota', model: 'RAV4 Hybrid', year: 2021, mileage: 38700,
      askingPrice: 29200, fuelType: 'Hybrid', transmission: 'Automatic',
      sellerName: 'Toyota Nordmann Düsseldorf', sellerLocation: 'Düsseldorf',
    },
    analysis: {
      avgMarketPrice: 35800, pricePercentile: 14, estimatedSellDays: 6,
      estimatedProfit: 5210, recommendation: 'BUY',
      reasoning: 'The 2021 Toyota RAV4 Hybrid is one of the most in-demand SUVs in the German used-car market, and this unit is priced 18% below the current market median of €35,800, placing it in the 14th percentile. Hybrid RAV4s in this year range regularly trade hands within a week of listing — demand consistently outpaces supply. At 38,700 km and in hybrid configuration, this vehicle appeals to both private buyers and fleet operators, widening the buyer pool significantly. Estimated profit of €5,210 assumes standard retail. This is a priority acquisition — move quickly.',
    },
    comparables: [
      { url: 'https://mobile.de/de/fahrzeug/rav4-id-501', price: 31500, mileage: 48000, daysListed: 4, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/rav4-id-502', price: 33800, mileage: 42000, daysListed: 6, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/rav4-id-503', price: 35500, mileage: 36000, daysListed: 9, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/rav4-id-504', price: 36900, mileage: 29000, daysListed: 14, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/rav4-id-505', price: 38200, mileage: 22000, daysListed: 21, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/rav4-id-506', price: 39800, mileage: 14000, daysListed: 35, source: 'autoscout24.com' },
    ],
  },
  {
    vehicle: {
      url: 'https://www.mobile.de/de/fahrzeug/hyundai-tucson-1-6-crdi-2020-id-789012345',
      source: 'mobile.de',
      make: 'Hyundai', model: 'Tucson 1.6 CRDi', year: 2020, mileage: 71300,
      askingPrice: 18400, fuelType: 'Diesel', transmission: 'Manual',
      sellerName: 'Auto Köln GmbH', sellerLocation: 'Köln',
    },
    analysis: {
      avgMarketPrice: 21200, pricePercentile: 22, estimatedSellDays: 11,
      estimatedProfit: 2180, recommendation: 'BUY',
      reasoning: 'This 2020 Hyundai Tucson 1.6 CRDi is priced 13% below the market median of €21,200, at the 22nd percentile. Hyundai Tucson remains a volume seller in the German used-car market with consistent demand from value-conscious family buyers. The 71,300 km mileage is slightly above average for the year but well within acceptable range, and should not materially impact time-to-sell. At €18,400 the vehicle offers strong value-for-money positioning that will attract multiple buyer enquiries. Estimated profit of €2,180 after preparation and holding costs. Solid acquisition with manageable risk.',
    },
    comparables: [
      { url: 'https://autoscout24.com/de/details/tucson-id-601', price: 17500, mileage: 88000, daysListed: 9, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/tucson-id-602', price: 19200, mileage: 78000, daysListed: 6, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/tucson-id-603', price: 20800, mileage: 68000, daysListed: 14, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/tucson-id-604', price: 22100, mileage: 59000, daysListed: 22, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/tucson-id-605', price: 23400, mileage: 49000, daysListed: 31, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/tucson-id-606', price: 24200, mileage: 38000, daysListed: 44, source: 'mobile.de' },
    ],
  },
  {
    vehicle: {
      url: 'https://www.autoscout24.com/de/details/bmw-x5-xdrive30d-2021-id-890123456',
      source: 'autoscout24.com',
      make: 'BMW', model: 'X5 xDrive30d', year: 2021, mileage: 42100,
      askingPrice: 62900, fuelType: 'Diesel', transmission: 'Automatic',
      sellerName: 'Premium Auto München', sellerLocation: 'München',
    },
    analysis: {
      avgMarketPrice: 58400, pricePercentile: 79, estimatedSellDays: 51,
      estimatedProfit: -980, recommendation: 'PASS',
      reasoning: 'This 2021 BMW X5 xDrive30d is priced 8% above the current market median of €58,400, at the 79th percentile. While BMW X5 is a desirable segment leader, the asking price creates a compressed margin that, after reconditioning and holding costs, projects to a net loss of approximately €980. The SUV premium market has shown price sensitivity in recent months, with comparable X5 units sitting 45-60 days before selling at median prices. At €62,900 you would either need to hold longer than optimal or discount at retail, eroding any remaining upside. Recommend passing unless the seller accepts a counter-offer below €57,000.',
    },
    comparables: [
      { url: 'https://mobile.de/de/fahrzeug/x5-id-701', price: 54200, mileage: 58000, daysListed: 28, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/x5-id-702', price: 56800, mileage: 49000, daysListed: 19, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/x5-id-703', price: 58500, mileage: 41000, daysListed: 34, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/x5-id-704', price: 59900, mileage: 38000, daysListed: 47, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/x5-id-705', price: 61200, mileage: 33000, daysListed: 62, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/x5-id-706', price: 63500, mileage: 27000, daysListed: 74, source: 'autoscout24.com' },
    ],
  },
  {
    vehicle: {
      url: 'https://www.mobile.de/de/fahrzeug/ford-kuga-titanium-hybrid-2021-id-901234567',
      source: 'mobile.de',
      make: 'Ford', model: 'Kuga Titanium X PHEV', year: 2021, mileage: 51800,
      askingPrice: 24900, fuelType: 'Hybrid', transmission: 'Automatic',
      sellerName: 'Ford Autohaus Düsseldorf', sellerLocation: 'Düsseldorf',
    },
    analysis: {
      avgMarketPrice: 26100, pricePercentile: 38, estimatedSellDays: 26,
      estimatedProfit: 960, recommendation: 'HOLD',
      reasoning: 'This 2021 Ford Kuga Titanium X PHEV is priced 5% below the market median of €26,100, at the 38th percentile. PHEV Kuga models have strong demand driven by company-car buyers and fleet operators who benefit from favourable tax treatment. However, the 51,800 km mileage will cause some buyer hesitation as it approaches the service interval boundary. Estimated sell time of 26 days is reasonable. Profit at current ask is modest at €960 after typical costs. This is a hold signal — if you can negotiate to €23,500 (10% below ask), the margin improves to ~€2,500 and the risk/reward becomes more favourable.',
    },
    comparables: [
      { url: 'https://autoscout24.com/de/details/kuga-id-801', price: 22500, mileage: 67000, daysListed: 16, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/kuga-id-802', price: 24200, mileage: 58000, daysListed: 11, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/kuga-id-803', price: 25900, mileage: 49000, daysListed: 24, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/kuga-id-804', price: 27100, mileage: 41000, daysListed: 33, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/kuga-id-805', price: 28400, mileage: 32000, daysListed: 48, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/kuga-id-806', price: 29800, mileage: 24000, daysListed: 59, source: 'mobile.de' },
    ],
  },
  {
    vehicle: {
      url: 'https://www.autoscout24.com/de/details/mercedes-benz-e-klasse-e220d-2019-id-012345678',
      source: 'autoscout24.com',
      make: 'Mercedes-Benz', model: 'E-Class E220d Avantgarde', year: 2019, mileage: 89400,
      askingPrice: 23500, fuelType: 'Diesel', transmission: 'Automatic',
      sellerName: 'Stern Select Berlin', sellerLocation: 'Berlin',
    },
    analysis: {
      avgMarketPrice: 28800, pricePercentile: 16, estimatedSellDays: 9,
      estimatedProfit: 4120, recommendation: 'BUY',
      reasoning: 'This 2019 Mercedes-Benz E-Class E220d Avantgarde is priced 18% below the market median of €28,800, placing it in the 16th percentile. Despite the 89,400 km mileage, E-Class demand in this price bracket is robust — budget-conscious buyers seeking premium badge at accessible price points are an active segment. Automatic transmission adds resale appeal. At this price-to-market ratio the vehicle has estimated profit of €4,120, well above the threshold required to absorb reconditioning of a higher-mileage unit. Comparable E-Class units at this price point have averaged 11 days on market over the last 90 days. Strong BUY.',
    },
    comparables: [
      { url: 'https://mobile.de/de/fahrzeug/eclass-id-901', price: 24200, mileage: 104000, daysListed: 12, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/eclass-id-902', price: 26800, mileage: 94000, daysListed: 8, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/eclass-id-903', price: 28500, mileage: 86000, daysListed: 14, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/eclass-id-904', price: 30100, mileage: 74000, daysListed: 28, source: 'autoscout24.com' },
      { url: 'https://mobile.de/de/fahrzeug/eclass-id-905', price: 31900, mileage: 63000, daysListed: 39, source: 'mobile.de' },
      { url: 'https://autoscout24.com/de/details/eclass-id-906', price: 33400, mileage: 51000, daysListed: 55, source: 'autoscout24.com' },
    ],
  },
];

function seed(db) {
  const existing = db.prepare('SELECT COUNT(*) as count FROM vehicles').get();
  if (existing.count > 0) return;

  const insertVehicle = db.prepare(`
    INSERT INTO vehicles (url, source, make, model, year, mileage, askingPrice, fuelType, transmission, sellerName, sellerLocation)
    VALUES (@url, @source, @make, @model, @year, @mileage, @askingPrice, @fuelType, @transmission, @sellerName, @sellerLocation)
  `);
  const insertAnalysis = db.prepare(`
    INSERT INTO analyses (vehicleId, avgMarketPrice, pricePercentile, estimatedSellDays, estimatedProfit, recommendation, reasoning)
    VALUES (@vehicleId, @avgMarketPrice, @pricePercentile, @estimatedSellDays, @estimatedProfit, @recommendation, @reasoning)
  `);
  const insertComparable = db.prepare(`
    INSERT INTO comparables (analysisId, url, price, mileage, daysListed, source)
    VALUES (@analysisId, @url, @price, @mileage, @daysListed, @source)
  `);

  const doSeed = db.transaction(() => {
    for (const entry of SEED_DATA) {
      const vResult = insertVehicle.run(entry.vehicle);
      const vehicleId = vResult.lastInsertRowid;
      const aResult = insertAnalysis.run({ vehicleId, ...entry.analysis });
      const analysisId = aResult.lastInsertRowid;
      for (const comp of entry.comparables) {
        insertComparable.run({ analysisId, ...comp });
      }
    }
  });

  doSeed();
  console.log(`Seeded ${SEED_DATA.length} vehicles with analyses and comparables.`);
}

module.exports = { seed };
