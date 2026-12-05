/**
 * Demo Mode Schema Stubs — Sem dependência de Drizzle / PostgreSQL
 */

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  role: string;
  createdAt?: Date;
}
export type NewAdminUser = Partial<AdminUser>;

export interface Lead {
  id: string;
  name: string;
  email: string;
  whatsapp?: string | null;
  company?: string | null;
  serviceInterest?: string | null;
  message?: string | null;
  status: string;
  source?: string | null;
  createdAt: Date;
}
export type NewLead = Partial<Lead>;

export interface Member {
  id: string;
  name: string;
  email: string;
  passwordHash?: string;
  tier: string;
  role: string;
  status: string;
  createdAt: Date;
}
export type NewMember = Partial<Member>;

export interface LibraryItem {
  id: string;
  title: string;
  description?: string | null;
  category?: string | null;
  fileUrl?: string | null;
  createdAt: Date;
}
export type NewLibraryItem = Partial<LibraryItem>;

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt?: string | null;
  content: string;
  category?: string | null;
  coverUrl?: string | null;
  author?: string | null;
  published: boolean;
  createdAt: Date;
  updatedAt?: Date;
}
export type NewArticle = Partial<Article>;

export interface AuthSession {
  id: string;
  userId: string;
  token: string;
  expiresAt: Date;
}
export type NewAuthSession = Partial<AuthSession>;

export const adminUsers = {} as any;
export const leads = {} as any;
export const members = {} as any;
export const libraryItems = {} as any;
export const articles = {} as any;
export const authSessions = {} as any;
export const systemSettings = {} as any;
