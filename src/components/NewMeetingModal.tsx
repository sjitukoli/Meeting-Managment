import React, { useState } from 'react';
import { X, Calendar, Clock, Sparkles, AlertTriangle, User, Mail, Video, Save } from 'lucide-react';
import { Meeting, MeetingType, MeetingStatus } from '../types';

interface NewMeetingModalProps {
  onClose: () => void;
  onSave: (meeting: Omit<Meeting, 'id' | 'srNo'>) => void;
  nextSrNo: number;
}

export default function NewMeetingModal({ onClose, onSave, nextSrNo }: NewMeetingModalProps) {
  const [date, setDate] = useState('2026-05-21');
  const [startTime, setStartTime] = useState('14:30');
  const [endTime, setEndTime] = useState('15:00');
  const [subject, setSubject] = useState('');
  const [adminMessage, setAdminMessage] = useState('');
  const [type, setType] = useState<MeetingType>('ONLINE');
  const [officerName, setOfficerName] = useState('');
  const [officerEmail, setOfficerEmail] = useState('');
  const [status, setStatus] = useState<MeetingStatus>('PROPOSED');
  const [joinLink, setJoinLink] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !officerName.trim()) return;

    onSave({
      date,
      startTime,
      endTime,
      subject,
      adminMessage: adminMessage || undefined,
      type,
      officerName,
      officerEmail: officerEmail || 'addlcollector.jalgaon@maharashtra.gov.in',
      status,
      joinLink: type === 'ONLINE' ? (joinLink || `https://meet.google.com/ais-${Math.random().toString(36).substring(2, 7)}-vc`) : undefined
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs font-sans overflow-y-auto">
      <div className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden my-8">
        {/* Banner header code */}
        <div className="bg-[#0d2a75] text-white py-4 px-6 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-300" />
              नवीन बैठक किंवा कार्यक्रम नोंदणी (New Entry #{nextSrNo})
            </h3>
            <p className="text-[11px] text-blue-200/95 mt-0.5">
              जिल्हाधिकारी वेळापत्रकात नवीन कार्यक्रम समाविष्ट करा
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 px-2.5 bg-black/20 hover:bg-black/35 rounded-lg text-white font-semibold transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Top row: Date & times */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                बैठकीची तारीख
              </label>
              <div className="relative">
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                सुरुवातीची वेळ
              </label>
              <input
                type="time"
                required
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                शेवटची वेळ
              </label>
              <input
                type="time"
                required
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
              />
            </div>
          </div>

          {/* Subject Field */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
              बैठकीचा विषय (Subject/Topic) *
            </label>
            <input
              type="text"
              required
              placeholder="उदा. जिल्हास्तरीय पाणी टंचाई आढावा बैठक"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
            />
          </div>

          {/* Type of Meeting and Status Field */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                बैठक प्रकार (Meeting Type)
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as MeetingType)}
                className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
              >
                <option value="ONLINE">VC Online (व्हिडिओ कॉन्फरन्स)</option>
                <option value="IN_PERSON">प्रत्यक्ष (Room Encounter)</option>
                <option value="TELEPHONE">दूरध्वनी संदेश</option>
                <option value="VISIT">क्षेत्र भेट (Site Visit)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                निवडा सद्य स्थिती (Status)
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as MeetingStatus)}
                className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
              >
                <option value="PROPOSED">प्रस्तावित (Proposed)</option>
                <option value="COMPLETED">संपन्न (Completed)</option>
                <option value="POSTPONED">पुढे ढकलली (Postponed)</option>
                <option value="CANCELLED">रद्द केली (Cancelled)</option>
              </select>
            </div>
          </div>

          {/* Conditionally show VC URL Link if ONLINE */}
          {type === 'ONLINE' && (
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                <span>व्हिडिओ कॉन्फरन्स लिंक (Google Meet Link)</span>
                <span className="text-[9px] font-normal text-slate-400 capitalize">
                  रिकामे ठेवल्यास स्वयंचलित जनरेट होईल
                </span>
              </label>
              <div className="relative">
                <input
                  type="url"
                  placeholder="उदा. https://meet.google.com/abc-defg-hij"
                  value={joinLink}
                  onChange={(e) => setJoinLink(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                />
                <Video className="w-4 h-4 text-slate-450 absolute left-3 top-3" />
              </div>
            </div>
          )}

          {/* Admin message field */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
              प्रशासकीय संदेश (Administrative Warning / Action Note)
            </label>
            <input
              type="text"
              placeholder="उदा. बैठक वेळेत सुरु होईल किंवा 'VC POSTPONED' सूचना संदेश..."
              value={adminMessage}
              onChange={(e) => setAdminMessage(e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
            />
          </div>

          {/* Officer details section */}
          <div className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-2xl space-y-3">
            <h4 className="text-xs font-extrabold text-blue-900 uppercase tracking-widest border-b border-slate-200 pb-1.5 flex items-center gap-1">
              <User className="w-3.5 h-3.5" />
              संबंधित अधिकारी / विभागाची संक्षिप्त माहिती
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-550 uppercase tracking-wide">
                  अधिकारी नाव किंवा विभाग *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="उदा. अपर जिल्हाधिकारी जळगाव"
                    value={officerName}
                    onChange={(e) => setOfficerName(e.target.value)}
                    className="w-full text-xs bg-white border border-slate-200 rounded-xl pl-9 pr-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                  />
                  <User className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-2.5" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-550 uppercase tracking-wide">
                  ई-मेल पत्ता (Email)
                </label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="उदा. addlcollector@maharashtra.gov.in"
                    value={officerEmail}
                    onChange={(e) => setOfficerEmail(e.target.value)}
                    className="w-full text-xs bg-white border border-slate-200 rounded-xl pl-9 pr-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                  />
                  <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-2.5" />
                </div>
              </div>
            </div>
          </div>

          {/* Automatic Sync Info Disclaimer */}
          <div className="bg-blue-50/70 border border-blue-200 p-3 rounded-2xl text-[10.5px] text-blue-800 flex items-start gap-1.5 leading-relaxed">
            <span className="text-sm mt-0.5">🔄</span>
            <div>
              <strong>स्वयंचलित गुगल सुरक्षित सिंक (Cloud Active Sync Enabled) :</strong> जतन केल्यानंतर हा डेटा आपोआप जिल्हाधिकारी कार्यालयातील <strong>Google Sheets</strong> मध्ये जतन केला जाईल, तसेच संबंधित अधिकाऱ्यांच्या <strong>Google Calendar</strong> वर बैठकीचा ऑटो-इव्हेंट तयार होऊन त्वरित निमंत्रण ई-मेल पाठवला जाईल.
            </div>
          </div>

          {/* Submit buttons block */}
          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-150">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-250 rounded-xl text-xs font-bold text-slate-700 cursor-pointer"
            >
              रद्द करा
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#0d2a75] hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <Save className="w-4 h-4" />
              नोंदणी जतन करा
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
