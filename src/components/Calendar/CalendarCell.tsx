import React, { useCallback } from 'react';
import { CalendarCellProps } from './CalendarView.types';
import { getDayNumber } from '@/utils/date.utils';

export const CalendarCell: React.FC<CalendarCellProps> = React.memo(({
  date,
  events,
  isToday,
  isSelected,
  isCurrentMonth,
  onClick,
  onEventClick,
}) => {
  const dayNumber = getDayNumber(date);
  const visibleEvents = events.slice(0, 3);
  const hasMoreEvents = events.length > 3;

  const handleClick = useCallback(() => {
    onClick(date);
  }, [date, onClick]);

  const handleEventClick = useCallback((event: React.MouseEvent, eventItem: any) => {
    event.stopPropagation();
    onEventClick(eventItem);
  }, [onEventClick]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(date);
    }
  }, [date, onClick]);

  const cellClass = `calendar-cell ${
    !isCurrentMonth ? 'other-month' : ''
  } ${
    isSelected ? 'selected' : ''
  } ${
    isToday ? 'today' : ''
  }`.trim();

  return (
    <div
      className={cellClass}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="gridcell"
      aria-label={`${date.toDateString()}. ${events.length} events.`}
      aria-selected={isSelected}
    >
      <div className="calendar-day-number">
        {isToday ? (
          <span className="today">{dayNumber}</span>
        ) : (
          dayNumber
        )}
      </div>
      
      <div className="calendar-events">
        {visibleEvents.map((event) => (
          <div
            key={event.id}
            className="calendar-event"
            style={{ backgroundColor: event.color }}
            onClick={(e) => handleEventClick(e, event)}
            title={event.title}
          >
            {event.title}
          </div>
        ))}
        {hasMoreEvents && (
          <a
            className="event-more"
            onClick={(e) => {
              e.stopPropagation();
              onClick(date);
            }}
          >
            +{events.length - 3} more
          </a>
        )}
      </div>
    </div>
  );
});