import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type LeadType =
  | 'LANDOWNER'
  | 'INVESTOR'
  | 'HOTEL_BRAND_OPERATOR'
  | 'FINANCIAL_PARTNER'
  | 'STRATEGIC_PARTNER'
  | 'GENERAL_ENQUIRY';

export async function submitLead(
  leadType: LeadType,
  data: {
    name: string;
    email: string;
    phone?: string;
    company?: string;
    message?: string;
    [key: string]: unknown;
  }
): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await supabase.from('lead_submissions').insert({
      lead_type: leadType,
      name: data.name,
      email: data.email,
      phone: data.phone ?? null,
      company: data.company ?? null,
      message: data.message ?? null,
      form_data: data,
    });
    if (error) return { success: false, error: error.message };
    return { success: true };
  } catch {
    return { success: false, error: 'Unable to submit at this time. Please try again later.' };
  }
}

export async function subscribeNewsletter(
  name: string,
  email: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await supabase.from('newsletter_subscribers').insert({
      name: name || null,
      email,
    });
    if (error) {
      if (error.code === '23505') return { success: true };
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch {
    return { success: false, error: 'Unable to subscribe at this time. Please try again later.' };
  }
}
