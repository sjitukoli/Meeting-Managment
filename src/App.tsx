import React, { useState, useEffect } from 'react';
import {
  IdentityType,
  Meeting,
  ChatMessage,
  InfoContact,
  MeetingStatus
} from './types';
import { initialMeetings, initialChats, initialContacts } from './data';
import Login from './components/Login';
import Header from './components/Header';
import KPIBoxes from './components/KPIBoxes';
import ActionsBar from './components/ActionsBar';
import MeetingTable from './components/MeetingTable';
import ChatSystem from './components/ChatSystem';
import NewMeetingModal from './components/NewMeetingModal';
import InfoDirectoryModal from './components/InfoDirectoryModal';
import AvailabilityModal from './components/AvailabilityModal';
import DeploymentTemplatesModal from './components/DeploymentTemplatesModal';
import { ShieldAlert, CheckCircle, Printer, X, Bell, Cloud } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [contacts, setContacts] = useState<InfoContact[]>([]);
  const [remainingEmails, setRemainingEmails] = useState(96);
  const [activeIdentity, setActiveIdentity] = useState<IdentityType>('MAGISTRATE');
  const [isPresentationMode, setIsPresentationMode] = useState(false);
  const [isTemplatesModalOpen, setIsTemplatesModalOpen] = useState(false);
  const [gasUrl, setGasUrl] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  
  // Mobile responsive tab switcher to prevent scrolling on smaller viewports
  const [mobileTab, setMobileTab] = useState<'schedule' | 'dashboard' | 'chat'>('schedule');

  // Modal controllers
  const [activeModal, setActiveModal] = useState<'new_entry' | 'info_db' | 'availability' | 'empty_slots' | null>(null);

  // Active KPI state filter
  const [selectedKpiFilter, setSelectedKpiFilter] = useState<string | null>(null);

  // Notifications banner
  const [notification, setNotification] = useState<string | null>(null);

  // Initialize data on load
  useEffect(() => {
    // Session check
    const session = localStorage.getItem('magistrate_session');
    if (session === 'MAGISTRATE' || session === 'PA' || session === 'VC_ENGINEER' || session === 'GUEST' || session === 'active') {
      setIsLoggedIn(true);
      if (session && session !== 'active') {
        setActiveIdentity(session as IdentityType);
      }
    }

    // Load data
    const localMeetings = localStorage.getItem('jalgaon_meetings');
    if (localMeetings) {
      setMeetings(JSON.parse(localMeetings));
    } else {
      setMeetings(initialMeetings);
    }

    const localChats = localStorage.getItem('jalgaon_chats');
    if (localChats) {
      setChatMessages(JSON.parse(localChats));
    } else {
      setChatMessages(initialChats);
    }

    const localEmails = localStorage.getItem('jalgaon_emails');
    if (localEmails) {
      setRemainingEmails(Number(localEmails));
    }

    const savedGasUrl = localStorage.getItem('jalgaon_gas_url') || '';
    setGasUrl(savedGasUrl);

    setContacts(initialContacts);
  }, []);

  // Update localStorage when local state shifts
  useEffect(() => {
    if (meetings.length > 0) {
      localStorage.setItem('jalgaon_meetings', JSON.stringify(meetings));
    }
  }, [meetings]);

  useEffect(() => {
    if (chatMessages.length > 0) {
      localStorage.setItem('jalgaon_chats', JSON.stringify(chatMessages));
    }
  }, [chatMessages]);

  useEffect(() => {
    localStorage.setItem('jalgaon_emails', String(remainingEmails));
  }, [remainingEmails]);

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification((curr) => (curr === msg ? null : curr));
    }, 4500);
  };

  const handleSendMessage = (text: string, file?: { name: string; data: string }, sender?: IdentityType) => {
    const newMsg: ChatMessage = {
      id: `chat_${Date.now()}`,
      sender: sender || activeIdentity,
      message: text,
      timestamp: new Date().toISOString(),
      attachmentName: file?.name,
      attachmentData: file?.data,
    };

    setChatMessages((prev) => [...prev, newMsg]);
    
    if (sender === 'GEMINI') {
      triggerNotification('AI कॉ-पायलट सहाय्यकाकडून माहिती प्राप्त झाली!');
    } else {
      triggerNotification('सुरक्षित संदेश यशस्वीरित्या गोठवला व पाठवला गेला!');
    }

    // Real integration sync endpoint trigger if GAS web app is deployed
    if (gasUrl) {
      // Opt-in background post request
      fetch(gasUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'CHAT_MESSAGE', ...newMsg }),
      }).catch((e) => console.log('Spreadsheet chat background-post skipped:', e));
    }
  };

  const handleUpdateMeetingStatus = (id: string, newStatus: MeetingStatus) => {
    setMeetings((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: newStatus } : m))
    );
    triggerNotification('बैठकीची स्थिती अद्ययावत केली गेली आहे!');
  };

  const handleSaveMeeting = (newMeetingData: Omit<Meeting, 'id' | 'srNo'>) => {
    const nextSrNo = meetings.length > 0 ? Math.max(...meetings.map((m) => m.srNo)) + 1 : 1;
    const newMeeting: Meeting = {
      id: `meeting_${Date.now()}`,
      srNo: nextSrNo,
      ...newMeetingData,
    };

    setMeetings((prev) => [newMeeting, ...prev]);
    setActiveModal(null);
    triggerNotification('नवीन बैठक नोंद यशस्वीपणे जतन करण्यात आली आहे!');

    // If active GAS webapp exists, register it in spreadsheets!
    if (gasUrl) {
      setIsSyncing(true);
      fetch(gasUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMeeting),
      })
        .then(() => {
          triggerNotification('गुगल शीटमध्ये थेट नोंद अपडेट केली गेली!');
          setIsSyncing(false);
        })
        .catch((e) => {
          console.error(e);
          triggerNotification('गुगल शीट रेकॉर्ड नोंदवण्यात अपयश, परंतु लोकल डेटा जतन झाला.');
          setIsSyncing(false);
        });
    }
  };

  const handleSaveGasUrl = (url: string) => {
    setGasUrl(url);
    localStorage.setItem('jalgaon_gas_url', url);
    triggerNotification('गुगल ॲप्स स्क्रिप्ट वेब अॅप दुवा यशस्वीरित्या जतन केला!');
  };

  const handleTriggerSync = () => {
    if (!gasUrl) return;
    setIsSyncing(true);
    triggerNotification('गुगल शीटवरून डेटा सिंक्रोनाइझ होत आहे...');

    fetch(gasUrl)
      .then((res) => {
        if (!res.ok) throw new Error('Network error');
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setMeetings(data);
          triggerNotification('गुगल शीट स्प्रेडशीटवरून थेट रीयल-टाइम डेटा संकलित झाला!');
        } else {
          triggerNotification('शीटमध्ये कोणतीही सक्रिय रो सापडली नाही.');
        }
      })
      .catch((err) => {
        console.error(err);
        triggerNotification('कनेक्शन त्रुटी: स्क्रिप्ट परवानग्या किंवा यूआरएल तपासा.');
      })
      .finally(() => {
        setIsSyncing(false);
      });
  };

  // Auto-polling for Google Sheets updates if gasUrl is configured
  useEffect(() => {
    if (!gasUrl) return;

    // Trigger initial load search
    fetch(gasUrl)
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setMeetings(data);
        }
      })
      .catch((e) => console.log('Initial sync load skipped:', e));

    // Simple 15 second background polling interval
    const pollInterval = setInterval(() => {
      fetch(gasUrl)
        .then((res) => {
          if (res.ok) return res.json();
          throw new Error();
        })
        .then((data) => {
          if (Array.isArray(data) && data.length > 0) {
            setMeetings((prev) => {
              // Only overwrite if it represents a different state or has updates (simple length/item check)
              if (JSON.stringify(prev) !== JSON.stringify(data)) {
                return data;
              }
              return prev;
            });
          }
        })
        .catch((e) => console.log('Silent background auto-sync skipped:', e));
    }, 15000);

    return () => clearInterval(pollInterval);
  }, [gasUrl]);

  const handleClearChats = () => {
    setChatMessages([]);
    localStorage.removeItem('jalgaon_chats');
    triggerNotification('चॅट इतिहास यशस्वीरित्या साफ केला आहे!');
  };

  const handleLogout = () => {
    localStorage.removeItem('magistrate_session');
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <Login onLoginSuccess={(role) => {
      setActiveIdentity(role);
      setIsLoggedIn(true);
    }} />;
  }

  // Next SrNo calculator
  const nextSrNo = meetings.length > 0 ? Math.max(...meetings.map((m) => m.srNo)) + 1 : 1;

  // Clickable KPIs filter logic
  const filteredMeetings = meetings.filter((m) => {
    if (!selectedKpiFilter) return true;
    if (selectedKpiFilter === 'today') return m.date === '2026-05-21';
    if (selectedKpiFilter === 'pending') return m.status === 'PROPOSED';
    if (selectedKpiFilter === 'completed') return m.status === 'COMPLETED';
    if (selectedKpiFilter === 'cancelled_postponed') return m.status === 'CANCELLED' || m.status === 'POSTPONED';
    return true;
  });

  return (
    <div className={`min-h-screen font-sans bg-slate-50 transition-colors duration-300 relative ${isPresentationMode ? 'p-8 max-w-[1700px] mx-auto bg-slate-950 text-white flex flex-col justify-center' : 'p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto'}`}>
      
      {/* 1. Header component */}
      <div className="print:hidden">
        <Header
          activeIdentity={activeIdentity}
          onChangeIdentity={setActiveIdentity}
          onLogout={handleLogout}
        />
      </div>

      {/* 2. Feedback Notifications toast */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-55 bg-slate-900 border border-slate-755 text-white py-3 px-5 rounded-2xl shadow-2xl flex items-center gap-2.5 max-w-md w-full print:hidden"
          >
            <Bell className="w-5 h-5 text-amber-400 shrink-0 animate-bounce" />
            <span className="text-xs font-semibold leading-relaxed flex-1">{notification}</span>
            <button
              onClick={() => setNotification(null)}
              className="p-1 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2.5 Responsive Switcher Tab Bar (only visible on mobile to prevent excessive scrolling scrolling) */}
      <div className="md:hidden flex rounded-2xl bg-white border border-slate-205 p-1 mb-5 print:hidden text-xs shadow-sm select-none">
        <button
          onClick={() => setMobileTab('schedule')}
          className={`flex-1 py-2.5 font-bold rounded-xl transition-all text-center flex items-center justify-center gap-1.5 ${
            mobileTab === 'schedule'
              ? 'bg-[#0d2a75] text-white shadow-md'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          वेळापत्रक (Diary)
        </button>
        <button
          onClick={() => setMobileTab('dashboard')}
          className={`flex-1 py-2.5 font-bold rounded-xl transition-all text-center flex items-center justify-center gap-1.5 ${
            mobileTab === 'dashboard'
              ? 'bg-[#0d2a75] text-white shadow-md'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          डॅशबोर्ड (KPI)
        </button>
        <button
          onClick={() => setMobileTab('chat')}
          className={`flex-1 py-2.5 font-bold rounded-xl transition-all text-center flex items-center justify-center gap-1.5 relative ${
            mobileTab === 'chat'
              ? 'bg-[#0d2a75] text-white shadow-md'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          AI कॉ-पायलट
          {chatMessages.length > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-amber-500 text-[10px] text-slate-950 font-black shadow select-none leading-none">
              {chatMessages.length}
            </span>
          )}
        </button>
      </div>

      {/* 3. Action Control Row Panel - Visible on mobile only when dashboard tab active, always on desktop */}
      <div className={`print:hidden ${mobileTab === 'dashboard' ? 'block' : 'hidden md:block'}`}>
        <ActionsBar
          onNewEntry={() => setActiveModal('new_entry')}
          onOpenInfo={() => setActiveModal('info_db')}
          onOpenAvailability={() => setActiveModal('availability')}
          onOpenEmptySlots={() => setActiveModal('empty_slots')}
          onTogglePresentation={() => setIsPresentationMode(!isPresentationMode)}
          isPresentationMode={isPresentationMode}
          onOpenTemplates={() => setIsTemplatesModalOpen(true)}
          activeIdentity={activeIdentity}
        />
      </div>

      {/* 4. Dashboard KPI counter list - Visible on mobile only when dashboard tab active, always on desktop */}
      <div className={`print:hidden ${mobileTab === 'dashboard' ? 'block' : 'hidden md:block'}`}>
        <KPIBoxes
          meetings={meetings}
          remainingEmails={remainingEmails}
          onAdjustEmails={(adjust) => setRemainingEmails((prev) => Math.max(0, prev + adjust))}
          selectedFilter={selectedKpiFilter}
          onSelectFilter={setSelectedKpiFilter}
        />
      </div>

      {/* 5. Main Content Area: Full-Stretch Meeting schedule table - Visible on mobile only when schedule tab active */}
      <div className={`w-full ${mobileTab === 'schedule' ? 'block' : 'hidden md:block'}`}>
        <div className="print:col-span-12">
          <div className="hidden print:block mb-8 text-center border-b-2 border-slate-900 pb-4">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">जिल्हाधिकारी कार्यालय जळगाव</h1>
            <p className="text-sm text-slate-650 font-bold mt-1">दैनिक बैठक व कार्यक्रम नियतनोंद वही (Official Daily Schedule Diary)</p>
            <p className="text-xs text-slate-505 font-mono mt-0.5">तारीख: २१ मे २०२६ • जळगाव</p>
          </div>

          {selectedKpiFilter && (
            <div className="mb-4 bg-emerald-50 border border-emerald-100 rounded-2xl p-3 flex items-center justify-between shadow-sm text-xs text-emerald-800 print:hidden animate-fade-in font-sans">
              <span className="font-semibold flex items-center gap-1.5">
                <CheckCircle className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
                वर्गीकरणानुसार सक्रिय फिल्टर: <span className="font-bold underline text-emerald-950">
                  {selectedKpiFilter === 'today' && 'दैनिक नियोजित बैठका'}
                  {selectedKpiFilter === 'pending' && 'प्रस्तावित (Pending)'}
                  {selectedKpiFilter === 'completed' && 'संपन्न (Done)'}
                  {selectedKpiFilter === 'cancelled_postponed' && 'रद्द/पुढे ढकलल्या'}
                  {selectedKpiFilter === 'total' && 'एकूण नोंदी'}
                </span> ({filteredMeetings.length} बैठका सापडल्या)
              </span>
              <button
                onClick={() => setSelectedKpiFilter(null)}
                className="text-[11px] font-bold text-slate-500 hover:text-slate-800 underline uppercase h-6 px-2.5 rounded-lg hover:bg-slate-100 transition-all cursor-pointer"
              >
                फिल्टर काढा (Clear)
              </button>
            </div>
          )}

          <div className="print:block">
            <MeetingTable
              meetings={filteredMeetings}
              onUpdateStatus={handleUpdateMeetingStatus}
              onCopyLinkNotification={triggerNotification}
              activeIdentity={activeIdentity}
            />
          </div>

          {/* Printable Signature blocks required under Section 5 */}
          <div className="hidden print:flex justify-between items-center mt-12 pt-8 border-t border-dashed border-slate-400 text-xs font-serif leading-relaxed px-4">
            <div>
              <p className="font-bold">स्वाक्षरी:</p>
              <p className="mt-8">...................................................................</p>
              <p className="font-bold uppercase text-slate-805 mt-1">स्वीय सहाय्यक (PA) जळगाव</p>
            </div>
            <div className="text-right">
              <p className="font-bold">मान्यता स्वाक्षरी:</p>
              <p className="mt-8">...................................................................</p>
              <p className="font-bold uppercase text-slate-805 mt-1">मा. जिल्हाधिकारी जळगाव</p>
            </div>
          </div>
        </div>

        {/* Informative notices footer inside space limit */}
        <div className="mt-6 bg-[#f8fafc] border border-slate-200/50 rounded-3xl p-5 text-slate-600 print:hidden text-xs">
          <div className="space-y-1">
            <h4 className="font-extrabold text-slate-800 flex items-center gap-1.5 text-xs uppercase tracking-wide">
              <ShieldAlert className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
              कार्यालयीन डेटा स्थानिक संचिका सुरक्षा (Data Security & Caching)
            </h4>
            <p className="leading-relaxed">
              जळगाव महसूल सुरक्षा मार्गदर्शिकेनुसार प्रविष्ट केलेला सुरक्षित डेटा तात्काळ तुमच्या स्थानिक ब्राउझर कॅश (Local Storage Cache) मध्ये जतन केला जातो. त्यामुळे पृष्ठ रीलोड किंवा रिफ्रेश केले तरी डेटा कॅशमध्ये सुरक्षित राहील.
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Inline AI Copilot Tab */}
      <div className={`md:hidden mt-3 ${mobileTab === 'chat' ? 'block' : 'hidden'}`}>
        <ChatSystem
          chatMessages={chatMessages}
          activeIdentity={activeIdentity}
          onSendMessage={handleSendMessage}
          onClearChats={handleClearChats}
          meetings={meetings}
          contacts={contacts}
          forceOpen={true}
        />
      </div>

      {/* Floating interactive AI Assistant Drawer (Desktop only) */}
      <div className="hidden md:block">
        <ChatSystem
          chatMessages={chatMessages}
          activeIdentity={activeIdentity}
          onSendMessage={handleSendMessage}
          onClearChats={handleClearChats}
          meetings={meetings}
          contacts={contacts}
        />
      </div>

      {/* 6. Active Modals Dialog list */}
      <AnimatePresence>
        {activeModal === 'new_entry' && (
          <NewMeetingModal
            onClose={() => setActiveModal(null)}
            onSave={handleSaveMeeting}
            nextSrNo={nextSrNo}
          />
        )}

        {activeModal === 'info_db' && (
          <InfoDirectoryModal
            contacts={contacts}
            onClose={() => setActiveModal(null)}
          />
        )}

        {activeModal === 'availability' && (
          <AvailabilityModal
            meetings={meetings}
            onClose={() => setActiveModal(null)}
            mode="availability"
          />
        )}

        {activeModal === 'empty_slots' && (
          <AvailabilityModal
            meetings={meetings}
            onClose={() => setActiveModal(null)}
            mode="empty_slots"
          />
        )}

        {isTemplatesModalOpen && (
          <DeploymentTemplatesModal
            onClose={() => setIsTemplatesModalOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
