import { useState, useEffect, useCallback } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, ExternalLink, RefreshCw, Trash2, TrendingUp, TrendingDown,
  Car, Clock, DollarSign, BarChart2, AlertCircle, CheckCircle, MinusCircle,
} from 'lucide-react';
import { api } from '../lib/api';
import Badge from '../components/ui/Badge';
import { PageLoader, CardSkeleton } from '../components/ui/Loading';
import { useToast } from '../components/ui/Toast';

function PricePercentileBar({ percentile }) {
  const pct = Math.max(0, Math.min(100, percentile));
  const color = pct <= 25 ? 'bg-emerald-500' : pct <= 55 ? 'bg-amber-500' : 'bg-red-500';

  return (
    <div>
      <div className="flex justify-between text-xs text-gray-500 mb-1.5">
        <span>Cheapest</span>
        <span className="font-medium text-gray-700">{Math.round(pct)}th percentile</span>
        <span>Most expensive</span>
      </div>
      <div className="h-3 bg-gray-100 rounded-full relative overflow-hidden">
        <div className="h-full bg-gray-200 rounded-full" />
        <div
          className="absolute top-0 left-0 h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, background: 'linear-gradient(to right, #10b981, #f59e0b, #ef4444)' }}
        />
        <div
          className="absolute top-0 h-full w-0.5 bg-gray-900 rounded-full"
          style={{ left: `${pct}%` }}
        />
      </div>
      <p className="text-xs text-gray-400 mt-1">
        {pct <= 25 ? 'Priced well below market — strong acquisition signal' :
         pct <= 55 ? 'Priced near market median — limited margin opportunity' :
         'Priced above market — limited resale upside at this ask'}
      </p>
    </div>
  );
}

function RecommendationIcon({ rec }) {
  if (rec === 'BUY') return <CheckCircle className="w-6 h-6 text-emerald-500" />;
  if (rec === 'HOLD') return <MinusCircle className="w-6 h-6 text-amber-500" />;
  return <AlertCircle className="w-6 h-6 text-red-500" />;
}

