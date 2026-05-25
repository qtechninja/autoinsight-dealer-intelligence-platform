import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, LinkIcon, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { api } from '../lib/api';
import { useToast } from '../components/ui/Toast';

const STEPS = [
  { id: 1, label: 'Scraping listing', sub: 'Extracting vehicle data from the listing page' },
  { id: 2, label: 'Fetching comparables', sub: 'Querying live market listings for same make/model' },
  { id: 3, label: 'Running price analysis', sub: 'Calculating percentile position and market spread' },
  { id: 4, label: 'Generating recommendation', sub: 'AI synthesising BUY / HOLD / PASS decision' },
];

const EXAMPLE_URLS = [
  'https://www.mobile.de/de/fahrzeug/bmw-3er-320d-touring-2024-id-123',
  'https://www.autoscout24.com/de/details/volkswagen-golf-8-gti-2023-id-456',
];

function StepItem({ step, currentStep, done }) {
  const active = currentStep === step.id;
  const complete = done || currentStep > step.id;

  return (
    <div className={`flex items-start gap-4 py-4 transition-opacity duration-300 ${!active && !complete && currentStep < step.id ? 'opacity-40' : ''}`}>
      <div className="flex-shrink-0 mt-0.5">
        {complete ? (
          <CheckCircle className="w-5 h-5 text-emerald-500" />
        ) : active ? (
          <Loader2 className="w-5 h-5 text-primary-600 animate-spin" />
        ) : (
          <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
        )}
      </div>
      <div>
        <p className={`text-sm font-medium ${complete ? 'text-emerald-700' : active ? 'text-gray-900' : 'text-gray-500'}`}>
          {step.label}
        </p>
        <p className="text-xs text-gray-400 mt-0.5">{step.sub}</p>
      </div>
    </div>
  );
}

export default function AnalyzePage() {
  const [url, setUrl] = useState('');
  const [urlError, setUrlError] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [error, setError] = useState(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  const validate = (val) => {
    if (!val.trim()) return 'Please enter a listing URL';
    if (!val.includes('mobile.de') && !val.includes('autoscout24')) {
      return 'URL must be from mobile.de or autoscout24.com';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate(url);
    if (err) { setUrlError(err); return; }
    setUrlError('');
    setError(null);
    setAnalyzing(true);

    // Simulate step-by-step progress
    const delay = (ms) => new Promise(r => setTimeout(r, ms));
    setCurrentStep(1);
    await delay(900);
    setCurrentStep(2);
    await delay(800);
    setCurrentStep(3);
    await delay(700);
    setCurrentStep(4);

    try {
      const res = await api.post('/analyze', { url: url.trim() });
      toast('Analysis complete — vehicle report ready');
      navigate(`/vehicles/${res.data.vehicle.id}`);
    } catch (err) {
      setError(err.message || 'Analysis failed. Please try again.');
      setAnalyzing(false);
      setCurrentStep(0);
    }
  };

  const handleUrlChange = (val) => {
    setUrl(val);
    if (urlError) setUrlError(validate(val));
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analyze Vehicle</h1>
        <p className="text-sm text-gray-500 mt-1">
          Paste a mobile.de or AutoScout24 listing URL to get an AI-powered BUY / HOLD / PASS recommendation.
        </p>
      </div>

      {/* Form */}
      <div className="card card-body">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Listing URL
            </label>
            <div className="relative">
              <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="url"
                value={url}
                onChange={e => handleUrlChange(e.target.value)}
                placeholder="https://www.mobile.de/de/fahrzeug/..."
                disabled={analyzing}
                className={`input-field pl-9 ${urlError ? 'border-red-400 focus:ring-red-400 focus:border-red-400' : ''}`}
              />
            </div>
            {urlError && (
              <p className="flex items-center gap-1.5 mt-1.5 text-xs text-red-600">
                <AlertCircle className="w-3.5 h-3.5" /> {urlError}
              </p>
            )}
            <p className="text-xs text-gray-400 mt-1.5">
              Supported: mobile.de · autoscout24.com
            </p>
          </div>

          {!analyzing && (
            <div>
              <p className="text-xs font-medium text-gray-500 mb-2">Try an example:</p>
              <div className="space-y-1.5">
                {EXAMPLE_URLS.map(ex => (
                  <button
                    key={ex}
                    type="button"
                    onClick={() => { setUrl(ex); setUrlError(''); }}
                    className="block w-full text-left text-xs text-primary-600 hover:text-primary-700 hover:underline truncate transition-colors"
                  >
                    {ex}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={analyzing}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            {analyzing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                Analyze Listing
              </>
            )}
          </button>
        </form>
      </div>

      {/* Progress */}
      {analyzing && (
        <div className="card card-body">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">Analysis in progress</h3>
          <div className="divide-y divide-gray-50">
            {STEPS.map(step => (
              <StepItem key={step.id} step={step} currentStep={currentStep} />
            ))}
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-red-800">Analysis failed</p>
            <p className="text-xs text-red-600 mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {/* How it works */}
      {!analyzing && (
        <div className="card card-body bg-gray-50 border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">How it works</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { n: '1', title: 'Scrape listing', body: 'Playwright extracts make, model, year, mileage, price and seller details.' },
              { n: '2', title: 'Market comparison', body: 'Live listings for the same model and year range are fetched and priced.' },
              { n: '3', title: 'Sell-time estimate', body: 'ML model predicts days-to-sell based on price gap and demand signals.' },
              { n: '4', title: 'AI recommendation', body: 'LLM synthesises all signals into a structured BUY / HOLD / PASS decision.' },
            ].map(({ n, title, body }) => (
              <div key={n} className="flex gap-3">
                <div className="w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                  {n}
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-700">{title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
