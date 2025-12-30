export interface AutomationRule {
  id: string;
  name: string;
  keywords: string[];
  response: string;
  isActive: boolean;
  triggerType: 'comment' | 'dm';
  createdAt: number;
}

export interface UserAccount {
  username: string;
  avatar: string;
  isConnected: boolean;
}

export interface Analytics {
  repliesSent: number;
  activeConversations: number;
  savedHours: number;
}

export type ViewState = 'dashboard' | 'automation' | 'simulation' | 'settings';
