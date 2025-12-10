export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface Step {
  id: number;
  title: string;
  description: string;
  code?: string;
  language?: string;
  note?: string;
}