function ReAnalyzeButton({ vehicle, onComplete }) {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handle = async () => {
    setLoading(true);
    try {
      await api.post('/analyze', { url: vehicle.url });
      toast('Re-analysis complete');
      onComplete();
    } catch {
      toast('Re-analysis failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={handle} disabled={loading} className="btn-secondary flex items-center gap-2">
      <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
      {loading ? 'Analyzing...' : 'Re-analyze'}
    </button>
  );
}

export default function VehicleReportPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [vehicle, setVehicle] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [comparables, setComparables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      api.get(`/vehicles/${id}`),
      api.get(`/vehicles/${id}/comparables`),
    ])
      .then(([vRes, cRes]) => {
        setVehicle(vRes.data);
        setAnalysis(vRes.data.analysis || null);
        setComparables(cRes.data || []);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => { load(); }, [load]);

  const handleDelete = async () => {
    if (!confirm('Delete this vehicle and its analysis? This cannot be undone.')) return;
    setDeleting(true);
    try {
      await api.delete(`/vehicles/${id}`);
      toast('Vehicle deleted');
      navigate('/');
    } catch {
      toast('Failed to delete vehicle', 'error');
      setDeleting(false);
    }
  };

  if (loading) return <PageLoader />;

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <AlertCircle className="w-10 h-10 text-red-400" />
        <p className="text-sm text-gray-600">{error}</p>
        <div className="flex gap-3">
          <button onClick={load} className="btn-secondary flex items-center gap-2">
            <RefreshCw className="w-4 h-4" /> Retry
          </button>
          <Link to="/" className="btn-primary flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Dashboard
          </Link>
        </div>
      </div>
    );
  }

  if (!vehicle) return null;

  const priceVsMarket = analysis
    ? Math.round(((vehicle.askingPrice - analysis.avgMarketPrice) / analysis.avgMarketPrice) * 100)
    : null;

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Breadcrumb + actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
        <div className="flex items-center gap-2">
          <a href={vehicle.url} target="_blank" rel="noopener noreferrer" className="btn-secondary flex items-center gap-2">
            <ExternalLink className="w-4 h-4" /> View Listing
          </a>
          {vehicle && <ReAnalyzeButton vehicle={vehicle} onComplete={load} />}
          <button onClick={handleDelete} disabled={deleting} className="btn-danger flex items-center gap-2">
            <Trash2 className="w-4 h-4" />
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>

      {/* Vehicle header */}
      <div className="card card-body">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Car className="w-5 h-5 text-gray-500" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">{vehicle.make} {vehicle.model}</h1>
                <p className="text-sm text-gray-500">{vehicle.year} · {vehicle.source}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600 mt-3">
              <span><span className="text-gray-400">Mileage:</span> {vehicle.mileage?.toLocaleString('de-DE')} km</span>
              <span><span className="text-gray-400">Fuel:</span> {vehicle.fuelType}</span>
              <span><span className="text-gray-400">Gearbox:</span> {vehicle.transmission}</span>
              {vehicle.sellerName && <span><span className="text-gray-400">Seller:</span> {vehicle.sellerName}</span>}
              {vehicle.sellerLocation && <span><span className="text-gray-400">Location:</span> {vehicle.sellerLocation}</span>}
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Asking Price</p>
            <p className="text-3xl font-bold text-gray-900">€{vehicle.askingPrice?.toLocaleString('de-DE')}</p>
            {analysis && (
              <p className={`text-sm font-medium mt-1 ${priceVsMarket < 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                {priceVsMarket > 0 ? '+' : ''}{priceVsMarket}% vs market
              </p>
            )}
          </div>
        </div>
      </div>

      {analysis ? (
        <>
          {/* Key metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                label: 'Market Median',
                value: `€${Math.round(analysis.avgMarketPrice).toLocaleString('de-DE')}`,
                icon: BarChart2,
                color: 'bg-primary-100 text-primary-600',
              },
              {
                label: 'Est. Profit',
                value: analysis.estimatedProfit >= 0
                  ? `+€${analysis.estimatedProfit.toLocaleString('de-DE')}`
                  : `-€${Math.abs(analysis.estimatedProfit).toLocaleString('de-DE')}`,
                icon: DollarSign,
                color: analysis.estimatedProfit >= 0 ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-500',
              },
              {
                label: 'Est. Days to Sell',
                value: `${analysis.estimatedSellDays} days`,
                icon: Clock,
                color: 'bg-amber-100 text-amber-600',
              },
              {
                label: 'Comparables',
                value: comparables.length,
                icon: Car,
                color: 'bg-violet-100 text-violet-600',
              },
            ].map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="card card-body">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">{label}</p>
                    <p className="text-lg font-bold text-gray-900">{value}</p>
                  </div>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recommendation */}
          <div className={`card card-body border-2 ${
            analysis.recommendation === 'BUY' ? 'border-emerald-200 bg-emerald-50/30' :
            analysis.recommendation === 'HOLD' ? 'border-amber-200 bg-amber-50/30' :
            'border-red-200 bg-red-50/30'
          }`}>
            <div className="flex items-start gap-4">
              <RecommendationIcon rec={analysis.recommendation} />
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h2 className="text-base font-semibold text-gray-900">AI Recommendation</h2>
                  <Badge variant={analysis.recommendation}>{analysis.recommendation}</Badge>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">{analysis.reasoning}</p>
                <p className="text-xs text-gray-400 mt-3">
                  Analyzed {new Date(analysis.analyzedAt).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          </div>

          {/* Price Percentile */}
          <div className="card card-body">
            <h2 className="text-base font-semibold text-gray-900 mb-4">Market Position</h2>
            <PricePercentileBar percentile={analysis.pricePercentile} />
          </div>

          {/* Comparables */}
          {comparables.length > 0 && (
            <div className="card">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="text-base font-semibold text-gray-900">
                  Comparable Listings <span className="text-gray-400 font-normal text-sm ml-1">({comparables.length})</span>
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-6 py-3">Source</th>
                      <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">Price</th>
                      <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3 hidden sm:table-cell">Mileage</th>
                      <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3 hidden md:table-cell">Days Listed</th>
                      <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">vs. This</th>
                      <th className="px-6 py-3" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {comparables.map(comp => {
                      const diff = Math.round(((comp.price - vehicle.askingPrice) / vehicle.askingPrice) * 100);
                      return (
                        <tr key={comp.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-3.5 text-gray-600 text-xs">{comp.source}</td>
                          <td className="px-4 py-3.5 text-right font-medium text-gray-900">
                            €{comp.price.toLocaleString('de-DE')}
                          </td>
                          <td className="px-4 py-3.5 text-right text-gray-500 hidden sm:table-cell">
                            {comp.mileage.toLocaleString('de-DE')} km
                          </td>
                          <td className="px-4 py-3.5 text-right text-gray-500 hidden md:table-cell">
                            {comp.daysListed}d
                          </td>
                          <td className="px-4 py-3.5 text-right">
                            <span className={`text-xs font-medium flex items-center justify-end gap-1 ${diff > 0 ? 'text-emerald-600' : diff < 0 ? 'text-red-500' : 'text-gray-500'}`}>
                              {diff > 0 ? <TrendingUp className="w-3 h-3" /> : diff < 0 ? <TrendingDown className="w-3 h-3" /> : null}
                              {diff > 0 ? '+' : ''}{diff}%
                            </span>
                          </td>
                          <td className="px-6 py-3.5">
                            <a
                              href={comp.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-gray-400 hover:text-primary-600 transition-colors"
                              onClick={e => e.stopPropagation()}
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="card card-body flex flex-col items-center py-12 gap-4">
          <AlertCircle className="w-10 h-10 text-amber-400" />
          <p className="text-sm text-gray-600">No analysis available for this vehicle.</p>
          <ReAnalyzeButton vehicle={vehicle} onComplete={load} />
        </div>
      )}
    </div>
  );
}
