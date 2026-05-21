import React, { useState, useRef } from 'react';
import { Send, Paperclip, FileText, Download, Shield, Trash2, Sparkles, Loader2, Bot, Minimize2 } from 'lucide-react';
import { ChatMessage, IdentityType, Meeting, InfoContact } from '../types';

interface ChatSystemProps {
  chatMessages: ChatMessage[];
  activeIdentity: IdentityType;
  onSendMessage: (messageText: string, file?: { name: string; data: string }, sender?: IdentityType) => void;
  onClearChats: () => void;
  meetings: Meeting[];
  contacts: InfoContact[];
  forceOpen?: boolean;
}

export default function ChatSystem({
  chatMessages,
  activeIdentity,
  onSendMessage,
  onClearChats,
  meetings,
  contacts,
  forceOpen = false
}: ChatSystemProps) {
  const [inputText, setInputText] = useState('');
  const [attachedFile, setAttachedFile] = useState<{ name: string; data: string } | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAttachedFile({
          name: file.name,
          data: reader.result // Base64 data string
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() && !attachedFile) return;

    onSendMessage(inputText, attachedFile || undefined);
    setInputText('');
    setAttachedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAskGemini = async (e: React.MouseEvent) => {
    e.preventDefault();
    const userPrompt = inputText.trim();
    if (!userPrompt) return;

    // Send the user prompt first
    onSendMessage(userPrompt, attachedFile || undefined);
    setInputText('');
    setAttachedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    
    setIsAiLoading(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userPrompt,
          contextMeetings: meetings,
          contextContacts: contacts,
        }),
      });
      const data = await response.json();
      if (data.text) {
        onSendMessage(data.text, undefined, 'GEMINI');
      } else if (data.error) {
        onSendMessage(`त्रुटी: ${data.error}`, undefined, 'GEMINI');
      } else {
        onSendMessage("क्षमस्व, सर्व्हरकडून कोणताही प्रतिसाद मिळाला नाही.", undefined, 'GEMINI');
      }
    } catch (err: any) {
      console.error(err);
      onSendMessage(`जोडणी अपयशी झाली. कृपया वरील 'Google Sheet Sync' चिन्हाजवळ API गुगल की योग्य असल्याची खात्री करा किंवा सर्व्हर पुन्हा सुरू करा.`, undefined, 'GEMINI');
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleDownloadBase64 = (fileName: string, base64Data: string) => {
    const link = document.createElement('a');
    link.href = base64Data;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString('mr-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
    } catch (e) {
      return '';
    }
  };

  const [isOpen, setIsOpen] = useState(false);

  const shouldShowChat = isOpen || forceOpen;

  return (
    <>
      {/* Floating launcher bubble button - hidden if forceOpen is active */}
      {!shouldShowChat && !forceOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3.5 bg-gradient-to-r from-blue-900 to-[#0e2c73] hover:from-blue-800 hover:to-[#0b245e] text-white rounded-full shadow-[0_10px_35px_rgba(13,42,115,0.48)] border border-blue-600 cursor-pointer hover:scale-105 active:scale-95 transition-all group duration-200 print:hidden"
          id="chat-floating-balloon"
        >
          <div className="relative">
            <Bot className="w-5.5 h-5.5 text-amber-300 animate-pulse" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-slate-900 animate-ping"></span>
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-slate-900"></span>
          </div>
          <span className="text-[12.5px] font-black tracking-wide font-sans text-amber-5
 leading-none">
            शासकीय AI कॉ-पायलट व चॅट
            {chatMessages.length > 0 && (
              <span className="inline-flex ml-2.5 bg-amber-500 text-slate-950 font-black text-[10px] w-5 h-5 rounded-full items-center justify-center animate-bounce shadow">
                {chatMessages.length}
              </span>
            )}
          </span>
        </button>
      )}

      {/* Expanded chat card - dynamically switches style from fixed float to inline native tab */}
      {shouldShowChat && (
        <div
          id="chat-and-sharing"
          className={
            forceOpen
              ? "relative w-full h-[520px] bg-slate-900 border border-slate-800 rounded-3xl text-white overflow-hidden flex flex-col hover:border-slate-700/80 transition-all duration-300 print:hidden animate-fade-in"
              : "fixed bottom-6 right-6 z-50 w-full sm:w-[410px] max-w-[calc(100vw-32px)] bg-slate-900 border border-slate-800 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.55)] text-white overflow-hidden flex flex-col max-h-[580px] hover:border-slate-700/80 transition-all duration-300 print:hidden animate-fade-in"
          }
        >
          {/* Header element */}
          <div className="bg-[#0b1f54] border-b border-slate-800 p-4 shrink-0">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#0d2a75] to-blue-800 border border-amber-300/40 flex items-center justify-center shadow-inner">
                  <Bot className="w-4.5 h-4.5 text-amber-300 animate-pulse" />
                </div>
                <div>
                  <h2 className="text-xs font-black text-slate-100 flex items-center gap-1.5 uppercase tracking-wide">
                    सुरक्षित AI कॉ-पायलट
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                  </h2>
                  <p className="text-[10px] text-slate-400 font-sans">जळगाव कमांड डेस्क • सुरक्षित संपर्क</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onClearChats}
                  className="px-2 py-1 bg-slate-800 hover:bg-slate-705 border border-slate-700 rounded-lg text-[9px] font-bold text-slate-300 flex items-center gap-1 cursor-pointer transition-colors"
                  title="संभाषण इतिहास पुसा"
                >
                  <Trash2 className="w-3 h-3" />
                  पुसा
                </button>
                {!forceOpen && (
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 bg-slate-800/80 hover:bg-slate-700 border border-slate-700 rounded-lg text-slate-400 hover:text-white cursor-pointer transition-all"
                    title="मनिमाइज करा (Minimize)"
                  >
                    <Minimize2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Messages grid stream */}
          <div 
            className={`flex-1 overflow-y-auto p-4 bg-slate-950/85 flex flex-col gap-3 scroll-smooth ${
              forceOpen ? "min-h-[220px]" : "min-h-[160px] max-h-[250px]"
            }`}
          >
            {chatMessages.length === 0 ? (
              <div className="my-auto text-center py-10 text-slate-500 text-xs font-medium leading-relaxed px-5">
                अद्याप संवाद नाही. खाली संदेश किंवा बैठक नोंदी लिहून AI ला मसुदा लिहायला सांगा.
              </div>
            ) : (
              chatMessages.map((msg) => {
                const isSelf = msg.sender === activeIdentity;
                
                let senderLabel = '';
                if (msg.sender === 'MAGISTRATE') {
                  senderLabel = 'मा. जिल्हाधिकारी';
                } else if (msg.sender === 'PA') {
                  senderLabel = 'स्वीय सहाय्यक (PA)';
                } else if (msg.sender === 'VC_ENGINEER') {
                  senderLabel = 'व्हीसी इंजिनिअर';
                } else if (msg.sender === 'GEMINI') {
                  senderLabel = 'मा. जिल्हाधिकारी AI सहाय्यक';
                }

                const isGemini = msg.sender === 'GEMINI';

                return (
                  <div
                    key={msg.id}
                    className={`max-w-[88%] flex flex-col gap-1 ${
                      isSelf ? 'self-end items-end' : 'self-start items-start'
                    }`}
                  >
                    {/* Identification */}
                    <span className={`text-[8.5px] font-bold tracking-wider px-1 flex items-center gap-1 ${isGemini ? 'text-amber-400' : 'text-slate-400'}`}>
                      {isGemini && <Bot className="w-3 h-3 text-amber-405 shrink-0" />}
                      {senderLabel}
                    </span>

                    {/* Chat Bubble text */}
                    <div
                      className={`p-2.5 rounded-2xl shadow-xs text-[11.5px] leading-relaxed whitespace-pre-wrap ${
                        isSelf
                          ? 'bg-[#0d2a75] text-white rounded-tr-none border border-blue-750'
                          : isGemini
                          ? 'bg-gradient-to-r from-teal-980 to-[#0e2c26] text-emerald-100 rounded-tl-none border border-teal-800 shadow-[0_0_8px_rgba(20,184,166,0.1)]'
                          : 'bg-slate-800 text-slate-100 rounded-tl-none border border-slate-700/60'
                      }`}
                    >
                      <p>{msg.message}</p>

                      {/* File rendering inside bubble */}
                      {msg.attachmentName && msg.attachmentData && (
                        <div className="mt-2 bg-black/40 border border-white/10 p-1.5 rounded-xl flex items-center justify-between gap-3">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <FileText className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                            <span className="truncate text-[9.5px] font-mono text-slate-350">
                              {msg.attachmentName}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDownloadBase64(msg.attachmentName!, msg.attachmentData!)}
                            className="p-1 hover:bg-white/10 rounded text-amber-300 cursor-pointer transition-colors shrink-0"
                            title="मसुदा डाउनलोड करा (Direct Download)"
                          >
                            <Download className="w-3 h-3 animate-pulse" />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Clock label */}
                    <span className="text-[8px] text-slate-500 font-mono italic px-1">
                      {formatTime(msg.timestamp)}
                    </span>
                  </div>
                );
              })
            )}

            {/* AI Active loader */}
            {isAiLoading && (
              <div className="self-start flex flex-col gap-1 items-start max-w-[85%] animate-pulse">
                <span className="text-[8.5px] font-bold text-amber-450 flex items-center gap-1">
                  <Loader2 className="w-3 h-3 animate-spin text-amber-405 shrink-0" />
                  प्रशासकीय AI डेस्क शोधत आहे...
                </span>
                <div className="p-2.5 bg-teal-950/40 text-slate-400 border border-teal-900/20 rounded-2xl rounded-tl-none text-[11px] leading-relaxed">
                  महसूल माहिती संकलित व विश्लेषित केली जात आहे...
                </div>
              </div>
            )}
          </div>

          {/* Prompt pills box */}
          <div className="p-3 bg-slate-900 shrink-0 border-t border-slate-800/80 space-y-1.5">
            <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 block px-1">जलद पर्याय (Suggested Prompts)</span>
            <div className="flex flex-wrap gap-1">
              <button
                type="button"
                onClick={() => setInputText("आजचे कोणते रिकामे टाईम स्लॉट्स (Free Slots) उपलब्ध आहेत?")}
                className="px-2 py-1 bg-slate-800 hover:bg-slate-750 hover:text-white text-[9.5px] text-amber-250 border border-slate-705 rounded-lg transition-all duration-150 cursor-pointer flex-1 text-center truncate"
              >
                ⏱️ रिकामे स्लॉट्स?
              </button>
              <button
                type="button"
                onClick={() => setInputText("पाणी टंचाई आढावा बैठकीचा इंग्रजी आणि मराठीत सरकारी ईमेलचा मसुदा तयार करा.")}
                className="px-2 py-1 bg-slate-800 hover:bg-slate-750 hover:text-white text-[9.5px] text-teal-250 border border-slate-705 rounded-lg transition-all duration-150 cursor-pointer flex-1 text-center truncate"
              >
                💧 पाणी टंचाई मसुदा?
              </button>
              <button
                type="button"
                onClick={() => setInputText("आजच्या सर्व दैनिक बैठकांचा आढावा घेऊन संक्षिप्त सारांश द्या.")}
                className="px-2 py-1 bg-slate-800 hover:bg-slate-755 hover:text-white text-[9.5px] text-pink-250 border border-slate-705 rounded-lg transition-all duration-150 cursor-pointer flex-1 text-center truncate"
              >
                📝 बैठका सारांश?
              </button>
            </div>
          </div>

          {/* Message form box */}
          <form onSubmit={handleSend} className="p-3 bg-slate-900 shrink-0 border-t border-slate-800 space-y-2.5">
            {attachedFile && (
              <div className="bg-[#111a29] border border-blue-900/60 p-2 rounded-xl flex items-center justify-between text-[10.5px] text-blue-200">
                <div className="flex items-center gap-1.5 min-w-0">
                  <FileText className="w-3.5 h-3.5 text-amber-300 shrink-0 animate-bounce" />
                  <span className="truncate">
                    फाइल: <strong className="font-mono text-white">{attachedFile.name}</strong>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setAttachedFile(null)}
                  className="text-slate-400 hover:text-white px-1.5 py-0.5 rounded hover:bg-slate-800 cursor-pointer text-[10px]"
                >
                  रद्द
                </button>
              </div>
            )}

            <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800 focus-within:border-slate-700 transition-colors">
              <input
                type="text"
                required={!attachedFile}
                placeholder={
                  activeIdentity === 'MAGISTRATE'
                    ? 'शासकीय संदेश किंवा AI ला काहीही विचारा...'
                    : 'प्रशासकीय संदेश किंवा AI ला विचारा...'
                }
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 bg-transparent border-none text-[11px] text-white focus:outline-none pl-2.5 py-1.5 placeholder:text-slate-650 font-sans"
                disabled={isAiLoading}
              />

              {/* Attachment clipper */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="p-1.5 text-slate-450 hover:text-white hover:bg-slate-800 rounded-lg cursor-pointer transition-all disabled:opacity-30"
                title="दस्तऐवज/फाईल जोडा"
                disabled={isAiLoading}
              >
                <Paperclip className="w-4 h-4" />
              </button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
                disabled={isAiLoading}
              />

              {/* Sparkle AI trigger */}
              <button
                type="button"
                onClick={handleAskGemini}
                disabled={isAiLoading || !inputText.trim()}
                className="p-1.5 bg-gradient-to-br from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 disabled:from-slate-850 disabled:to-slate-850 disabled:opacity-35 text-white rounded-lg font-bold cursor-pointer transition-all"
                title="✨ AI कॉ-पायलट"
              >
                <Sparkles className="w-3.5 h-3.5 text-yellow-100" />
              </button>

              {/* Submit trigger */}
              <button
                type="submit"
                disabled={isAiLoading}
                className="p-1.5 bg-blue-700 hover:bg-blue-600 disabled:bg-slate-850 disabled:opacity-35 text-white rounded-lg font-bold cursor-pointer transition-all"
                title="संदेश पाठवा"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
