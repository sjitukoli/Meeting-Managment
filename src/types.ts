export type MeetingType = 'ONLINE' | 'IN_PERSON' | 'TELEPHONE' | 'VISIT';
export type MeetingStatus = 'PROPOSED' | 'COMPLETED' | 'CANCELLED' | 'POSTPONED';

export interface Meeting {
  id: string;
  srNo: number;
  date: string; // format YYYY-MM-DD
  startTime: string; // format HH:MM
  endTime: string; // format HH:MM
  subject: string;
  adminMessage?: string;
  type: MeetingType;
  officerName: string;
  officerEmail: string;
  status: MeetingStatus;
  joinLink?: string;
  attachmentName?: string;
  attachmentData?: string; // base64 string
}

export type IdentityType = 'MAGISTRATE' | 'PA' | 'VC_ENGINEER' | 'GEMINI' | 'GUEST';

export interface ChatMessage {
  id: string;
  sender: IdentityType;
  message: string;
  timestamp: string; // ISO string
  attachmentName?: string;
  attachmentData?: string; // base64 string
}

export interface InfoContact {
  id: string;
  name: string;
  role: string;
  department: string;
  phone: string;
  email: string;
}

export interface TimeSlot {
  time: string; // format HH:MM
  label: string; // display e.g. "10:00 AM"
  meetingId?: string;
  isCustomBlock?: boolean;
  notes?: string;
}
