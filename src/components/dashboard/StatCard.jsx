import React from 'react';
import clsx from 'clsx';

export default function StatCard({ title, value, subtitle, icon: Icon, colorClass, bgColorClass, valuePrefix = '' }) {
  return (
    <div className="bg-white rounded-xl p-4 flex items-center shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-border transition-all hover:shadow-md hover:-translate-y-1 duration-300">
      <div className={clsx("w-14 h-14 rounded-lg flex items-center justify-center mr-4 shrink-0", bgColorClass)}>
        <Icon size={28} className={colorClass} />
      </div>
      <div className="flex-1 overflow-hidden">
        <h3 className="text-sm font-medium text-text-primary mb-1 truncate">{title}</h3>
        <div className="flex items-baseline">
          {valuePrefix && <span className="text-lg font-bold text-text-primary mr-1">{valuePrefix}</span>}
          <p className="text-2xl font-bold text-text-primary truncate">{value}</p>
        </div>
        <p className="text-xs text-text-secondary mt-1 truncate">{subtitle}</p>
      </div>
    </div>
  );
}
