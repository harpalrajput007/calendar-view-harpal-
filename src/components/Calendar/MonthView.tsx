import React from 'react';
import { CalendarEvent } from './CalendarView.types';
import { CalendarCell } from './CalendarCell';
import { getCalendarGrid, isTodayUtil, isSameMonthUtil, isSameDayUtil } from '@/utils/date.utils';
import { getEventsForDate } from '@/utils/event.utils';

interface MonthViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  selectedDate: Date | null;
  onDateClick: (date: Date) => void;
  onEventClick: (event: CalendarEvent) => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const MonthView: React.FC<MonthViewProps> = React.memo(({
  currentDate,
  events,
  selectedDate,
  onDateClick,
  onEventClick,
}) => {
  const calendarDays = React.useMemo(() => getCalendarGrid(currentDate), [currentDate]);
  
  const eventsByDate = React.useMemo(() => {
    const eventMap = new Map<string, CalendarEvent[]>();
    calendarDays.forEach(date => {
      const dateKey = date.toDateString();
      eventMap.set(dateKey, getEventsForDate(events, date));
    });
    return eventMap;
  }, [events, calendarDays]);

  return (
    <div className="calendar-grid" role="grid" aria-label="Calendar">
      <div className="calendar-weekdays" role="row">
        {WEEKDAYS.map((day) => (
          <div key={day} className="calendar-weekday" role="columnheader">
            {day}
          </div>
        ))}
      </div>
      
      <div className="calendar-days">
        {calendarDays.map((date, index) => {
          const dateKey = date.toDateString();
          const dayEvents = eventsByDate.get(dateKey) || [];
          const isToday = isTodayUtil(date);
          const isCurrentMonth = isSameMonthUtil(date, currentDate);
          const isSelected = selectedDate ? isSameDayUtil(date, selectedDate) : false;

          return (
            <CalendarCell
              key={dateKey}
              date={date}
              events={dayEvents}
              isToday={isToday}
              isSelected={isSelected}
              isCurrentMonth={isCurrentMonth}
              onClick={onDateClick}
              onEventClick={onEventClick}
            />
          );
        })}
      </div>
    </div>
  );
});