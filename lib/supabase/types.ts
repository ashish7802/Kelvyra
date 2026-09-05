export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type LeadStatus =
  | 'new'
  | 'contacted'
  | 'qualified'
  | 'proposal_sent'
  | 'won'
  | 'lost'
  | 'archived';

export type LeadPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Database {
  public: {
    Tables: {
      leads: {
        Row: {
          id: string;
          full_name: string;
          email: string;
          phone: string | null;
          company_name: string | null;
          website_url: string | null;
          service_interests: string[];
          budget_range: string;
          timeline: string;
          business_challenge: string | null;
          project_description: string;
          referral_source: string | null;
          privacy_consent: boolean;
          status: LeadStatus;
          score: number;
          priority: LeadPriority;
          scoring_reasons: string[];
          ai_summary: string | null;
          assigned_to: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          full_name: string;
          email: string;
          phone?: string | null;
          company_name?: string | null;
          website_url?: string | null;
          service_interests?: string[];
          budget_range: string;
          timeline: string;
          business_challenge?: string | null;
          project_description: string;
          referral_source?: string | null;
          privacy_consent?: boolean;
          status?: LeadStatus;
          score?: number;
          priority?: LeadPriority;
          scoring_reasons?: string[];
          ai_summary?: string | null;
          assigned_to?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          email?: string;
          phone?: string | null;
          company_name?: string | null;
          website_url?: string | null;
          service_interests?: string[];
          budget_range?: string;
          timeline?: string;
          business_challenge?: string | null;
          project_description?: string;
          referral_source?: string | null;
          privacy_consent?: boolean;
          status?: LeadStatus;
          score?: number;
          priority?: LeadPriority;
          scoring_reasons?: string[];
          ai_summary?: string | null;
          assigned_to?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      lead_activities: {
        Row: {
          id: string;
          lead_id: string;
          activity_type: string;
          description: string;
          metadata: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          lead_id: string;
          activity_type: string;
          description: string;
          metadata?: Json;
          created_at?: string;
        };
        Update: {
          id?: string;
          lead_id?: string;
          activity_type?: string;
          description?: string;
          metadata?: Json;
          created_at?: string;
        };
      };
      lead_notes: {
        Row: {
          id: string;
          lead_id: string;
          note: string;
          created_by: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          lead_id: string;
          note: string;
          created_by?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          lead_id?: string;
          note?: string;
          created_by?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      portfolio_projects: {
        Row: {
          id: string;
          slug: string;
          title: string;
          summary: string;
          challenge: string;
          solution: string;
          deliverables: string[];
          technologies: string[];
          image_url: string | null;
          project_url: string | null;
          featured: boolean;
          published: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          summary: string;
          challenge: string;
          solution: string;
          deliverables?: string[];
          technologies?: string[];
          image_url?: string | null;
          project_url?: string | null;
          featured?: boolean;
          published?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          title?: string;
          summary?: string;
          challenge?: string;
          solution?: string;
          deliverables?: string[];
          technologies?: string[];
          image_url?: string | null;
          project_url?: string | null;
          featured?: boolean;
          published?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      site_content: {
        Row: {
          id: string;
          key: string;
          title: string;
          content: Json;
          updated_at: string;
        };
        Insert: {
          id?: string;
          key: string;
          title: string;
          content?: Json;
          updated_at?: string;
        };
        Update: {
          id?: string;
          key?: string;
          title?: string;
          content?: Json;
          updated_at?: string;
        };
      };
    };
  };
}
