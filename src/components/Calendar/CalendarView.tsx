import React, { useState, useCallback, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarViewProps, CalendarEvent } from './CalendarView.types';
import { MonthView } from './MonthView';
import { WeekView } from './WeekView';

const EventModal = lazy(() => import('./EventModal').then(module => ({ default: module.EventModal })));
import { Button } from '@/components/primitives/Button';
import { useCalendar } from '@/hooks/useCalendar';
import { useEventManager } from '@/hooks/useEventManager';
import { useTheme } from '@/hooks/useTheme';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { getMonthName, getWeekRange } from '@/utils/date.utils';

export const CalendarView: React.FC<CalendarViewProps> = ({
  events: initialEvents = [],
  onEventAdd,
  onEventUpdate,
  onEventDelete,
  initialView = 'month',
  initialDate = new Date(),
}) => {
  const {
    currentDate,
    view,
    selectedDate,
    goToNext,
    goToPrevious,
    goToToday,
    setView,
    setSelectedDate,
  } = useCalendar(initialDate);

  const [storedEvents, setStoredEvents] = useLocalStorage('calendar-events', initialEvents);
  const { events, addEvent, updateEvent, deleteEvent } = useEventManager(storedEvents);
  const { theme, toggleTheme } = useTheme();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | undefined>();

  React.useEffect(() => {
    setStoredEvents(events);
  }, [events, setStoredEvents]);

  React.useEffect(() => {
    setView(initialView);
  }, [initialView, setView]);

  const handleDateClick = useCallback((date: Date) => {
    setSelectedDate(date);
    setEditingEvent(undefined);
    setIsModalOpen(true);
  }, [setSelectedDate]);

  const handleEventClick = useCallback((event: CalendarEvent) => {
    setEditingEvent(event);
    setIsModalOpen(true);
  }, []);

  const handleEventSave = useCallback((eventData: CalendarEvent) => {
    if (editingEvent) {
      updateEvent(editingEvent.id, eventData);
      onEventUpdate(editingEvent.id, eventData);
    } else {
      const newEvent = addEvent(eventData);
      onEventAdd(newEvent);
    }
    setIsModalOpen(false);
    setEditingEvent(undefined);
  }, [editingEvent, addEvent, updateEvent, onEventAdd, onEventUpdate]);

  const handleEventDelete = useCallback((id: string) => {
    deleteEvent(id);
    onEventDelete(id);
    setIsModalOpen(false);
    setEditingEvent(undefined);
  }, [deleteEvent, onEventDelete]);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingEvent(undefined);
    setSelectedDate(null);
  }, [setSelectedDate]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      handleCloseModal();
      return;
    }
    
    if (isModalOpen) return;
    
    switch (e.key) {
      case 'ArrowLeft':
        e.preventDefault();
        goToPrevious();
        break;
      case 'ArrowRight':
        e.preventDefault();
        goToNext();
        break;
      case 'Home':
        e.preventDefault();
        goToToday();
        break;
      case 't':
      case 'T':
        if (!e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          goToToday();
        }
        break;
      case 'm':
      case 'M':
        if (!e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          setView('month');
        }
        break;
      case 'w':
      case 'W':
        if (!e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          setView('week');
        }
        break;
    }
  }, [handleCloseModal, isModalOpen, goToPrevious, goToNext, goToToday, setView]);

  const displayTitle = React.useMemo(() => 
    view === 'month' ? getMonthName(currentDate) : getWeekRange(currentDate),
    [view, currentDate]
  );

  return (
    <div className="calendar-container" onKeyDown={handleKeyDown}>
      <div className="calendar-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <h1 className="calendar-title">
            {displayTitle}
          </h1>
          <button
            className="btn btn-ghost"
            onClick={goToToday}
          >
            Today
          </button>
        </div>
        
        <div className="calendar-controls">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? (
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z"/>
              </svg>
            ) : (
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z"/>
              </svg>
            )}
          </button>
          
          <div className="view-toggle">
            <button
              className={view === 'month' ? 'active' : ''}
              onClick={() => setView('month')}
            >
              Month
            </button>
            <button
              className={view === 'week' ? 'active' : ''}
              onClick={() => setView('week')}
            >
              Week
            </button>
          </div>
          
          <div style={{ display: 'flex', gap: '0.25rem' }}>
            <button
              className="btn btn-ghost"
              onClick={goToPrevious}
              aria-label={`Previous ${view}`}
            >
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              className="btn btn-ghost"
              onClick={goToNext}
              aria-label={`Next ${view}`}
            >
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <motion.div
        key={view}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        {view === 'month' ? (
          <MonthView
            currentDate={currentDate}
            events={events}
            selectedDate={selectedDate}
            onDateClick={handleDateClick}
            onEventClick={handleEventClick}
          />
        ) : (
          <WeekView
            currentDate={currentDate}
            events={events}
            onDateClick={handleDateClick}
            onEventClick={handleEventClick}
          />
        )}
      </motion.div>

      <AnimatePresence>
        {isModalOpen && (
          <Suspense fallback={<div>Loading...</div>}>
            <EventModal
              isOpen={isModalOpen}
              onClose={handleCloseModal}
              onSave={handleEventSave}
              onDelete={editingEvent ? handleEventDelete : undefined}
              event={editingEvent}
              selectedDate={selectedDate}
            />
          </Suspense>
        )}
      </AnimatePresence>
    </div>
  );
};