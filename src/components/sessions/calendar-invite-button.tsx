'use client';

import { Button } from '@/components/ui/button';
import { Calendar, Download } from 'lucide-react';
import { generateICS, downloadICS, generateGoogleCalendarURL } from '@/lib/calendar-ics';
import type { BibleSchoolSession } from '@/types';

interface CalendarInviteButtonProps {
  session: BibleSchoolSession;
  userEmail?: string;
  userName?: string;
}

export function CalendarInviteButton({
  session,
  userEmail,
  userName = 'CLM Member',
}: CalendarInviteButtonProps) {
  const handleDownloadICS = () => {
    const event = {
      uid: `session-${session.id}-${Date.now()}`,
      summary: session.title,
      description: `${session.description || ''}\n\nJoin link: ${session.meetingLink}`,
      startDate: new Date(session.startDatetime),
      endDate: new Date(session.endDatetime),
      location: session.location || session.meetingLink || undefined,
      url: session.meetingLink,
      organizer: {
        name: "Ken's Training Institute",
        email: 'kenstraining04@gmail.com',
      },
      attendees: userEmail ? [
        {
          name: userName,
          email: userEmail,
        },
      ] : undefined,
    };

    const icsContent = generateICS(event);
    const filename = `clm-session-${session.id}-${session.title.replace(/[^a-z0-9]/gi, '-').toLowerCase()}.ics`;
    downloadICS(icsContent, filename);
  };

  const handleGoogleCalendar = () => {
    const event = {
      uid: `session-${session.id}`,
      summary: session.title,
      description: `${session.description || ''}\n\nJoin link: ${session.meetingLink}`,
      startDate: new Date(session.startDatetime),
      endDate: new Date(session.endDatetime),
      location: session.location || session.meetingLink || undefined,
      url: session.meetingLink,
    };

    const url = generateGoogleCalendarURL(event);
    window.open(url, '_blank');
  };

  return (
    <div className="flex gap-2 flex-wrap">
      <Button variant="outline" size="sm" onClick={handleDownloadICS}>
        <Download className="h-4 w-4 mr-2" />
        Download ICS
      </Button>
      <Button variant="outline" size="sm" onClick={handleGoogleCalendar}>
        <Calendar className="h-4 w-4 mr-2" />
        Add to Google Calendar
      </Button>
    </div>
  );
}

