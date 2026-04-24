'use client';

import { useState } from 'react';
import { pipeline } from '@/data/siteData';

export function PitchPipeline() {
  const [selected, setSelected] = useState(0);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-panel">
      <h3 className="text-xl font-semibold text-navy">Pitch Pipeline</h3>
      <div className="mt-5 flex flex-wrap gap-2">
        {pipeline.map((item, idx) => (
          <button
            key={item.step}
            onClick={() => setSelected(idx)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              idx === selected
                ? 'border-navy bg-navy text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:border-carolina'
            }`}
            type="button"
          >
            {item.step}
          </button>
        ))}
      </div>
      <div className="mt-6 rounded-xl bg-mist p-4">
        <p className="text-sm font-semibold text-slate-600">{pipeline[selected].step}</p>
        <p className="mt-1 text-sm leading-relaxed text-slate-700">{pipeline[selected].detail}</p>
      </div>
    </div>
  );
}
