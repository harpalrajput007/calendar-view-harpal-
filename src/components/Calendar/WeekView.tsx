import React from 'react';
import { CalendarEvent } from './CalendarView.types';
import { getWeekDays, getShortDayName, getDayNumber, isTodayUtil, createTimeSlots, getEventPosition } from '@/utils/date.utils';
import { getEventsForDate } from '@/utils/event.utils';

interface WeekViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onDateClick: (date: Date) => void;
  onEventClick: (event: CalendarEvent) => void;
}

export const WeekView: React.FC<WeekViewProps> = React.memo(({
  currentDate,
  events,
  onDateClick,
  onEventClick,
}) => {
  const weekDays = getWeekDays(currentDate);
  const timeSlots = createTimeSlots();

  return (
    <div className="week-view">
      <div className="week-header">
        <div className="week-time-header"></div>
        {weekDays.map((date) => {
          const isToday = isTodayUtil(date);
          return (
            <div
              key={date.toISOString()}
              className={`week-day-header ${isToday ? 'today' : ''}`}
            >
              <div className="week-day-name">
                {getShortDayName(date)}
              </div>
              <div className={`week-day-number ${isToday ? 'today' : ''}`}>
                {getDayNumber(date)}
              </div>
            </div>
          );
        })}
      </div>

      <div className="week-grid">
        <div className="week-times">
          {Array.from({ length: 24 }, (_, hour) => (
            <div key={hour} className="week-time-slot">
              {hour.toString().padStart(2, '0')}:00
            </div>
          ))}
        </div>

        {weekDays.map((date) => {
          const dayEvents = getEventsForDate(events, date);
          
          return (
            <div
              key={date.toISOString()}
              className="week-day-column"
              onClick={() => onDateClick(date)}
            >
              {Array.from({ length: 24 }, (_, hour) => (
                <div key={hour} className="week-hour-slot" />
              ))}
              
              {dayEvents.map((event) => {
                const { top, height } = getEventPosition(event.startDate, event.endDate);
                return (
                  <div
                    key={event.id}
                    className="week-event"
                    style={{
                      top: `${top}px`,
                      height: `${height}px`,
                      backgroundColor: event.color,
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onEventClick(event);
                    }}
                    title={event.title}
                  >
                    <div className="week-event-title">{event.title}</div>
                    {height > 40 && (
                      <div className="week-event-time">
                        {event.startDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
});