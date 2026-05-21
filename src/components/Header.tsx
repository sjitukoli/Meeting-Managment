import React, { useState, useEffect } from 'react';
import { LogOut, User, Clock, Shield } from 'lucide-react';
import { IdentityType } from '../types';

interface HeaderProps {
  activeIdentity: IdentityType;
  onChangeIdentity: (identity: IdentityType) => void;
  onLogout: () => void;
}

export default function Header({ activeIdentity, onChangeIdentity, onLogout }: HeaderProps) {
  const [timeStr, setTimeStr] = useState('');
  const [emblemSrc, setEmblemSrc] = useState('/emblem.png');

  const emblemFallbacks = [
    '/national_emblem.png',
    '/national-emblem.png',
    'https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg'
  ];

  const handleEmblemError = () => {
    const currentIndex = emblemFallbacks.indexOf(emblemSrc);
    if (currentIndex === -1) {
      setEmblemSrc(emblemFallbacks[0]);
    } else if (currentIndex < emblemFallbacks.length - 1) {
      setEmblemSrc(emblemFallbacks[currentIndex + 1]);
    }
  };

  let userFullName = '';
  let userDesignation = '';
  let avatarColor = 'bg-emerald-600';
  let badgeColor = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';

  if (activeIdentity === 'MAGISTRATE') {
    userFullName = 'श्री. रोहन घुगे (IAS)';
    userDesignation = 'मा. जिल्हाधिकारी तथा जिल्हादंडाधिकारी, जळगाव';
    avatarColor = 'bg-gradient-to-br from-green-600 to-emerald-700';
    badgeColor = 'bg-green-500/20 text-green-300 border-green-500/30';
  } else if (activeIdentity === 'PA') {
    userFullName = 'श्री. मिलिंद कदम';
    userDesignation = 'स्वीय सहाय्यक (PA Officer)';
    avatarColor = 'bg-gradient-to-br from-amber-500 to-orange-600';
    badgeColor = 'bg-amber-500/20 text-amber-300 border-amber-500/30';
  } else if (activeIdentity === 'VC_ENGINEER') {
    userFullName = 'श्री. राहुल सोनवणे';
    userDesignation = 'व्हीसी इंजिनिअर (Dist VC Engineer)';
    avatarColor = 'bg-gradient-to-br from-blue-500 to-indigo-600';
    badgeColor = 'bg-blue-500/20 text-blue-300 border-blue-500/30';
  } else {
    userFullName = 'इतर अधिकारी (Guest Officer)';
    userDesignation = 'अतिथी / अभ्यागत दर्शन (Guest Schedule Viewer)';
    avatarColor = 'bg-gradient-to-br from-slate-500 to-slate-700 bg-slate-600';
    badgeColor = 'bg-slate-500/20 text-slate-300 border-slate-500/30';
  }

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format: hh:mm:ss AM/PM
      let hours = now.getHours();
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // first hour is 12
      const formattedHours = String(hours).padStart(2, '0');

      setTimeStr(`${formattedHours}:${minutes}:${seconds} ${ampm}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="bg-gradient-to-r from-[#0b1f54] via-[#0d2a75] to-[#123c9e] text-white py-3 px-4 sm:px-6 rounded-2xl shadow-xl border border-blue-900 flex flex-col md:flex-row items-center justify-between gap-4 mb-6 relative overflow-hidden">
      {/* Subtly transparent landscape of official building with tri-color filter */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: `url('/collector_office_jalgaon.jpg')` }}
      />

      {/* Left Office Identity Logo + Text */}
      <div className="flex items-center gap-4 relative z-10 w-full md:w-auto">
        {/* Dual branding block: Real office photo frame + Emblem */}
        <div className="relative flex items-center gap-2">
          {/* Real building photo */}
          <div className="w-14 h-14 bg-slate-100 shrink-0 rounded-xl overflow-hidden border border-white/20 shadow-inner flex items-center justify-center">
            <img 
              src="/collector_office_jalgaon.jpg" 
              alt="जिल्हाधिकारी कार्यालय जळगाव" 
              className="w-full h-full object-cover" 
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
          
          {/* Golden Medallion National Emblem */}
          <div className="w-14 h-14 bg-gradient-to-br from-[#fcfdfd] to-[#e6ecef] rounded-full shadow-md border-2 border-amber-400 p-1 flex items-center justify-center shrink-0 overflow-hidden">
            <img 
              src={emblemSrc} 
              alt="State Emblem of India" 
              className="w-full h-full object-contain p-0.5" 
              onError={handleEmblemError}
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="text-left">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-1">
            मा. जिल्हाधिकारी व्यवस्थापन प्रणाली
          </h1>
          <p className="text-xs sm:text-sm text-blue-200/90 font-medium">
            जिल्हाधिकारी कार्यालय जळगाव | District Command Center
          </p>
        </div>
      </div>

      {/* Right Side Settings, Live Time, Profile and Logout */}
      <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 w-full md:w-auto relative z-10 font-sans">
        {/* Secure Logged-in Profile Badge */}
        <div className="flex items-center gap-3 bg-[#0b1f54]/95 border border-blue-700/40 rounded-xl px-3.5 py-1.5 shadow-md">
          <div className={`w-8 h-8 rounded-full ${avatarColor} flex items-center justify-center text-white font-extrabold text-xs shadow border border-white/10 shrink-0`}>
            {userFullName.includes('श्री.') ? userFullName.replace('श्री. ', '')[0] : userFullName[0]}
          </div>
          <div className="text-left leading-normal">
            <div className="text-xs font-bold text-white flex items-center gap-2">
              <span>{userFullName}</span>
              <span className={`text-[9px] px-1.5 py-0.5 rounded-full border ${badgeColor} font-sans font-extrabold tracking-wider`}>
                {activeIdentity === 'MAGISTRATE' ? 'COLLECTOR' : activeIdentity === 'PA' ? 'PA OFFICER' : activeIdentity === 'VC_ENGINEER' ? 'VC ENGINEER' : 'GUEST'}
              </span>
            </div>
            <div className="text-[10px] text-blue-200/80 font-medium">
              {userDesignation}
            </div>
          </div>
        </div>

        {/* Live Clock representation perfectly matching screenshot style */}
        <div className="bg-[#051130] border border-blue-900 px-4 py-1.5 rounded-xl flex items-center gap-2 shadow-inner min-w-[140px] justify-center">
          <Clock className="w-4 h-4 text-amber-300" />
          <span className="text-sm font-bold font-mono tracking-wider text-amber-300">
            {timeStr || '12:00:00 PM'}
          </span>
        </div>

        {/* Log out Button */}
        <button
          onClick={onLogout}
          className="bg-[#d93838] hover:bg-[#b02c2c] text-white px-4 py-1.5 rounded-xl font-semibold text-sm flex items-center gap-1.5 cursor-pointer shadow-md transition-all duration-200"
        >
          <LogOut className="w-4 h-4" />
          लॉगआउट
        </button>
      </div>
    </header>
  );
}
