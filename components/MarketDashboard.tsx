'use client';

import { useState } from 'react';
import { marketDashboard } from '@/data/siteData';

export function MarketDashboard() {
  const [activeTicker, setActiveTicker] = useState(marketDashboard[0].ticker);

  const active = marketDashboard.find((item) => item.ticker === activeTicker) ?? marketDashboard[0];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-panel">
      <div className="mb-6 flex items-end justify-between">
        <h3 className="text-xl font-semibold text-navy">Market Dashboard</h3>
        <p className="text-sm text-slate-500">Simulated training data</p>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {marketDashboard.map((item) => (
          <button
            key={item.ticker}
            type="button"
            onMouseEnter={() => setActiveTicker(item.ticker)}
            onFocus={() => setActiveTicker(item.ticker)}
            onClick={() => setActiveTicker(item.ticker)}
            className={`rounded-xl border p-4 text-left transition ${
              activeTicker === item.ticker
                ? 'border-carolina bg-mist'
                : 'border-slate-200 bg-white hover:border-carolina/60 hover:bg-slate-50'
            }`}
          >
            <p className="text-sm text-slate-500">{item.ticker}</p>
            <div className="mt-1 flex items-center justify-between">
              <p className="text-lg font-semibold text-navy">{item.value}</p>
              <span className="text-sm font-medium text-slate-700">{item.move}</span>
            </div>
          </button>
        ))}
      </div>
      <div className="mt-6 rounded-xl bg-navy p-4 text-sm text-slate-100">
        <p className="font-semibold text-carolina">Why it matters</p>
        <p className="mt-2 leading-relaxed">{active.explanation}</p>
      </div>
    </div>
  );
}
