import React, { useState } from 'react';
import { X, Calendar, Clock, CheckCircle, AlertCircle, Sparkles, User, AlertTriangle } from 'lucide-react';
import { Meeting } from '../types';

interface AvailabilityModalProps {
  meetings: Meeting[];
  onClose: () => void;
  mode: 'availability' | 'empty_slots';
}

export default function AvailabilityModal({ meetings, onClose, mode }: AvailabilityModalProps) {
  const [selectedDate, setSelectedDate] = useState('2026-05-21');

  // Let's create an hourly representation from 10:00 AM (10:00) to 06:00 PM (18:00)
  const hourSlots = [
    { time: '10:00', label: '10:00 AM - 11:00 AM' },
    { time: '11:00', label: '11:00 AM - 12:00 PM' },
    { time: '12:00', label: '12:00 PM - 01:00 PM' },
    { time: '13:00', label: '01:00 PM - 02:00 PM' },
    { time: '14:00', label: '02:00 PM - 03:00 PM' },
    { time: '15:00', label: '03:00 PM - 04:00 PM' },
    { time: '16:00', label: '04:00 PM - 05:00 PM' },
    { time: '17:00', label: '05:00 PM - 06:00 PM' },
  ];

  // Helper to find a meeting occurring in a given hour slot on the selected date
  const getMeetingForSlot = (slotTime: string) => {
    return meetings.find((m) => {
      if (m.date !== selectedDate) return false;
      if (m.status === 'CANCELLED') return false; // Cancelled slots are available!
      
      const [sh, sm] = m.startTime.split(':').map(Number);
      const [eh, em] = m.endTime.split(':').map(Number);
      const [sloth, slotm] = slotTime.split(':').map(Number);

      const mStartVal = sh * 60 + sm;
      const mEndVal = eh * 60 + em;
      const slotVal = sloth * 60 + slotm;

      // Check if slot falls within meeting duration (approx check)
      return slotVal >= mStartVal && slotVal < mEndVal;
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs font-sans">
      <div className="relative bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Banner with conditional modes colors */}
        <div
          className={`py-4 px-6 flex items-center justify-between text-white shrink-0 ${
            mode === 'availability' ? 'bg-amber-550 bg-amber-600' : 'bg-teal-605 bg-teal-600'
          }`}
        >
          <div>
            <h3 className="text-base font-bold flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-300" />
              {mode === 'availability' ? 'दैनिक वेळ उपलब्धता तक्ता (Daily Timeline Planner)' : 'रिकामे टाईम स्लॉट्स दर्शक (Empty Slots Finder)'}
            </h3>
            <p className="text-[11px] opacity-90 mt-0.5">
              साहेबांच्या दैनिक वेळापत्रकाची रिअल-टाइम स्थिती
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 px-2.5 bg-black/20 hover:bg-black/35 rounded-lg text-white font-semibold transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Date Filter selector */}
        <div className="p-4 bg-slate-50 border-b border-slate-100 shrink-0 flex items-center gap-3">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider shrink-0">
            तारीख निवडा:
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="text-xs border border-slate-200 bg-white rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 font-bold"
          />
        </div>

        {/* Timetable planner body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="text-xs text-slate-500 flex items-center gap-1.5 bg-slate-50 border border-slate-150 p-3 rounded-2xl">
            <Sparkles className="w-4.5 h-4.5 text-amber-500 shrink-0" />
            <span>
              {selectedDate === '2026-05-21' ? 'आजचा दिवस (२१ मे २०२६)' : `${selectedDate}`} रोजीचे नियोजित सत्र विवरण खालीलप्रमाणे आहे.
            </span>
          </div>

          <div className="space-y-2.5">
            {hourSlots.map((slot) => {
              const meeting = getMeetingForSlot(slot.time);
              const isOccupied = !!meeting;

              // If looking for empty slots, change visual accenting emphasis
              if (mode === 'empty_slots') {
                return (
                  <div
                    key={slot.time}
                    className={`p-3.5 border rounded-2xl flex items-center justify-between gap-4 transition-all ${
                      isOccupied
                        ? 'bg-slate-50 border-slate-200/60 opacity-60'
                        : 'bg-emerald-50/50 border-emerald-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Clock className={`w-4.5 h-4.5 ${isOccupied ? 'text-slate-400' : 'text-emerald-600'}`} />
                      <div>
                        <span className={`text-xs font-extrabold ${isOccupied ? 'text-slate-500' : 'text-emerald-805 text-emerald-800'}`}>
                          {slot.label}
                        </span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">
                          {isOccupied ? 'व्यस्त स्लॉट' : 'उपलब्ध (रिकामी वेळ - Free for delegation)'}
                        </span>
                      </div>
                    </div>

                    <div>
                      {isOccupied ? (
                        <span className="px-2 py-1 text-[10px] font-bold bg-slate-200 text-slate-600 rounded-lg">
                          Reserved ({meeting.subject.substring(0, 15)}...)
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 text-[10px] font-bold bg-emerald-600 text-white rounded-lg animate-pulse">
                          FREE SLOT
                        </span>
                      )}
                    </div>
                  </div>
                );
              }

              // Standard timeline availability mapping
              return (
                <div
                  key={slot.time}
                  className={`p-4 border rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all ${
                    isOccupied
                      ? 'bg-blue-50/40 border-blue-200 shadow-xs'
                      : 'bg-stone-50/55 border-slate-150 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <Clock className={`w-5 h-5 shrink-0 mt-0.5 ${isOccupied ? 'text-blue-600' : 'text-slate-400'}`} />
                    <div>
                      <span className={`text-xs font-extrabold block ${isOccupied ? 'text-blue-900' : 'text-slate-700'}`}>
                        {slot.label}
                      </span>
                      {isOccupied ? (
                        <div className="mt-1">
                          <span className="text-xs font-bold text-slate-900 block">
                            {meeting.subject}
                          </span>
                          <span className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5">
                            <User className="w-3.5 h-3.5" />
                            {meeting.officerName} ({meeting.officerEmail})
                          </span>
                        </div>
                      ) : (
                        <span className="text-[10.5px] text-slate-400 block mt-0.5">
                          बैठक नियोजित नाही ( रिकामे सत्र )
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center">
                    {isOccupied ? (
                      <span className="px-2.5 py-1 text-[10px] font-bold bg-[#0d2a75] text-white rounded-lg flex items-center gap-1 shadow-xs">
                        {meeting.type === 'ONLINE' ? 'VC ACTIVE' : 'DIAL IN'}
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 text-[10px] font-semibold bg-emerald-100 text-emerald-800 rounded-lg">
                        रिकामे (AVAILABLE)
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-100 shrink-0 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-350 text-slate-800 rounded-xl text-xs font-bold cursor-pointer"
          >
            बंद करा
          </button>
        </div>
      </div>
    </div>
  );
}
