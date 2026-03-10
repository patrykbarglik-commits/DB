import React, { useMemo, useState } from 'react';
import {
  Trophy,
  TrendingUp,
  Package,
  Wallet,
  Search,
  Filter,
  Download,
  CalendarRange,
} from 'lucide-react';

const SALES_DATA = [
  { id: 'p1', name: 'Smartwatch Pulse X', category: 'Elektronika', units: 245, revenue: 61250, returns: 7, trend: 14 },
  { id: 'p2', name: 'Słuchawki Wave Pro', category: 'Elektronika', units: 312, revenue: 46800, returns: 12, trend: 9 },
  { id: 'p3', name: 'Buty biegowe AeroRun', category: 'Sport', units: 198, revenue: 59400, returns: 5, trend: 21 },
  { id: 'p4', name: 'Bidon termo Active 1L', category: 'Sport', units: 410, revenue: 20500, returns: 9, trend: 5 },
  { id: 'p5', name: 'Bluza Urban Flex', category: 'Moda', units: 267, revenue: 40050, returns: 14, trend: 11 },
  { id: 'p6', name: 'Plecak City Lite', category: 'Moda', units: 158, revenue: 31600, returns: 4, trend: 7 },
  { id: 'p7', name: 'Ekspres Mini Barista', category: 'Dom', units: 103, revenue: 77250, returns: 3, trend: 18 },
  { id: 'p8', name: 'Organizer biurkowy Zen', category: 'Dom', units: 286, revenue: 17160, returns: 6, trend: 4 },
];

const WEEKLY_REVENUE = [38000, 45200, 48950, 51600];

const formatCurrency = (value) =>
  new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN', maximumFractionDigits: 0 }).format(value);

const formatInt = (value) => new Intl.NumberFormat('pl-PL').format(value);

const exportToCSV = (rows) => {
  const headers = ['Produkt', 'Kategoria', 'Sprzedane szt.', 'Przychód', 'Zwroty', 'Trend m/m %'];
  const lines = rows.map((row) => [row.name, row.category, row.units, row.revenue, row.returns, row.trend].join(','));
  const csv = [headers.join(','), ...lines].join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', 'statystyki-sprzedazy-ostatni-miesiac.csv');
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export default function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Wszystkie');
  const [metric, setMetric] = useState('revenue');

  const categories = useMemo(
    () => ['Wszystkie', ...new Set(SALES_DATA.map((item) => item.category))],
    []
  );

  const filteredData = useMemo(() => {
    return SALES_DATA.filter((item) => {
      const matchCategory = category === 'Wszystkie' || item.category === category;
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [search, category]);

  const totals = useMemo(() => {
    const revenue = filteredData.reduce((sum, item) => sum + item.revenue, 0);
    const units = filteredData.reduce((sum, item) => sum + item.units, 0);
    const returns = filteredData.reduce((sum, item) => sum + item.returns, 0);
    const avgBasket = units ? revenue / units : 0;
    return { revenue, units, returns, avgBasket };
  }, [filteredData]);

  const topProducts = useMemo(
    () => [...filteredData].sort((a, b) => b.revenue - a.revenue).slice(0, 3),
    [filteredData]
  );

  const sortedData = useMemo(
    () => [...filteredData].sort((a, b) => b[metric] - a[metric]),
    [filteredData, metric]
  );

  const maxMetric = sortedData[0]?.[metric] ?? 1;
  const weekMax = Math.max(...WEEKLY_REVENUE);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-5 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400 flex items-center gap-2">
              <CalendarRange size={16} /> Ostatni miesiąc
            </p>
            <h1 className="text-3xl font-bold mt-1">Dashboard sprzedaży produktów</h1>
            <p className="text-slate-300 mt-2">Wizualna analiza wyników, top produktów i trendów sprzedażowych.</p>
          </div>
          <button
            onClick={() => exportToCSV(filteredData)}
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-4 py-2 rounded-xl flex items-center gap-2 w-fit"
          >
            <Download size={16} /> Eksport CSV
          </button>
        </header>

        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={<Wallet size={18} />} label="Przychód" value={formatCurrency(totals.revenue)} />
          <StatCard icon={<Package size={18} />} label="Sprzedane sztuki" value={formatInt(totals.units)} />
          <StatCard icon={<TrendingUp size={18} />} label="Śr. wartość sztuki" value={formatCurrency(totals.avgBasket)} />
          <StatCard icon={<Filter size={18} />} label="Zwroty" value={formatInt(totals.returns)} />
        </section>

        <section className="grid lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 bg-slate-900 rounded-2xl p-5 border border-slate-800">
            <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between mb-5">
              <h2 className="text-xl font-semibold">Ranking produktów</h2>
              <div className="flex flex-wrap gap-2">
                <div className="relative">
                  <Search size={14} className="absolute left-2 top-2.5 text-slate-400" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Szukaj produktu"
                    className="bg-slate-950 border border-slate-700 rounded-lg pl-7 pr-3 py-2 text-sm"
                  />
                </div>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm"
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <select
                  value={metric}
                  onChange={(e) => setMetric(e.target.value)}
                  className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm"
                >
                  <option value="revenue">Sortuj: Przychód</option>
                  <option value="units">Sortuj: Sztuki</option>
                  <option value="trend">Sortuj: Trend m/m</option>
                </select>
              </div>
            </div>

            <div className="space-y-3">
              {sortedData.map((item) => (
                <div key={item.id} className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="flex justify-between items-center mb-2">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-xs text-slate-400">{item.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{formatCurrency(item.revenue)}</p>
                      <p className="text-xs text-emerald-400">+{item.trend}% m/m</p>
                    </div>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400"
                      style={{ width: `${(item[metric] / maxMetric) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
              {sortedData.length === 0 && <p className="text-slate-400">Brak wyników dla wybranych filtrów.</p>}
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Trophy size={18} className="text-amber-400" /> Top 3 produkty
              </h2>
              <div className="space-y-3">
                {topProducts.map((item, index) => (
                  <div key={item.id} className="bg-slate-950 rounded-xl p-3 border border-slate-800">
                    <p className="text-xs text-amber-400 font-semibold">#{index + 1} bestseller</p>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-slate-300 mt-1">{formatCurrency(item.revenue)} • {formatInt(item.units)} szt.</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800">
              <h2 className="text-xl font-semibold mb-4">Trend tygodniowy przychodu</h2>
              <div className="flex items-end h-40 gap-3">
                {WEEKLY_REVENUE.map((value, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full rounded-t-lg bg-cyan-500/80"
                      style={{ height: `${(value / weekMax) * 100}%` }}
                    />
                    <p className="text-xs text-slate-400">T{index + 1}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <article className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
      <div className="flex items-center gap-2 text-slate-400 text-sm">
        {icon}
        <span>{label}</span>
      </div>
      <p className="text-2xl font-bold mt-3">{value}</p>
    </article>
  );
}
