import React, { useState } from 'react';
import {
  Video,
  MapPin,
  Phone,
  User,
  ExternalLink,
  Copy,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Clock,
  ArrowUpDown,
  Search,
  Check,
  Edit
} from 'lucide-react';
import { Meeting, MeetingStatus, IdentityType } from '../types';

interface MeetingTableProps {
  meetings: Meeting[];
  onUpdateStatus: (id: string, newStatus: MeetingStatus) => void;
  onCopyLinkNotification: (message: string) => void;
  activeIdentity?: IdentityType;
}

export default function MeetingTable({
  meetings,
  onUpdateStatus,
  onCopyLinkNotification,
  activeIdentity
}: MeetingTableProps) {
  const [activeTab, setActiveTab] = useState<'today' | 'upcoming' | 'all'>('today');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortAscending, setSortAscending] = useState(true);
  const [copiedId, setCopiedId] = useState('');

  // Local constants
  const todayStr = '2026-05-21';

  // Filter and Search logic
  const filteredMeetings = meetings.filter((meeting) => {
    // Tab Filter
    if (activeTab === 'today' && meeting.date !== todayStr) return false;
    if (activeTab === 'upcoming' && (meeting.date < todayStr || (meeting.date === todayStr && meeting.status !== 'PROPOSED'))) {
      if (meeting.status !== 'PROPOSED') return false;
    }

    // Search Query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchSubject = meeting.subject.toLowerCase().includes(q);
      const matchOfficer = meeting.officerName.toLowerCase().includes(q) || meeting.officerEmail.toLowerCase().includes(q);
      const matchMsg = meeting.adminMessage?.toLowerCase().includes(q) || '';
      if (!matchSubject && !matchOfficer && !matchMsg) return false;
    }

    return true;
  });

  // Sorting
  const sortedMeetings = [...filteredMeetings].sort((a, b) => {
    const timeA = `${a.date}T${a.startTime}`;
    const timeB = `${b.date}T${b.startTime}`;
    if (sortAscending) {
      return timeA.localeCompare(timeB);
    } else {
      return timeB.localeCompare(timeA);
    }
  });

  const handleCopyLink = (meeting: Meeting) => {
    const link = meeting.joinLink || 'https://meet.google.com/ais-demo-vc';
    navigator.clipboard.writeText(link);
    setCopiedId(meeting.id);
    onCopyLinkNotification(`व्हीसी आमंत्रित लिंक क्लिपबोर्डवर कॉपी केली: ${link}`);
    setTimeout(() => setCopiedId(''), 3000);
  };

  const formatMarathiDate = (dateStr: string) => {
    // Simple custom Marathi month translation for elegant localized rendering
    const [year, month, day] = dateStr.split('-');
    const marathiMonths: { [key: string]: string } = {
      '01': 'जानेवारी', '02': 'फेब्रुवारी', '03': 'मार्च', '04': 'एप्रिल',
      '05': 'मे', '06': 'जून', '07': 'जुलै', '08': 'ऑगस्ट',
      '09': 'सप्टेंबर', '10': 'ऑक्टोबर', '11': 'नोव्हेंबर', '12': 'डिसेंबर'
    };
    const monthName = marathiMonths[month] || month;
    return `${parseInt(day)} ${monthName} ${year}`;
  };

  const getStatusBadge = (status: MeetingStatus) => {
    switch (status) {
      case 'PROPOSED':
        return (
          <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-slate-100 text-slate-700 border border-slate-300">
            प्रस्तावित
          </span>
        );
      case 'COMPLETED':
        return (
          <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-55/90 text-emerald-700 border border-emerald-300">
            संपन्न
          </span>
        );
      case 'CANCELLED':
        return (
          <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-rose-55/90 text-rose-700 border border-rose-300">
            रद्द केले
          </span>
        );
      case 'POSTPONED':
        return (
          <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-amber-50 text-amber-700 border border-amber-300">
            पुढे ढकलले
          </span>
        );
    }
  };

  const getPlatformRowBorder = (meeting: Meeting) => {
    if (meeting.type === 'IN_PERSON') return 'border-l-[6.5px] border-l-amber-500 bg-amber-50/5';
    if (meeting.type === 'TELEPHONE') return 'border-l-[6.5px] border-l-emerald-500 bg-emerald-50/5';
    
    const link = (meeting.joinLink || '').toLowerCase();
    const subject = (meeting.subject || '').toLowerCase();
    
    if (link.includes('meet.google') || subject.includes('google') || link.includes('google')) {
      return 'border-l-[6.5px] border-l-green-500 bg-green-55/5';
    }
    if (link.includes('zoom') || subject.includes('zoom')) {
      return 'border-l-[6.5px] border-l-blue-500 bg-blue-55/5';
    }
    if (link.includes('webex') || subject.includes('webex')) {
      return 'border-l-[6.5px] border-l-teal-500 bg-teal-55/5';
    }
    if (link.includes('nic') || subject.includes('nic') || subject.includes('पाणी') || link.includes('demo')) {
      return 'border-l-[6.5px] border-l-orange-500 bg-orange-55/5';
    }
    return 'border-l-[6.5px] border-l-slate-400 bg-slate-55/5';
  };

  const getPlatformBadge = (meeting: Meeting) => {
    if (meeting.type === 'ONLINE') {
      const link = (meeting.joinLink || '').toLowerCase();
      const subject = (meeting.subject || '').toLowerCase();
      
      if (link.includes('meet.google') || subject.includes('google') || link.includes('google')) {
        return (
          <span className="px-2.5 py-1 text-[11px] font-extrabold text-green-700 bg-green-50 border border-green-200 rounded-lg flex items-center justify-center gap-1.5 w-fit shadow-xs">
            <Video className="w-3.5 h-3.5 text-green-600 shrink-0" />
            Google Meet
          </span>
        );
      }
      if (link.includes('zoom') || subject.includes('zoom')) {
        return (
          <span className="px-2.5 py-1 text-[11px] font-extrabold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-center gap-1.5 w-fit shadow-xs">
            <Video className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            Zoom VC
          </span>
        );
      }
      if (link.includes('webex') || subject.includes('webex')) {
        return (
          <span className="px-2.5 py-1 text-[11px] font-extrabold text-teal-700 bg-teal-50 border border-teal-200 rounded-lg flex items-center justify-center gap-1.5 w-fit shadow-xs">
            <Video className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            Cisco Webex
          </span>
        );
      }
      if (link.includes('nic') || subject.includes('nic') || subject.includes('पाणी') || link.includes('demo')) {
        return (
          <span className="px-2.5 py-1 text-[11px] font-extrabold text-[#7a2d12] bg-[#fdf2ec] border border-[#f5d0c0] rounded-lg flex items-center justify-center gap-1.5 w-fit shadow-xs">
            <Video className="w-3.5 h-3.5 text-orange-600 shrink-0" />
            NIC VC Room
          </span>
        );
      }
      return (
        <span className="px-2.5 py-1 text-[11px] font-extrabold text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-lg flex items-center justify-center gap-1.5 w-fit shadow-xs">
          <Video className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
          व्हीसी Online
        </span>
      );
    }

    if (meeting.type === 'IN_PERSON') {
      return (
        <span className="px-2.5 py-1 text-[11px] font-extrabold text-amber-805 bg-amber-50 border border-amber-200 rounded-lg flex items-center justify-center gap-1.5 w-fit shadow-xs">
          <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          प्रत्यक्ष भेट
        </span>
      );
    }

    if (meeting.type === 'TELEPHONE') {
      return (
        <span className="px-2.5 py-1 text-[11px] font-extrabold text-emerald-805 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center justify-center gap-1.5 w-fit shadow-xs">
          <Phone className="w-3.5 h-3.5 text-emerald-650 shrink-0" />
          दूरध्वनी सभा
        </span>
      );
    }

    return (
      <span className="px-2.5 py-1 text-[11px] font-extrabold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-center gap-1.5 w-fit">
        प्रशासकीय भेट
      </span>
    );
  };

  return (
    <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 mb-6">
      {/* Search & Tabs Segment */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-150">
        {/* Navigation tabs */}
        <div className="flex items-center bg-slate-100 rounded-xl p-1 shrink-0">
          <button
            onClick={() => setActiveTab('today')}
            className={`px-4 py-2 font-bold text-xs rounded-lg transition-all duration-200 ${
              activeTab === 'today'
                ? 'bg-[#0d2a75] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            आजचे वेळापत्रक
          </button>
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`px-4 py-2 font-bold text-xs rounded-lg transition-all duration-200 ${
              activeTab === 'upcoming'
                ? 'bg-[#0d2a75] text-white shadow animate-pulse'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            प्रस्तावित बैठका (Upcoming)
          </button>
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 font-bold text-xs rounded-lg transition-all duration-200 ${
              activeTab === 'all'
                ? 'bg-[#0d2a75] text-white shadow'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            सर्व बैठकांचा इतिहास
          </button>
        </div>

        {/* Search input and sort action */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="शोध घ्या (Search)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs border border-slate-200 bg-slate-50 hover:bg-slate-100 focus:bg-white focus:ring-2 focus:ring-blue-500 rounded-xl pl-8 pr-3 py-2.5 outline-none transition-all duration-150 text-slate-800 font-sans"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-3" />
          </div>

          <button
            onClick={() => setSortAscending(!sortAscending)}
            className="px-3 py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1 cursor-pointer transition-colors duration-150 shrink-0"
          >
            <ArrowUpDown className="w-3.5 h-3.5" />
            <span>क्रमानुसार {sortAscending ? '↓' : '↑'}</span>
          </button>
        </div>
      </div>

      {/* Main Table view with beautiful borders */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs bg-[#fafbfc]">
        <table className="w-full text-left border-collapse min-w-[900px] bg-white">
          <thead>
            <tr className="bg-[#0b1f54] text-white text-[11.5px] font-bold uppercase tracking-wider">
              <th className="py-3.5 px-4 text-center border-b border-r border-[#152e6c] w-[170px]">प्रकार (TYPE)</th>
              <th className="py-3.5 px-4 border-b border-r border-[#152e6c] w-[180px]">वेळ व दिनांक</th>
              <th className="py-3.5 border-b border-r border-[#152e6c] px-4">नियोजित विषय आणि संबंधित विभाग</th>
              <th className="py-3.5 px-4 text-center border-b border-r border-[#152e6c] w-[120px]">स्थिती</th>
              <th className="py-3.5 px-4 text-center border-b border-[#152e6c] w-[230px]">स्मार्ट प्रशासकीय कृती</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-xs text-slate-755 font-sans">
            {sortedMeetings.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-12 text-center text-slate-400 font-medium bg-white">
                  कोणतीही नोंद सापडली नाही. नवीन नोंदणी करण्यासाठी 'नवीन नोंदणी' बटनाचा वापर करा.
                </td>
              </tr>
            ) : (
              sortedMeetings.map((meeting) => (
                <tr
                  key={meeting.id}
                  className="hover:bg-blue-50/5 transition-colors duration-100 align-middle bg-white"
                >
                  {/* Meeting Type TypeBadge cell with brand-colored border indicator */}
                  <td className={`py-4 px-4 text-center border-r border-slate-200 ${getPlatformRowBorder(meeting)}`}>
                    <div className="flex justify-center">{getPlatformBadge(meeting)}</div>
                  </td>

                  {/* Date & Time display */}
                  <td className="py-4 px-4 leading-relaxed border-r border-slate-200">
                    <div className="font-extrabold text-slate-900 text-xs">
                      {formatMarathiDate(meeting.date)}
                    </div>
                    <div className="text-[10px] text-slate-655 font-mono mt-1.5 flex items-center gap-1 bg-[#f8fafc] border border-slate-200/50 px-2 py-0.5 rounded-lg w-fit shadow-xxs">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      {meeting.startTime} - {meeting.endTime}
                    </div>
                  </td>

                  {/* Subject and Officer detail blocks inside layout */}
                  <td className="py-4 px-4 border-r border-slate-200">
                    <div className="font-extrabold text-[#0d2a75] text-[13.5px] leading-snug">{meeting.subject}</div>
                          {meeting.adminMessage && (
                      <div className="mt-2.5 bg-amber-50/50 text-xxs p-2.5 rounded-xl border border-amber-250/40 flex items-start gap-1.5 text-[#78350f] leading-normal max-w-xl shadow-xxs">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-extrabold text-[10px] block text-amber-808 uppercase tracking-wide">
                            प्रशासकीय संदेश/टिप्पणी:
                          </span>
                          <span className="text-xs text-amber-955 font-medium">{meeting.adminMessage}</span>
                        </div>
                      </div>
                    )}
                  </td>

                  {/* Status badge */}
                  <td className="py-4 px-4 text-center border-r border-slate-200">
                    <div className="flex justify-center">{getStatusBadge(meeting.status)}</div>
                  </td>

                  {/* Action buttons inside Table rows */}
                  <td className="py-4 px-4 text-center pb-4 pr-4">
                    <div className="flex flex-col sm:flex-row items-stretch justify-center gap-1.5">
                      {meeting.type === 'ONLINE' ? (
                        <a
                          id={`join-vc-${meeting.id}`}
                          href={meeting.joinLink || 'https://meet.google.com'}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-2 bg-gradient-to-r from-blue-750 to-[#0e2c72] hover:from-blue-700 hover:to-[#0b245e] text-white hover:text-white rounded-xl font-bold text-[10.5px] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all uppercase flex items-center justify-center gap-1.5 cursor-pointer w-full text-center"
                        >
                          <Video className="w-3.5 h-3.5 text-blue-200" />
                          Join VC
                        </a>
                      ) : (
                        <div className="text-[10px] text-slate-400 bg-slate-100 border border-slate-200 p-2 rounded-xl w-full text-center font-bold">
                          In Person (प्रत्यक्ष)
                        </div>
                      )}

                      <div className="flex items-center gap-1 w-full justify-center">
                        {/* Copy Link to Clipboard */}
                        <button
                          id={`copy-invite-${meeting.id}`}
                          onClick={() => handleCopyLink(meeting)}
                          className="p-2 bg-slate-50 hover:bg-slate-100 hover:border-slate-350 border border-slate-200 text-slate-705 rounded-xl cursor-pointer transition-all active:scale-95 flex items-center justify-center flex-1 shadow-xxs"
                          title="आमंत्रित लिंक कॉपी करा"
                        >
                          {copiedId === meeting.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600 animate-pulse shrink-0" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 shrink-0" />
                          )}
                        </button>

                        {/* Send Email Notice Trigger */}
                        <button
                          onClick={() => {
                            onCopyLinkNotification(`शासकीय आमंत्रण पत्र ${meeting.officerName} यांच्या ई-मेलवर यशस्वीरित्या पाठविण्यात आले आहे.`);
                          }}
                          className="p-2 bg-slate-55 hover:bg-slate-100 hover:border-slate-350 border border-slate-200 text-teal-605 hover:text-teal-700 rounded-xl cursor-pointer transition-all active:scale-95 flex items-center justify-center flex-1 shadow-xxs"
                          title="आमंत्रण ई-मेल द्वारे पाठवा"
                        >
                          <Phone className="w-3.5 h-3.5 rotate-90 shrink-0" />
                        </button>

                        {/* Action Quick dropdown menu switcher */}
                        {activeIdentity !== 'GUEST' && (
                          <div className="relative group flex-1">
                            <button className="w-full py-2 px-1 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-[10.5px] text-slate-600 font-bold flex items-center justify-center gap-0.5 cursor-pointer shadow-xxs">
                              <Edit className="w-3 h-3 shrink-0" />
                              स्थिती
                            </button>
                            <div className="hidden group-hover:block absolute right-0 bottom-full mb-1.5 z-40 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 min-w-[140px] text-left animate-fade-in">
                              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-2 py-1 block border-b border-slate-100 mb-1.5">
                                स्थिती बदला:
                              </span>
                              <button
                                onClick={() => {
                                  onUpdateStatus(meeting.id, 'COMPLETED');
                                  onCopyLinkNotification('बैठक संपन्न (COMPLETED) अशी यशस्वीरित्या अद्ययावत केली गेली आहे.');
                                }}
                                className="w-full text-[11px] text-emerald-800 hover:bg-emerald-50 px-2.5 py-2 rounded-xl flex items-center gap-1.5 font-bold transition-all"
                              >
                                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                                संपन्न (Done)
                              </button>
                              <button
                                onClick={() => {
                                  onUpdateStatus(meeting.id, 'POSTPONED');
                                  onCopyLinkNotification('बैठक यशस्वीरित्या पुढे ढकलण्यात (POSTPONED) आली आहे.');
                                }}
                                className="w-full text-[11px] text-amber-805 hover:bg-amber-50 px-2.5 py-2 rounded-xl flex items-center gap-1.5 font-bold transition-all"
                              >
                                <Clock className="w-3.5 h-3.5 text-amber-600" />
                                पुढे ढकलणे
                              </button>
                              <button
                                onClick={() => {
                                  onUpdateStatus(meeting.id, 'CANCELLED');
                                  onCopyLinkNotification('बैठक रद्द (CANCELLED) करण्यात आली आहे.');
                                }}
                                className="w-full text-[11px] text-rose-805 hover:bg-rose-50 px-2.5 py-2 rounded-xl flex items-center gap-1.5 font-bold transition-all"
                              >
                                <XCircle className="w-3.5 h-3.5 text-rose-600" />
                                रद्द करा
                              </button>
                              <button
                                onClick={() => {
                                  onUpdateStatus(meeting.id, 'PROPOSED');
                                  onCopyLinkNotification('बैठक यशस्वीरित्या प्रस्तावित (PROPOSED) म्हणून अद्ययावत केली.');
                                }}
                                className="w-full text-[11px] text-slate-705 hover:bg-slate-55 px-2.5 py-2 rounded-xl flex items-center gap-1.5 font-bold transition-all"
                              >
                                <Clock className="w-3.5 h-3.5 text-slate-400" />
                                प्रस्तावित
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
