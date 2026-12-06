import { createClient, type RealtimeChannel } from '@supabase/supabase-js';
import type { WishEntry } from '../data/wedding';

export interface RsvpWishRow {
  id: string;
  name: string;
  attendance: 'hadir' | 'tidak_hadir';
  guests: number;
  message: string;
  created_at: string;
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('YOUR_PROJECT_REF') &&
    !supabaseAnonKey.includes('YOUR_SUPABASE_ANON_PUBLIC_KEY'),
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

export function formatRelativeTimeId(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;

  const diffSeconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diffSeconds < 45) return 'Baru saja';

  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes} menit lalu`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} jam lalu`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays} hari lalu`;

  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function mapRowToWishEntry(row: RsvpWishRow): WishEntry {
  return {
    id: row.id,
    name: row.name,
    attendance: row.attendance,
    guests: row.guests,
    message: row.message,
    createdAt: formatRelativeTimeId(row.created_at),
  };
}

export async function fetchRsvpWishes(): Promise<WishEntry[]> {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('rsvp_wishes')
    .select('id, name, attendance, guests, message, created_at')
    .order('created_at', { ascending: false })
    .limit(200);

  if (error) {
    throw new Error(error.message);
  }

  return (data as RsvpWishRow[]).map(mapRowToWishEntry);
}

export interface CreateRsvpInput {
  name: string;
  attendance: 'hadir' | 'tidak_hadir';
  guests: number;
  message: string;
}

export async function createRsvpWish(
  input: CreateRsvpInput,
): Promise<WishEntry> {
  if (!supabase) {
    throw new Error('Supabase belum dikonfigurasi.');
  }

  const payload = {
    name: input.name.trim(),
    attendance: input.attendance,
    guests: input.attendance === 'hadir' ? input.guests : 0,
    message: input.message.trim(),
  };

  const { data, error } = await supabase
    .from('rsvp_wishes')
    .insert(payload)
    .select('id, name, attendance, guests, message, created_at')
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return mapRowToWishEntry(data as RsvpWishRow);
}

export function subscribeToRsvpWishes(
  onNewWish: (wish: WishEntry) => void,
): (() => void) | null {
  if (!supabase) return null;

  const channel: RealtimeChannel = supabase
    .channel('rsvp-wishes-live')
    .on(
      'postgres_changes',
      { event: 'INSERT', schema: 'public', table: 'rsvp_wishes' },
      (payload) => {
        const row = payload.new as RsvpWishRow;
        if (row?.id) {
          onNewWish(mapRowToWishEntry(row));
        }
      },
    )
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
}
