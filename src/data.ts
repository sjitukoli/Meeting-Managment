import { Meeting, InfoContact, ChatMessage } from './types';

// Let's create high quality localized administrative contacts for Jalgaon District Command Center
export const initialContacts: InfoContact[] = [
  {
    id: 'c1',
    name: 'श्री. रोहन घुगे (IAS)',
    role: 'जिल्हाधिकारी तथा जिल्हादंडाधिकारी',
    department: 'जिल्हाधिकारी कार्यालय, जळगाव',
    phone: '8275970672',
    email: 'collector.jalgaon@maharashtra.gov.in',
  },
  {
    id: 'c2',
    name: 'डॉ. श्रीमंत हरकर',
    role: 'अपर जिल्हाधिकारी जळगाव',
    department: 'जिल्हाधिकारी कार्यालय, जळगाव',
    phone: '7588649230',
    email: 'addcoll.jalgaon@maharashtra.gov.in',
  },
  {
    id: 'c3',
    name: 'श्रीमती वैशाली चव्हाण',
    role: 'निवासी उपजिल्हाधिकारी जळगाव',
    department: 'जिल्हाधिकारी कार्यालय, जळगाव',
    phone: '9082535331',
    email: 'rdc.jalgaon@maharashtra.gov.in',
  },
  {
    id: 'c4',
    name: 'श्री. जितेंद्र कुवर',
    role: 'जिल्हा पुनर्वसन अधिकारी जळगाव',
    department: 'जिल्हाधिकारी कार्यालय, जळगाव',
    phone: '7776984028',
    email: 'dro.jalgaon@maharashtra.gov.in',
  },
  {
    id: 'c5',
    name: 'श्री. विजयकुमार ढागे',
    role: 'उपजिल्हाधिकारी राजस्व प्रशासन जळगाव',
    department: 'जिल्हाधिकारी कार्यालय, जळगाव',
    phone: '9146815915',
    email: 'dycollrev.jalgaon@maharashtra.gov.in',
  },
  {
    id: 'c6',
    name: 'श्री. महेश चौधरी',
    role: 'जिल्हा पुरवठा अधिकारी जळगाव',
    department: 'जिल्हाधिकारी कार्यालय, जळगाव',
    phone: '9422781098',
    email: 'dso.jalgaon@maharashtra.gov.in',
  },
  {
    id: 'c7',
    name: 'श्रीमती मंजुषा घाडगे',
    role: 'उपजिल्हाधिकारी रोहयो (EGS)',
    department: 'जिल्हाधिकारी कार्यालय, जळगाव',
    phone: '9552553060',
    email: 'dycollegs.jalgaon@maharashtra.gov.in',
  },
  {
    id: 'c8',
    name: 'श्रीमती अर्चना मोरे',
    role: 'उपजिल्हा निवडणूक अधिकारी जळगाव',
    department: 'जिल्हाधिकारी कार्यालय, जळगाव',
    phone: '7875059160',
    email: 'dydeo.jalgaon@maharashtra.gov.in',
  },
  {
    id: 'c9',
    name: 'श्री. निवृत्ती गायकवाड',
    role: 'उपजिल्हाधिकारी भूसंपादन अधिकारी-१, UTP(H)',
    department: 'जिल्हाधिकारी कार्यालय, जळगाव',
    phone: '9766134918',
    email: 'slao1.jalgaon@maharashtra.gov.in',
  },
  {
    id: 'c10',
    name: 'श्रीमती जयश्री माळी',
    role: 'उपजिल्हाधिकारी भूसंपादन अधिकारी आणि PALAQ',
    department: 'जिल्हाधिकारी कार्यालय, जळगाव',
    phone: '8208879362',
    email: 'slaopalaq.jalgaon@maharashtra.gov.in',
  },
  {
    id: 'c11',
    name: 'श्री. विनय गोसावी',
    role: 'उपविभागीय अधिकारी (SDO) जळगाव',
    department: 'उपविभागीय कार्यालय, जळगाव',
    phone: '8928037928',
    email: 'sdo.jalgaon@maharashtra.gov.in',
  },
  {
    id: 'c12',
    name: 'श्री. भूषण अहिरे',
    role: 'उपविभागीय अधिकारी (SDO) पाचोरा',
    department: 'उपविभागीय कार्यालय, पाचोरा',
    phone: '9730507924',
    email: 'sdo.pachora@maharashtra.gov.in',
  },
  {
    id: 'c13',
    name: 'श्री. मयूर भांगळे',
    role: 'उपविभागीय अधिकारी (SDO) अमळनेर',
    department: 'उपविभागीय कार्यालय, अमळनेर',
    phone: '8956791357',
    email: 'sdo.amalner@maharashtra.gov.in',
  },
  {
    id: 'c14',
    name: 'श्री. बबन काकडे',
    role: 'उपविभागीय अधिकारी (SDO) फैजपूर',
    department: 'उपविभागीय कार्यालय, फैजपूर',
    phone: '9049407872',
    email: 'sdo.faizpur@maharashtra.gov.in',
  },
  {
    id: 'c15',
    name: 'श्री. मनीषकुमार गायकवाड',
    role: 'उपविभागीय अधिकारी (SDO) एरंडोल',
    department: 'उपविभागीय कार्यालय, एरंडोल',
    phone: '9422884486',
    email: 'sdo.erandol@maharashtra.gov.in',
  },
  {
    id: 'c16',
    name: 'श्री. जितेंद्र पाटील',
    role: 'उपविभागीय अधिकारी (SDO) भुसावळ',
    department: 'उपविभागीय कार्यालय, भुसावळ',
    phone: '9763739974',
    email: 'sdo.bhusawal@maharashtra.gov.in',
  },
  {
    id: 'c17',
    name: 'श्री. प्रमोद हिले',
    role: 'उपविभागीय अधिकारी (SDO) चाळीसगाव',
    department: 'उपविभागीय कार्यालय, चाळीसगाव',
    phone: '9403469933',
    email: 'sdo.chalisgaon@maharashtra.gov.in',
  },
  {
    id: 'c18',
    name: 'श्री. रुपेशकुमार सुराणा',
    role: 'तहसीलदार अमळनेर',
    department: 'तहसील कार्यालय, अमळनेर',
    phone: '9763353243',
    email: 'tahsildar.amalner@maharashtra.gov.in',
  },
  {
    id: 'c19',
    name: 'श्री. उल्हास देवरे',
    role: 'तहसीलदार पारोळा',
    department: 'तहसील कार्यालय, पारोळा',
    phone: '7972410020',
    email: 'tahsildar.parola@maharashtra.gov.in',
  },
  {
    id: 'c20',
    name: 'श्री. भाऊसाहेब थोरात',
    role: 'तहसीलदार चोपडा',
    department: 'तहसील कार्यालय, चोपडा',
    phone: '9420422236',
    email: 'tahsildar.chopda@maharashtra.gov.in',
  }
];

