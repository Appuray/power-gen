import { createClient } from "@supabase/supabase-js";

const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL || "";
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY || "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function submitBooking(bookingData: any) {
  const { data, error } = await supabase
    .from("bookings")
    .insert([bookingData]);
  
  if (error) throw error;
  return data;
}

export async function submitContactMessage(messageData: any) {
  const { data, error } = await supabase
    .from("contact_messages")
    .insert([messageData]);
  
  if (error) throw error;
  return data;
}
