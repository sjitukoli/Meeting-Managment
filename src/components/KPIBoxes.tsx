import React from 'react';
import { HelpCircle, CheckCircle, Mail, AlertTriangle, Calendar, FileText } from 'lucide-react';
import { Meeting } from '../types';

interface KPIBoxesProps {
  meetings: Meeting[];
  remainingEmails: number;
  onAdjustEmails: (adjust: number) => void;
  selectedFilter: string | null;
  onSelectFilter: (filter: string | null) => void;
}

export default function KPIBoxes({ 
  meetings, 
  remainingEmails, 
  onAdjustEmails,
  selectedFilter,
  onSelectFilter
}: KPIBoxesProps) {
  // Today's Date in YYYY-MM-DD
  const todayStr = '2026-05-21'; // Set from local metadata for absolute alignment

  // Today's Total
  const todayTotal = meetings.filter(m => m.date === todayStr).length;

  // Pending VC (Proposed)
  const pendingVC = meetings.filter(m => m.status === 'PROPOSED').length;

  // Completed
  const completedTotal = meetings.filter(m => m.status === 'COMPLETED').length;

  // Cancelled/Postponed
  const cancelledPostponedTotal = meetings.filter(
    m => m.status === 'CANCELLED' || m.status === 'POSTPONED'
  ).length;

  // Total
  const totalEntries = meetings.length;

  const kpis = [
    {
      id: 'today',
      title: 'दैनिक नियोजित बैठका',
      value: todayTotal,
      textColor: 'text-red-600',
      borderColor: 'border-t-red-500',
      subText: 'तारीख: २१ मे २०२६',
    },
    {
      id: 'pending',
      title: 'प्रस्तावित',
      value: pendingVC,
      textColor: 'text-slate-800 dark:text-slate-200',
      borderColor: 'border-t-slate-500',
      subText: 'प्रगतीपथावरील व्हीसी',
    },
    {
      id: 'completed',
      title: 'संपन्न (DONE)',
      value: completedTotal,
      textColor: 'text-emerald-600',
      borderColor: 'border-t-emerald-500',
      subText: 'यशस्वी बैठक सत्रे',
    },
    {
      id: 'cancelled_postponed',
      title: 'रद्द/पुढे ढकलल्या',
      value: cancelledPostponedTotal,
      textColor: 'text-violet-600',
      borderColor: 'border-t-violet-500',
      subText: 'बदल झालेले वेळापत्रक',
    },
    {
      id: 'total',
      title: 'एकूण नोंदी',
      value: totalEntries,
      textColor: 'text-blue-700',
      borderColor: 'border-t-blue-500',
      subText: 'एकत्रित डेटाबेस रो',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
      {kpis.map((kpi) => {
        const isSelected = selectedFilter === kpi.id;
        return (
          <div
            id={`kpi-${kpi.id}`}
            key={kpi.id}
            onClick={() => onSelectFilter(isSelected ? null : kpi.id)}
            className={`bg-white rounded-2xl p-4 shadow-sm border border-slate-100 border-t-4 ${kpi.borderColor} transition-all duration-200 hover:shadow-md cursor-pointer flex flex-col justify-between relative ${
              isSelected 
                ? 'ring-2 ring-emerald-500 bg-emerald-50/10 scale-[1.03] shadow-md border-r border-l' 
                : 'hover:scale-[1.01]'
            }`}
            title="या वर्गीकरणाशी संबंधित यादी खाली फिल्टर करण्यासाठी क्लिक करा"
          >
            <div>
              <div className="flex justify-between items-start">
                <span className="text-xs font-semibold text-slate-500 block mb-2">{kpi.title}</span>
                {isSelected && (
                  <span className="text-[9px] font-bold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-full animate-pulse">
                    सक्रिय फिल्टर
                  </span>
                )}
              </div>
              <span className={`text-4xl font-extrabold tracking-tight ${kpi.textColor}`}>
                {kpi.value}
              </span>
            </div>
            <span className="text-[10px] text-slate-400 mt-2 block">{kpi.subText}</span>
          </div>
        );
      })}

      {/* Remaining Emails: Editable Interactive KPI card matching style */}
      <div
        id="kpi-remaining-emails"
        className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 border-t-4 border-t-teal-500 transition-all duration-200 hover:shadow-md flex flex-col justify-between relative overflow-hidden"
      >
        <div>
          <span className="text-xs font-semibold text-slate-500 flex justify-between items-center mb-2">
            उर्वरित ई-मेल
            <Mail className="w-3.5 h-3.5 text-teal-400" />
          </span>
          <div className="flex items-baseline justify-between">
            <span className="text-4xl font-extrabold tracking-tight text-teal-600">
              {remainingEmails}
            </span>
            {/* Interactive adjusters for the email count */}
            <div className="flex gap-1">
              <button
                onClick={() => onAdjustEmails(-5)}
                className="px-1.5 py-0.5 text-xxs bg-slate-100 hover:bg-slate-200 text-slate-600 rounded"
                title="५ ई-मेल कमी करा"
              >
                -५
              </button>
              <button
                onClick={() => onAdjustEmails(10)}
                className="px-1.5 py-0.5 text-xxs bg-slate-100 hover:bg-slate-200 text-slate-600 rounded"
                title="१० ई-मेल जोडा"
              >
                +१०
              </button>
            </div>
          </div>
        </div>
        <span className="text-xxs text-slate-400 mt-2 block">मेलबॉक्स ताजी स्थिती</span>

        {/* Subtle decorative background envelope */}
        <div className="absolute -bottom-2 -right-2 opacity-5 pointer-events-none">
          <Mail className="w-16 h-16 text-teal-600" />
        </div>
      </div>
    </div>
  );
}
