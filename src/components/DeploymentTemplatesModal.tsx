import React, { useState } from 'react';
import { X, Copy, Check, FileCode, Code, Mail, Bell, Sparkles } from 'lucide-react';

interface DeploymentTemplatesModalProps {
  onClose: () => void;
}

export default function DeploymentTemplatesModal({ onClose }: DeploymentTemplatesModalProps) {
  const [activeTab, setActiveTab] = useState<'code_gs' | 'index_html' | 'mail' | 'reminder'>('code_gs');
  const [copied, setCopied] = useState(false);

  // Template texts
  const codeGsText = `/**
 * Google Apps Script (Code.gs) for "जिल्हाधिकारी कार्यालय जळगाव"
 * 
 * Instructions:
 * 1. Open Google Sheet for meetings.
 * 2. Click Extensions > Apps Script.
 * 3. Replace all default code with this and hit Deploy > New Deployment.
 * 4. Choose "Web App", Expose to "Anyone", and authorize permissions.
 * 5. Copy the URL and add it in your environmental Webhook configurations.
 */

var SHEET_NAME = "Meetings";

function doGet(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet(SHEET_NAME);
      // Auto setup header row
      sheet.appendRow(["ID", "SrNo", "Date", "StartTime", "EndTime", "Subject", "AdminMessage", "Type", "OfficerName", "OfficerEmail", "Status", "JoinLink"]);
    }
    
    var data = sheet.getDataRange().getValues();
    var results = [];
    
    // Convert Rows to JSON objects (skipping Header)
    for (var i = 1; i < data.length; i++) {
      var row = data[i];
      if (row[0]) { // Check if ID exists
        results.push({
          id: String(row[0]),
          srNo: Number(row[1]),
          date: String(row[2]),
          startTime: String(row[3]),
          endTime: String(row[4]),
          subject: String(row[5]),
          adminMessage: String(row[6]),
          type: String(row[7]),
          officerName: String(row[8]),
          officerEmail: String(row[9]),
          status: String(row[10]),
          joinLink: String(row[11])
        });
      }
    }
    
    return ContentService.createTextOutput(JSON.stringify(results))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  try {
    var payload = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    
    if (payload.type === "CHAT_MESSAGE") {
      // Store chat logs in a separate tab or log sheet if required
      var logSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("ChatLogs");
      if (!logSheet) {
        logSheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet("ChatLogs");
        logSheet.appendRow(["Timestamp", "Sender", "Message"]);
      }
      logSheet.appendRow([new Date(), payload.sender, payload.message]);
      return ContentService.createTextOutput(JSON.stringify({ status: "success", info: "Chat Log Saved" }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Add/Update Meeting
    var id = payload.id;
    var data = sheet.getDataRange().getValues();
    var foundIndex = -1;
    
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][0]) === String(id)) {
        foundIndex = i + 1; // row index (1-based, off by header)
        break;
      }
    }
    
    var rowData = [
      payload.id,
      payload.srNo,
      payload.date,
      payload.startTime,
      payload.endTime,
      payload.subject,
      payload.adminMessage || "",
      payload.type,
      payload.officerName,
      payload.officerEmail,
      payload.status,
      payload.joinLink || ""
    ];
    
    if (foundIndex !== -1) {
      // Update existing record row
      var range = sheet.getRange(foundIndex, 1, 1, rowData.length);
      range.setValues([rowData]);
    } else {
      // Append new record row
      sheet.appendRow(rowData);
    }
    
    // Auto-trigger government invite notification via email
    if (payload.officerEmail && payload.status === "PROPOSED") {
      sendInvitationEmail(payload);
    }
    
    return ContentService.createTextOutput(JSON.stringify({ status: "success", data: payload }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function sendInvitationEmail(m) {
  var subject = "महसूल पूर्वसूचना: बैठकीचे शासकीय आमंत्रण पत्र - जिल्हाधिकारी कार्यालय जळगाव";
  
  // Custom HTML Email body matching the revenue official specification
  var body = \`
    <div style="font-family: Arial, sans-serif; max-width: 600px; border: 2px solid #0d2a75; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 10px rgba(0,0,0,0.15);">
      <div style="background-gradient: linear-gradient(to right, #0b1f54, #0d2a75); background-color: #0d2a75; color: white; padding: 20px; text-align: center;">
        <h2 style="margin: 0; font-size: 18px; letter-spacing: 1px;">जिल्हाधिकारी कार्यालय जळगाव</h2>
        <p style="margin: 5px 0 0; font-size: 13px; color: #facc15;">मा. जिल्हाधिकारी व्यवस्थापन प्रणाली (बैठक / VC नोंदणी प्रणाली)</p>
      </div>
      <div style="padding: 25px; background-color: #fcfcfc; color: #334155; line-height: 1.6;">
        <p style="font-size: 14px; font-weight: bold; color: #0d2a75;">महोदय / महोदया,</p>
        <p style="font-size: 13px;">मा. जिल्हाधिकारी यांच्या दालनात किंवा निश्चित व्हिडिओ कॉन्फरन्सिंगद्वारे खालील सभेचे आयोजन निश्चित करण्यात आले आहे. सर्व संबंधित अधिकाऱ्यांनी वेळेवर उपस्थित राहावे.</p>
        
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0; font-size: 13px; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
          <tr style="background-color: #0d2a75; color: white; font-weight: bold;">
            <td style="padding: 10px; border: 1px solid #e2e8f0;">तपशील सूची (Details)</td>
            <td style="padding: 10px; border: 1px solid #e2e8f0;">माहिती (Information)</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #e2e8f0; font-weight: bold; background-color: #f8fafc; width: 35%;">बैठक अनु क्रमांक</td>
            <td style="padding: 10px; border: 1px solid #e2e8f0;">\${m.srNo}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #e2e8f0; font-weight: bold; background-color: #f8fafc;">आयोजित विषय</td>
            <td style="padding: 10px; border: 1px solid #e2e8f0; font-weight: bold; color: #0f172a;">\${m.subject}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #e2e8f0; font-weight: bold; background-color: #f8fafc;">तारीख व वेळ</td>
            <td style="padding: 10px; border: 1px solid #e2e8f0;">\${m.date} | \${m.startTime} - \${m.endTime}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #e2e8f0; font-weight: bold; background-color: #f8fafc;">माध्यम (Type)</td>
            <td style="padding: 10px; border: 1px solid #e2e8f0;">\${m.type}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #e2e8f0; font-weight: bold; background-color: #f8fafc;">जॉईन लिंक (VC Link)</td>
            <td style="padding: 10px; border: 1px solid #e2e8f0;"><a href="\${m.joinLink || 'https://meet.google.com'}" style="color: #2563eb; font-weight: bold;">\${m.joinLink || 'थेट जॉईन करा'}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #e2e8f0; font-weight: bold; background-color: #f8fafc;">प्रशासकीय संदेश/टिप्पणी</td>
            <td style="padding: 10px; border: 1px solid #e2e8f0; font-style: italic; color: #ea580c;">\${m.adminMessage || "-"}</td>
          </tr>
        </table>
        
        <p style="font-size: 11px; color: #64748b; margin-top: 30px; border-top: 1px dashed #cbd5e1; padding-top: 12px; text-align: center;">
          हा ई-मेल मा. जिल्हाधिकारी व्यवस्थापन प्रणालीद्वारे स्वयंचलित पाठविला गेला आहे. कृपया रिप्लाय करू नका.<br>
          <b>जिल्हाधिकारी कार्यालय जळगाव - माहिती व तंत्रज्ञान सेल</b>
        </p>
      </div>
    </div>
  \`;
  
  MailApp.sendEmail({
    to: m.officerEmail,
    subject: subject,
    htmlBody: body
  });
}`;

  const indexHtmlText = `<!DOCTYPE html>
<html lang="mr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>मा. जिल्हाधिकारी व्यवस्थापन प्रणाली - जळगाव</title>
  <!-- Tailwind CSS Play CDN for testing -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Google Font - Inter & Space Grotesk -->
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Inter', sans-serif; }
  </style>
</head>
<body class="bg-slate-50 min-h-screen text-slate-800">
  <header class="bg-[#0d2a75] text-white p-6 shadow-md flex justify-between items-center">
    <div class="flex items-center gap-3">
      <div class="w-12 h-12 bg-white rounded-full flex items-center justify-center font-black text-amber-600 text-xl shadow">ज</div>
      <div>
        <h1 class="text-xl font-bold">मा. जिल्हाधिकारी व्यवस्थापन प्रणाली</h1>
        <p class="text-xs text-blue-200">बैठक / VC नोंदणी प्रणाली | जिल्हा जळगाव </p>
      </div>
    </div>
    <span class="bg-[#10b981] text-xs font-black px-3 py-1.5 rounded-full text-slate-950">सक्रिय (ONLINE)</span>
  </header>
  <main class="max-w-7xl mx-auto p-6">
    <div id="loading" class="text-center py-20 text-slate-500 font-bold">
      कृपया थांबा, डेटा लोड होत आहे...
    </div>
  </main>
</body>
</html>`;

  const mailTemplateText = `विषय: बैठकीचे शासकीय आमंत्रण पत्र - जिल्हाधिकारी कार्यालय जळगाव (महसूल विभाग)

महोदय / महोदया,

मा. जिल्हाधिकारी, जळगाव यांच्या निर्देशानुसार आपणास कळविण्यात येते की, खालील विषयावर नियोजित बैठकीमध्ये आपल्या उपस्थितीची नोंद अत्यावश्यक आहे:

------------------------------------------------------------------
[ शासकीय बैठक नियत विवरण ]
------------------------------------------------------------------
• अनुक्रमांक: {SrNo}
• बैठकीचा विषय: {Subject}
• दिनांक: {Date}
• वेळ: {StartTime} ते {EndTime}
• माध्यम (Platform): {Type} (ONLINE VC / IN_PERSON)
• व्हिडिओ कॉन्फरन्स जॉइन लिंक: {JoinLink}
• मा. जिल्हाधिकारी कार्यालयाची विशेष सुचना: {AdminMessage}
------------------------------------------------------------------

सर्व संबंधित तहसीलदार, उपविभागीय अधिकारी (SDO) व विभागप्रमुखांना याद्वारे सभेला ठरवून दिलेल्या वेळेत संबंधित कागदपत्रांसह हजर राहण्याचे निर्देश देण्यात येत आहेत.

आपला नम्र,
स्वीय सहाय्यक (PA),
मा. जिल्हाधिकारी कार्यालय जळगाव
दूरध्वनी: (०२५७) २२२८४००`;

  const reminderTemplateText = `[ तात्काळ शासकीय बैठकीचे स्मरणपत्र - जिल्हाधिकारी कार्यालय जळगाव ]

तारीख: {Date}
वेळ: {StartTime}

आपल्या विभागाशी संबंधित महत्त्वाची बैठक - "{Subject}" - थोड्याच वेळात मा. जिल्हाधिकारी यांच्या अध्यक्षतेखाली सुरू होत आहे. 

कृपया तात्काळ व्हिडिओ कॉन्फरन्स जॉईन लिंकवर क्लिक करून बैठकीला उपस्थित व्हावे.
VC लिंक: {JoinLink}

- माहिती व तंत्रज्ञान शाखा,
जिल्हाधिकारी कार्यालय जळगाव.
दूरध्वनी: (०२५७) २२२८४००`;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const getActiveText = () => {
    if (activeTab === 'code_gs') return codeGsText;
    if (activeTab === 'index_html') return indexHtmlText;
    if (activeTab === 'mail') return mailTemplateText;
    return reminderTemplateText;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs font-sans">
      <div className="relative bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col h-[85vh] text-white">
        {/* Header */}
        <div className="py-4 px-6 bg-[#0b1f54] border-b border-slate-800 flex items-center justify-between shrink-0">
          <div>
            <h3 className="text-base font-bold flex items-center gap-2">
              <FileCode className="w-5 h-5 text-amber-300" />
              प्रणाली परिनियोजन मसुदा व कोड (System Deployment & Code Templates)
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">
              स्वतंत्र होस्टिंग किंवा गुगल शीट एकत्रीकरणासाठी लागणारे अधिकृत टेम्पलेट्स
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 px-2.5 bg-slate-800 hover:bg-slate-700/80 border border-slate-700 rounded-lg text-slate-300 font-semibold transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switching list */}
        <div className="flex bg-slate-950 border-b border-slate-800 p-2 shrink-0 overflow-x-auto gap-2">
          <button
            onClick={() => setActiveTab('code_gs')}
            className={`px-4 py-2 text-xs font-extrabold rounded-xl transition duration-150 flex items-center gap-1.5 shrink-0 ${
              activeTab === 'code_gs' ? 'bg-[#0d2a75] text-amber-300 shadow' : 'text-slate-405 text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Code className="w-3.5 h-3.5 text-blue-400" />
            1. Google Apps Script (Code.gs)
          </button>
          <button
            onClick={() => setActiveTab('index_html')}
            className={`px-4 py-2 text-xs font-extrabold rounded-xl transition duration-150 flex items-center gap-1.5 shrink-0 ${
              activeTab === 'index_html' ? 'bg-[#0d2a75] text-amber-300 shadow' : 'text-slate-405 text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <FileCode className="w-3.5 h-3.5 text-emerald-400" />
            2. Deployment index.html
          </button>
          <button
            onClick={() => setActiveTab('mail')}
            className={`px-4 py-2 text-xs font-extrabold rounded-xl transition duration-150 flex items-center gap-1.5 shrink-0 ${
              activeTab === 'mail' ? 'bg-[#0d2a75] text-amber-300 shadow' : 'text-slate-405 text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Mail className="w-3.5 h-3.5 text-purple-400" />
            3. Mail invitation Template (मसुदा)
          </button>
          <button
            onClick={() => setActiveTab('reminder')}
            className={`px-4 py-2 text-xs font-extrabold rounded-xl transition duration-150 flex items-center gap-1.5 shrink-0 ${
              activeTab === 'reminder' ? 'bg-[#0d2a75] text-amber-300 shadow' : 'text-slate-405 text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Bell className="w-3.5 h-3.5 text-orange-400" />
            4. SMS/Email Reminder (स्मरणपत्र)
          </button>
        </div>

        {/* Informative Guidance banner */}
        <div className="px-5 py-3.5 bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-transparent border-b border-slate-800 flex items-center gap-2.5 text-xs text-amber-200 shrink-0 select-none">
          <Sparkles className="w-4.5 h-4.5 text-amber-300 shrink-0" />
          <span>
            {activeTab === 'code_gs' && 'हे कोड गुगल स्प्रेडशीटच्या ‘ॲप्स स्क्रिप्ट’ (Script Editor) मध्ये पेस्ट करून ‘वेब ॲप’ स्वरूपात परिनियोजित (Deploy) करा.'}
            {activeTab === 'index_html' && 'स्वतंत्र शासकीय सर्व्हर किंवा एनआयसी डिझाइनसाठी वापरता येणारी सुटसुटीत इंडेक्स फाईल रचना.'}
            {activeTab === 'mail' && 'एसडीओ (SDO) व तहसीलदारांना पाठविले जाणारे अधिकृत मराठी बैठक आमंत्रण पत्र.'}
            {activeTab === 'reminder' && 'सत्र सुरू होण्यापूर्वी बैठकीत जॉईन होण्यासाठी पाठविले जाणारे अलर्ट स्मरणपत्र.'}
          </span>
        </div>

        {/* Text Area display with Copy Actions */}
        <div className="flex-1 overflow-hidden flex flex-col bg-slate-950 p-4">
          <div className="flex justify-end mb-2.5">
            <button
              onClick={() => handleCopy(getActiveText())}
              className="flex items-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-750 border border-slate-700/80 hover:border-slate-600 font-extrabold text-[#facc15] hover:text-amber-300 rounded-xl text-xs transition duration-150 active:scale-95 cursor-pointer shadow-sm"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-450 text-emerald-400 shrink-0" />
                  यशस्वी कॉपी झाले!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" />
                  टेम्पलेट कॉपी करा (Copy Template)
                </>
              )}
            </button>
          </div>

          <div className="flex-1 overflow-auto rounded-3xl border border-slate-800 bg-slate-900 p-4 shadow-inner">
            <pre className="font-mono text-xs text-slate-300 leading-relaxed whitespace-pre-wrap select-all">
              {getActiveText()}
            </pre>
          </div>
        </div>

        {/* Form control feet */}
        <div className="p-4 bg-slate-900 border-t border-slate-800 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-bold transition duration-100 cursor-pointer text-slate-350"
          >
            बंद करा (Close)
          </button>
        </div>
      </div>
    </div>
  );
}
