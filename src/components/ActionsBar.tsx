import React from 'react';
import {
  Plus,
  BookOpen,
  Calendar,
  Printer,
  Hourglass,
  Monitor,
  Share2,
  Settings,
  FileCode
} from 'lucide-react';
import { IdentityType } from '../types';

interface ActionsBarProps {
  onNewEntry: () => void;
  onOpenInfo: () => void;
  onOpenAvailability: () => void;
  onOpenEmptySlots: () => void;
  onTogglePresentation: () => void;
  isPresentationMode: boolean;
  onOpenTemplates: () => void;
  activeIdentity: IdentityType;
}

export default function ActionsBar({
  onNewEntry,
  onOpenInfo,
  onOpenAvailability,
  onOpenEmptySlots,
  onTogglePresentation,
  isPresentationMode,
  onOpenTemplates,
  activeIdentity
}: ActionsBarProps) {
  const rawActions = [
    {
      id: 'print',
      label: 'दैनंदिनी छपाई (Print Daily Diary)',
      color: 'bg-gradient-to-r from-amber-600 via-amber-700 to-orange-700 hover:from-amber-700 hover:to-orange-800 text-white font-extrabold shadow-[0_4px_12px_rgba(217,119,6,0.3)] border border-amber-500/30 scale-102',
      icon: Printer,
      onClick: () => window.print(),
    },
    {
      id: 'new_entry',
      label: 'नवीन नोंदणी',
      color: 'bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white',
      icon: Plus,
      onClick: onNewEntry,
    },
    {
      id: 'deploy_templates',
      label: 'प्रणाली कोड व टेम्पलेट्स (Templates)',
      color: 'bg-[#0d2a75] hover:bg-blue-800 border border-blue-900 text-[#facc15] font-black',
      icon: FileCode,
      onClick: onOpenTemplates,
    },
    {
      id: 'info_db',
      label: 'माहितीकोष',
      color: 'bg-emerald-700 hover:bg-emerald-800 active:bg-emerald-900 text-white',
      icon: BookOpen,
      onClick: onOpenInfo,
    },
    {
      id: 'availability',
      label: 'वेळ उपलब्धता',
      color: 'bg-[#1e293b] text-slate-200 border border-slate-700 hover:bg-slate-800 hover:text-white',
      icon: Calendar,
      onClick: onOpenAvailability,
    },
    {
      id: 'empty_slots',
      label: 'रिकामे स्लॉट्स',
      color: 'bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white',
      icon: Hourglass,
      onClick: onOpenEmptySlots,
    },
    {
      id: 'presentation',
      label: isPresentationMode ? 'थीम पूर्ववत करा' : 'प्रेझेंटेशन मोड',
      color: isPresentationMode
        ? 'bg-red-600 hover:bg-red-700 text-white'
        : 'bg-slate-700 hover:bg-slate-800 text-white',
      icon: Monitor,
      onClick: onTogglePresentation,
    }
  ];

  // If Guest, omit "new_entry"
  const actions = activeIdentity === 'GUEST'
    ? rawActions.filter((act) => act.id !== 'new_entry')
    : rawActions;

  return (
    <div className="flex flex-wrap items-center gap-3 mb-6">
      {actions.map((act) => {
        const IconComponent = act.icon;
        return (
          <button
            key={act.id}
            id={`action-${act.id}`}
            onClick={act.onClick}
            className={`px-4 py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer hover:shadow md:w-auto w-full ${act.color}`}
          >
            {act.id === 'print' ? (
              <svg viewBox="0 0 100 100" className="w-5 h-5 text-amber-300 fill-current shrink-0 animate-pulse">
                <path d="M50 15 C35 15, 30 35, 30 50 C30 70, 42 85, 50 85 C58 85, 70 70, 70 50 C70 35, 65 15, 50 15 Z" fill="currentColor" opacity="0.2" />
                <path d="M50 10 L50 90 M40 90 L60 90" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                <circle cx="50" cy="30" r="14" fill="currentColor" />
                <circle cx="50" cy="30" r="5" fill="#d97706" />
                <path d="M40 45 L60 45 M38 58 L62 58 M42 70 L58 70" stroke="currentColor" strokeWidth="4" />
                <circle cx="50" cy="85" r="5" fill="#f59e0b" />
              </svg>
            ) : (
              <IconComponent className="w-4 h-4" />
            )}
            <span>{act.label}</span>
          </button>
        );
      })}
    </div>
  );
}