// Initial meetings matching the screenshot criteria:
// Screenshot shows 2 total entries ("एकूण नोंदी: 2"), 2 postponed/cancelled ("रद्द/पुढे ढकलल्या: 2"),
// today's meetings: 0, proposed/upcoming: 0, completed: 0.
export const initialMeetings: Meeting[] = [
  {
    id: 'm1',
    srNo: 1,
    date: '2026-05-21', // current local date according to screenshot and metadata
    startTime: '16:00',
    endTime: '16:30',
    subject: 'DEMO2',
    adminMessage: 'VC POSTPONED',
    type: 'ONLINE',
    officerName: 'VERIFYBYJK@GMAIL.COM',
    officerEmail: 'verifybyjk@gmail.com',
    status: 'POSTPONED', // Postponed fits "रद्द/पुढे ढकलल्या"
    joinLink: 'https://meet.google.com/ais-demo-vc2',
  },
  {
    id: 'm2',
    srNo: 2,
    date: '2026-05-21',
    startTime: '11:00',
    endTime: '12:00',
    subject: 'जिल्हास्तरीय पाणी टंचाई आढावा बैठक',
    adminMessage: 'बैठक प्रशासकीय कारणास्तव रद्द करण्यात आली आहे.',
    type: 'IN_PERSON',
    officerName: 'मुख्य कार्यकारी अधिकारी (CEO) जिल्हा परिषद',
    officerEmail: 'ceozp.jalgaon@maharashtra.gov.in',
    status: 'CANCELLED', // Cancelled fits "रद्द/पुढे ढकलल्या"
  }
];

// Initial chats between PA and Magistrate
export const initialChats: ChatMessage[] = [
  {
    id: 'msg1',
    sender: 'PA',
    message: 'नमस्कार सर, आजची "DEMO2" व्हिडिओ कॉन्फरन्स बैठक पुढे ढकलण्यात आली आहे. नवीन वेळ निश्चित करणे आवश्यक आहे.',
    timestamp: '2026-05-21T09:02:00Z',
  },
  {
    id: 'msg2',
    sender: 'MAGISTRATE',
    message: 'ठीक आहे. पाणी टंचाई आढावा बैठकीची फाईल त्वरित सादर करा आणि रिकामे टाईम स्लॉट्स तपासा.',
    timestamp: '2026-05-21T09:05:00Z',
  },
  {
    id: 'msg3',
    sender: 'PA',
    message: 'जी सर, पाणी टंचाई बैठकीची फाईल खाली सोबत जोडली आहे.',
    timestamp: '2026-05-21T09:08:00Z',
    attachmentName: 'water_scarcity_report_jalgaon.pdf',
    attachmentData: 'JVBERi0xLjQKJVRleHQgRmlsZSBzaW11bGF0ZWQgYXMgQmFzZTY0...' // mock pdf data
  }
];
