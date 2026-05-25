import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TrendingUp, Car, Clock, DollarSign, Search, RefreshCw, Trash2, ExternalLink, ChevronRight } from 'lucide-react';
import { api } from '../lib/api';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';
import { PageLoader, SkeletonRow } from '../components/ui/Loading';
import { useToast } from '../components/ui/Toast';

function StatCard({ label, value, sub, icon: Icon, color }) {
  return (
    <div className="card card-body">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-1">{label}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
        </div>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
    </div>
  );
}

function RecommendationDot({ rec }) {
  const colors = { BUY: 'bg-emerald-500', HOLD: 'bg-amber-500', PASS: 'bg-red-500' };
  return <span className={`inline-block w-2 h-2 rounded-full ${colors[rec] || 'bg-gray-400'} mr-1.5`} />;
}

export default function DashboardPage() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const { toast } = useToast();
  const navigate = useNavigate();

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    api.get('/vehicles')
      .then(res => setVehicles(res.data || []))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!confirm('Remove this vehicle from the dashboard?')) return;
    setDeletingId(id);
    try {
      await api.delete(`/vehicles/${id}`);
      setVehicles(prev => prev.filter(v => v.id !== id));
      toast('Vehicle removed successfully');
    } catch {
      toast('Failed to remove vehicle', 'error');
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = filter === 'ALL' ? vehicles : vehicles.filter(v => v.recommendation === filter);

  const stats = {
    total: vehicles.length,
    buy: vehicles.filter(v => v.recommendation === 'BUY').length,
    avgProfit: vehicles.length
      ? Math.round(vehicles.filter(v => v.estimatedProfit > 0).reduce((s, v) => s + (v.estimatedProfit || 0), 0) / Math.max(1, vehicles.filter(v => v.estimatedProfit > 0).length))
      : 0,
    avgSellDays: vehicles.length
      ? Math.round(vehicles.reduce((s, v) => s + (v.estimatedSellDays || 0), 0) / vehicles.length)
      : 0,
  };

  if (loading) return <PageLoader />;

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <p className="text-red-600 text-sm">{error}</p>
        <button onClick={load} className="btn-secondary flex items-center gap-2">
          <RefreshCw className="w-4 h-4" /> Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dealer Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">AI-powered vehicle acquisition intelligence</p>
        </div>
        <Link to="/analyze" className="btn-primary flex items-center gap-2">
          <Search className="w-4 h-4" />
          <span>Analyze Vehicle</span>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Vehicles Analyzed" value={stats.total} sub="all time" icon={Car} color="bg-primary-600" />
        <StatCard label="BUY Signals" value={stats.buy} sub={`of ${stats.total} total`} icon={TrendingUp} color="bg-emerald-500" />
        <StatCard label="Avg Est. Profit" value={stats.avgProfit > 0 ? `€${stats.avgProfit.toLocaleString('de-DE')}` : '—'} sub="per BUY vehicle" icon={DollarSign} color="bg-amber-500" />
        <StatCard label="Avg Days to Sell" value={stats.avgSellDays || '—'} sub="estimated" icon={Clock} color="bg-violet-500" />
      </div>

      {/* Vehicles Table */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">Analyzed Vehicles</h2>
          <div className="flex gap-1.5">
            {['ALL', 'BUY', 'HOLD', 'PASS'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  filter === f
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={Car}
            title={filter === 'ALL' ? 'No vehicles analyzed yet' : `No ${filter} vehicles`}
            description={filter === 'ALL' ? 'Paste a mobile.de or AutoScout24 URL to get your first AI recommendation.' : `No vehicles with ${filter} status match the current filter.`}
            action={filter === 'ALL' ? { label: 'Analyze First Vehicle', href: '/analyze' } : { label: 'Show All', onClick: () => setFilter('ALL') }}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-6 py-3">Vehicle</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3 hidden md:table-cell">Year / Mileage</th>
                  <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">Ask Price</th>
                  <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3 hidden lg:table-cell">Est. Profit</th>
                  <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3 hidden lg:table-cell">Sell Days</th>
                  <th className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">Signal</th>
                  <th className="px-6 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(v => (
                  <tr
                    key={v.id}
                    onClick={() => navigate(`/vehicles/${v.id}`)}
                    className="hover:bg-gray-50 cursor-pointer transition-colors duration-100 group"
                  >
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{v.make} {v.model}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{v.source}</div>
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell text-gray-600">
                      {v.year} · {v.mileage?.toLocaleString('de-DE')} km
                    </td>
                    <td className="px-4 py-4 text-right font-medium text-gray-900">
                      €{v.askingPrice?.toLocaleString('de-DE')}
                    </td>
                    <td className="px-4 py-4 text-right hidden lg:table-cell">
                      {v.estimatedProfit != null ? (
                        <span className={v.estimatedProfit >= 0 ? 'text-emerald-600 font-medium' : 'text-red-500 font-medium'}>
                          {v.estimatedProfit >= 0 ? '+' : ''}€{v.estimatedProfit?.toLocaleString('de-DE')}
                        </span>
                      ) : <span className="text-gray-400">—</span>}
                    </td>
                    <td className="px-4 py-4 text-right text-gray-600 hidden lg:table-cell">
                      {v.estimatedSellDays ? `${v.estimatedSellDays}d` : '—'}
                    </td>
                    <td className="px-4 py-4 text-center">
                      {v.recommendation ? (
                        <Badge variant={v.recommendation}>
                          <RecommendationDot rec={v.recommendation} />
                          {v.recommendation}
                        </Badge>
                      ) : (
                        <span className="text-gray-400 text-xs">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={(e) => handleDelete(e, v.id)}
                          disabled={deletingId === v.id}
                          className="p-1.5 text-gray-400 hover:text-red-500 rounded transition-colors"
                          title="Remove"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
