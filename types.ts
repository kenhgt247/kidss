export type NavItem = {
  label: string;
  href: string;
  icon?: any;
};

export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: Date;
  isError?: boolean;
};

export interface UserSession {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}