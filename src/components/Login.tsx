import React, { useState } from 'react';
import { Lock, ShieldCheck, KeyRound, CornerDownLeft, RefreshCw, Landmark, User } from 'lucide-react';
import { motion } from 'motion/react';
import { IdentityType } from '../types';

interface LoginProps {
  onLoginSuccess: (role: IdentityType) => void;
}

export default function Login({ onLoginSuccess }: LoginProps) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleKeyPress = (num: string) => {
    setError('');
    if (pin.length < 4) {
      setPin(prev => prev + num);
    }
  };

  const handleBackspace = () => {
    setError('');
    setPin(prev => prev.slice(0, -1));
  };

  const handleClear = () => {
    setError('');
    setPin('');
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    let role: IdentityType | null = null;
    if (pin === '0101' || pin === '1234') {
      role = 'MAGISTRATE';
    } else if (pin === '0202') {
      role = 'PA';
    } else if (pin === '0303') {
      role = 'VC_ENGINEER';
    }

    if (role) {
      localStorage.setItem('magistrate_session', role);
      onLoginSuccess(role);
    } else {
      setError('अवैध पीन! कृपया अचूक शासकीय पीन प्रविष्ट करा (उदा. 0101, 0202, 0303)');
      setPin('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-slate-950 p-4 overflow-hidden">
      {/* Official Government Office Background Image with color overlay fallback */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40 transition-opacity duration-1000"
        style={{ 
          backgroundImage: `url('/collector_office_jalgaon.jpg'), radial-gradient(ellipse at top right, rgb(15, 32, 90), rgb(15, 23, 42), rgb(2, 6, 23))` 
        }}
      ></div>

      {/* Decorative Tri-color government status indicator bar */}
      <div className="absolute top-0 left-0 right-0 h-1.5 flex z-20">
        <div className="flex-1 h-full bg-[#ff9933]"></div>
        <div className="flex-1 h-full bg-white"></div>
        <div className="flex-1 h-full bg-[#138808]"></div>
      </div>

      {/* Decorative Background Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-25 pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative w-full max-w-md bg-slate-900/90 backdrop-blur-2xl border border-slate-700/60 rounded-3xl p-8 shadow-2xl overflow-hidden"
      >
        {/* Glow effect */}
        <div className="absolute -top-32 -left-32 w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-25 pointer-events-none"></div>
        <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-emerald-600 rounded-full blur-[100px] opacity-20 pointer-events-none"></div>

        {/* Header Emblem */}
        <div className="flex flex-col items-center text-center mb-8 relative z-10">
          <div className="w-20 h-20 bg-gradient-to-br from-[#0d2a75] to-blue-800 border-2 border-amber-300 shadow-inner rounded-full flex items-center justify-center p-3 mb-4">
            {/* Dynamic Ashoka Emblem SVG representation */}
            <svg viewBox="0 0 100 100" className="w-full h-full text-amber-300" fill="currentColor">
              <path d="M50 15 C35 15, 30 35, 30 50 C30 70, 42 85, 50 85 C58 85, 70 70, 70 50 C70 35, 65 15, 50 15 Z" fill="currentColor" opacity="0.1" />
              <path d="M50 10 L50 90 M40 90 L60 90" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              <circle cx="50" cy="30" r="12" fill="currentColor" opacity="0.9" />
              <path d="M42 42 L58 42 M41 54 L59 54 M44 66 L56 66 M46 78 L54 78" stroke="currentColor" strokeWidth="3" />
              <circle cx="50" cy="30" r="4" fill="#ea580c" />
              <circle cx="50" cy="85" r="5" fill="#15803d" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold tracking-normal text-white font-sans">
            मा. जिल्हाधिकारी व्यवस्थापन प्रणाली
          </h1>
          <p className="text-slate-400 text-xs mt-1 font-mono tracking-wider">
            DISTRICT COMMAND CENTER • JALGAON
          </p>
          <div className="h-0.5 w-24 bg-gradient-to-r from-transparent via-amber-300 to-transparent mt-3"></div>
        </div>

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
          <div className="space-y-2">
            <label className="block text-center text-sm font-semibold text-slate-300">
              सुरक्षित प्रविष्टी पीन (Security Access PIN)
            </label>
            <div className="flex justify-center space-x-3 my-4">
              {[0, 1, 2, 3].map((index) => (
                <div
                  key={index}
                  className={`w-4 h-4 rounded-full border-2 transition-all duration-200 ${
                    pin.length > index
                      ? 'bg-amber-300 border-amber-300 scale-110 shadow-[0_0_8px_rgba(252,211,77,0.5)]'
                      : 'border-slate-500 bg-transparent'
                  }`}
                />
              ))}
            </div>
            {error ? (
              <p className="text-red-400 text-sm text-center font-medium animate-pulse">{error}</p>
            ) : (
              <div className="text-slate-400 text-xxs text-center space-y-1 font-sans">
                <p className="font-semibold text-slate-300">शासकीय सुरक्षित लॉगीन चॅनेल</p>
                <div className="text-[11px] text-slate-500 leading-tight">
                  कृपया अचूक ४-अंकी शासकीय सुरक्षित पीन प्रविष्ट करा.
                </div>
              </div>
            )}
          </div>

          {/* Touch PinPad */}
          <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => handleKeyPress(num)}
                className="h-14 bg-slate-700/40 hover:bg-slate-700/80 active:bg-slate-600 border border-slate-600/40 hover:border-slate-500 rounded-2xl flex items-center justify-center text-xl font-bold text-white transition-all duration-100"
              >
                {num}
              </button>
            ))}
            <button
              type="button"
              onClick={handleClear}
              className="h-14 bg-red-650/20 hover:bg-red-950/40 text-red-400 hover:text-red-300 border border-red-900/30 rounded-2xl flex items-center justify-center text-sm font-semibold transition-all duration-100"
            >
              CLEAR
            </button>
            <button
              type="button"
              onClick={() => handleKeyPress('0')}
              className="h-14 bg-slate-700/40 hover:bg-slate-700/80 active:bg-slate-600 border border-slate-600/40 hover:border-slate-500 rounded-2xl flex items-center justify-center text-xl font-bold text-white transition-all duration-100"
            >
              0
            </button>
            <button
              type="button"
              onClick={handleBackspace}
              className="h-14 bg-slate-700/40 hover:bg-slate-700/80 text-slate-300 rounded-2xl flex items-center justify-center transition-all duration-100"
            >
              <CornerDownLeft className="w-5 h-5" />
            </button>
          </div>

          <button
            type="submit"
            disabled={pin.length < 4}
            className="w-full h-12 bg-gradient-to-r from-blue-700 to-blue-600 hover:from-blue-600 hover:to-blue-500 disabled:from-slate-700 disabled:to-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-white shadow-lg shadow-blue-900/20 font-bold rounded-2xl flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer"
          >
            <ShieldCheck className="w-5 h-5" />
            लॉगिन करा (Secure Access)
          </button>

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-slate-800"></div>
            <span className="flex-shrink mx-4 text-[10px] text-slate-500 uppercase tracking-widest font-black">किंवा (OR)</span>
            <div className="flex-grow border-t border-slate-800"></div>
          </div>

          <button
            type="button"
            onClick={() => {
              localStorage.setItem('magistrate_session', 'GUEST');
              onLoginSuccess('GUEST');
            }}
            className="w-full h-12 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold rounded-2xl flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer shadow-sm hover:scale-101 hover:text-white"
          >
            <User className="w-4.5 h-4.5 text-amber-300" />
            अभ्यागत प्रवेश (Guest Mode / Other Officers)
          </button>
        </form>

        {/* Footer info */}
        <div className="mt-8 text-center text-slate-500 text-xxs tracking-normal font-mono relative z-10">
          SECURE CHANNEL • JALGAON COMMAND DESK v1.2
        </div>
      </motion.div>
    </div>
  );
}
