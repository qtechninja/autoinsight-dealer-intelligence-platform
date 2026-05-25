# MVP Plan: AutoInsight — Dealer Intelligence Platform

## Description
A Next.js + FastAPI demo that scrapes a vehicle listing URL, compares it against similar live listings, and delivers an AI-powered BUY/HOLD/PASS recommendation with market pricing and sell-time estimates.

## Tech Stack
- **frontend**: Next.js 14 + TailwindCSS
- **backend**: Python FastAPI
- **database**: PostgreSQL
- **scraping**: Playwright

## Features
1. Vehicle Link Scraper — paste a mobile.de or AutoScout24 URL; Playwright extracts make, model, year, mileage, price, and seller details automatically
2. Market Comparables Engine — queries live listings for the same model/year range and returns price distribution, median, and percentile position
3. Sell-Time Predictor — estimates days-to-sell based on price gap vs. market median and historical demand signal (mock ML model for MVP)
4. BUY / HOLD / PASS Decision Engine — LLM synthesizes price position, sell-time, and margin potential into a structured recommendation with reasoning
5. Dealer Dashboard — table of all analyzed vehicles with recommendation badges, profit estimate, and one-click re-analysis

## Pages
- Dashboard
- Analyze Vehicle
- Vehicle Report

## API Endpoints
- POST /api/analyze — accepts listing URL, triggers scrape + comparison + AI recommendation, returns full report
- GET /api/vehicles — list all previously analyzed vehicles with summary fields
- GET /api/vehicles/{id} — full analysis report for a single vehicle
- GET /api/vehicles/{id}/comparables — comparable listings used in the analysis

## Data Models
### Vehicle
Fields: id, url, source, make, model, year, mileage, askingPrice, fuelType, transmission, createdAt

### Analysis
Fields: id, vehicleId, avgMarketPrice, pricePercentile, estimatedSellDays, estimatedProfit, recommendation, reasoning, analyzedAt

### Comparable
Fields: id, analysisId, url, price, mileage, daysListed, source
