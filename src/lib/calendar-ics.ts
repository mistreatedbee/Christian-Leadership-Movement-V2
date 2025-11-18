/**
 * Generate ICS (iCalendar) file content for calendar invites
 */

export interface CalendarEvent {
  uid: string;
  summary: string;
  description: string;
  startDate: Date;
  endDate: Date;
  location?: string;
  url?: string;
  organizer?: {
    name: string;
    email: string;
  };
  attendees?: Array<{
    name: string;
    email: string;
  }>;
}

export function generateICS(event: CalendarEvent): string {
  const formatDate = (date: Date): string => {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  };

  const escape = (text: string): string => {
    return text
      .replace(/\\/g, '\\\\')
      .replace(/,/g, '\\,')
      .replace(/;/g, '\\;')
      .replace(/\n/g, '\\n')
      .replace(/\r/g, '');
  };

  const formatText = (text: string, lineLength = 75): string => {
    let result = '';
    let currentLine = '';
    
    for (let i = 0; i < text.length; i++) {
      currentLine += text[i];
      
      if (currentLine.length >= lineLength) {
        result += currentLine + '\r\n ';
        currentLine = '';
      }
    }
    
    if (currentLine) {
      result += currentLine;
    }
    
    return result || text;
  };

  let ics = 'BEGIN:VCALENDAR\r\n';
  ics += 'VERSION:2.0\r\n';
  ics += 'PRODID:-//Christian Leadership Movement//CLM Platform//EN\r\n';
  ics += 'CALSCALE:GREGORIAN\r\n';
  ics += 'METHOD:REQUEST\r\n';
  ics += 'BEGIN:VEVENT\r\n';
  ics += `UID:${event.uid}\r\n`;
  ics += `DTSTAMP:${formatDate(new Date())}\r\n`;
  ics += `DTSTART:${formatDate(event.startDate)}\r\n`;
  ics += `DTEND:${formatDate(event.endDate)}\r\n`;
  ics += `SUMMARY:${escape(event.summary)}\r\n`;
  ics += `DESCRIPTION:${formatText(escape(event.description))}\r\n`;
  
  if (event.location) {
    ics += `LOCATION:${escape(event.location)}\r\n`;
  }
  
  if (event.url) {
    ics += `URL:${event.url}\r\n`;
  }
  
  if (event.organizer) {
    ics += `ORGANIZER;CN="${escape(event.organizer.name)}":MAILTO:${event.organizer.email}\r\n`;
  }
  
  if (event.attendees && event.attendees.length > 0) {
    event.attendees.forEach((attendee) => {
      ics += `ATTENDEE;CN="${escape(attendee.name)}";RSVP=TRUE:MAILTO:${attendee.email}\r\n`;
    });
  }
  
  ics += 'STATUS:CONFIRMED\r\n';
  ics += 'SEQUENCE:0\r\n';
  ics += 'BEGIN:VALARM\r\n';
  ics += 'TRIGGER:-PT1H\r\n';
  ics += 'ACTION:DISPLAY\r\n';
  ics += `DESCRIPTION:Reminder: ${escape(event.summary)}\r\n`;
  ics += 'END:VALARM\r\n';
  ics += 'END:VEVENT\r\n';
  ics += 'END:VCALENDAR\r\n';

  return ics;
}

export function downloadICS(icsContent: string, filename: string) {
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function generateGoogleCalendarURL(event: CalendarEvent): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.summary,
    dates: `${event.startDate.toISOString().replace(/[-:]/g, '').split('.')[0]}Z/${event.endDate.toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    details: event.description,
  });
  
  if (event.location) {
    params.append('location', event.location);
  }
  
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

