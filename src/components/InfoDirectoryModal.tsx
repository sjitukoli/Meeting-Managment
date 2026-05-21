import React, { useState } from 'react';
import { X, Search, Phone, Mail, Landmark, Check, Copy } from 'lucide-react';
import { InfoContact } from '../types';

interface InfoDirectoryModalProps {
  contacts: InfoContact[];
  onClose: () => void;
}

export default function InfoDirectoryModal({ contacts, onClose }: InfoDirectoryModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState('');

  const filteredContacts = contacts.filter((contact) => {
    const q = searchTerm.toLowerCase();
    return (
      contact.name.toLowerCase().includes(q) ||
      contact.role.toLowerCase().includes(q) ||
      contact.department.toLowerCase().includes(q) ||
      contact.phone.includes(q) ||
      contact.email.toLowerCase().includes(q)
    );
  });

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(''), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs font-sans">
      <div className="relative bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header decoration */}
        <div className="bg-[#008f7a] text-white py-4 px-6 flex items-center justify-between shrink-0">
          <div>
            <h3 className="text-base font-bold flex items-center gap-2">
              <Landmark className="w-5 h-5 text-amber-300" />
              प्रशासकीय माहितीकोष संचिका (Information Directory DB)
            </h3>
            <p className="text-[11px] text-teal-100/90 mt-0.5">
              जिल्हाधिकारी कार्यालय व अधीनस्थ विभागांचे संपर्क तपशील
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 px-2.5 bg-black/20 hover:bg-black/35 rounded-lg text-white font-semibold transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search segment */}
        <div className="p-4 bg-slate-50 border-b border-slate-100 shrink-0">
          <div className="relative">
            <input
              type="text"
              placeholder="अधिकारी, विभाग, पद किंवा दूरध्वनी शोधण्यासाठी टाईप करा..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs border border-slate-200 bg-white focus:ring-2 focus:ring-teal-500 rounded-xl pl-9 pr-3 py-2.5 outline-none transition-all text-slate-800"
            />
            <Search className="w-4.5 h-4.5 text-slate-400 absolute left-3 top-3" />
          </div>
        </div>

        {/* Content list body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3.5">
          {filteredContacts.length === 0 ? (
            <div className="py-12 text-center text-slate-400 font-medium">
              माहितीकोषामध्ये कोणतीही सुसंगत नोंद सापडली नाही.
            </div>
          ) : (
            filteredContacts.map((contact) => (
              <div
                key={contact.id}
                className="p-4 bg-white hover:bg-slate-50/50 border border-slate-150 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all hover:shadow-xs group"
              >
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm group-hover:text-teal-700 transition-colors">
                    {contact.name}
                  </h4>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block mt-0.5">
                    {contact.role}
                  </span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">
                    {contact.department}
                  </span>
                </div>

                {/* Sub contact actions */}
                <div className="flex flex-col sm:items-end gap-1.5 justify-center font-mono w-full sm:w-auto shrink-0 border-t sm:border-0 pt-2 sm:pt-0">
                  {/* Phone action */}
                  <div className="flex items-center gap-1.5 text-xxs text-slate-700 bg-slate-50 border border-slate-200/50 px-2.5 py-1.5 rounded-lg justify-between sm:justify-start">
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-teal-600" />
                      <span>{contact.phone}</span>
                    </div>
                    <button
                      onClick={() => handleCopyText(`phone-${contact.id}`, contact.phone)}
                      className="p-0.5 hover:bg-slate-200 rounded text-slate-405"
                      title="दूरध्वनी कॉपी करा"
                    >
                      {copiedId === `phone-${contact.id}` ? (
                        <Check className="w-3 h-3 text-emerald-600" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </button>
                  </div>

                  {/* Email action */}
                  <div className="flex items-center gap-1.5 text-xxs text-slate-700 bg-slate-50 border border-slate-200/50 px-2.5 py-1.5 rounded-lg justify-between sm:justify-start">
                    <div className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-teal-600" />
                      <span className="lowercase truncate max-w-[150px]">{contact.email}</span>
                    </div>
                    <button
                      onClick={() => handleCopyText(`email-${contact.id}`, contact.email)}
                      className="p-0.5 hover:bg-slate-200 rounded text-slate-405"
                      title="ई-मेल कॉपी करा"
                    >
                      {copiedId === `email-${contact.id}` ? (
                        <Check className="w-3 h-3 text-emerald-600" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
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
