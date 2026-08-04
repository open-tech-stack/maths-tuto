import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  sub: string;
  icon: LucideIcon;
  colorClass: string;
  iconClass: string;
}

export default function StatCard({ title, value, sub, icon: Icon, colorClass, iconClass }: StatCardProps) {
  return (
    <div className={`p-6 rounded-2xl backdrop-blur-sm border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 ${colorClass}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">{title}</p>
          <p className="text-3xl font-extrabold text-[#1E293B] dark:text-white">{value}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{sub}</p>
        </div>
        <div className={`p-3 rounded-2xl bg-white/40 dark:bg-white/10 backdrop-blur-sm ${iconClass}`}>
          <Icon size={28} />
        </div>
      </div>
    </div>
  );
}