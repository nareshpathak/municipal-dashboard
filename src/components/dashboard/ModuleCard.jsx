import React from 'react';

export default function ModuleCard({ title, description, icon: Icon, colorClass, bgColorClass }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-border transition-all hover:shadow-lg hover:-translate-y-1 duration-300 group flex flex-col h-full">
      <div className="flex items-start mb-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${bgColorClass}`}>
          <Icon size={24} className={colorClass} />
        </div>
        <div className="ml-4 flex-1">
          <h3 className="text-[15px] font-bold text-text-primary group-hover:text-primary transition-colors leading-tight mb-1">{title}</h3>
          <p className="text-xs text-text-secondary leading-snug">{description}</p>
        </div>
      </div>
      
      <div className="mt-auto pt-2 flex justify-end">
        <button className="text-xs font-medium text-accent-blue hover:text-primary transition-colors px-3 py-1.5 rounded hover:bg-blue-50">
          जाएँ
        </button>
      </div>
    </div>
  );
}
