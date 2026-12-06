import { WEDDING_DATA } from '../data/wedding';

/**
 * Build a Google Calendar "Add Event" URL for Fahri & Syarah's wedding.
 * 2026-12-10 08:00 WIB -> 20261210T010000Z
 * 2026-12-10 13:00 WIB -> 20261210T060000Z
 */
export function getGoogleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `The Wedding Premiere: ${WEDDING_DATA.coupleShort}`,
    dates: '20261210T010000Z/20261210T060000Z',
    details: `${WEDDING_DATA.tagline} — Akad (08:00 WIB), Photo Session (10:00 WIB), Mingle (10:30 WIB). Attire Palette: Mahogany, Bottle Green, Cream.`,
    location: WEDDING_DATA.venue.fullAddress,
    ctz: 'Asia/Jakarta',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Trigger download of a standard .ics calendar invite file.
 */
export function downloadIcsFile(): void {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Fahri & Syarah//Wedding Premiere//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:fahri-syarah-20261210@wedding-premiere',
    'DTSTAMP:20261206T060000Z',
    'DTSTART:20261210T010000Z',
    'DTEND:20261210T060000Z',
    `SUMMARY:The Wedding Premiere: ${WEDDING_DATA.coupleShort}`,
    `DESCRIPTION:${WEDDING_DATA.tagline} — 08:00 Akad, 10:00 Photo Session, 10:30 Mingle. Attire: Mahogany, Bottle Green, Cream.`,
    `LOCATION:${WEDDING_DATA.venue.fullAddress}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Wedding-Fahri-Syarah-10-Des-2026.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
