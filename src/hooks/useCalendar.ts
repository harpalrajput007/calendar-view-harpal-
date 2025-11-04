import { useState, useCallback } from 'react';
import { CalendarState, CalendarView } from '@/components/Calendar/CalendarView.types';
import { navigateMonth, navigateWeek } from '@/utils/date.utils';

export const useCalendar = (initialDate: Date = new Date()) => {
  const [state, setState] = useState<CalendarState>({
    currentDate: initialDate,
    view: 'month',
    selectedDate: null,
  });

  const goToNextMonth = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentDate: navigateMonth(prev.currentDate, 'next'),
    }));
  }, []);

  const goToPreviousMonth = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentDate: navigateMonth(prev.currentDate, 'prev'),
    }));
  }, []);

  const goToNextWeek = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentDate: navigateWeek(prev.currentDate, 'next'),
    }));
  }, []);

  const goToPreviousWeek = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentDate: navigateWeek(prev.currentDate, 'prev'),
    }));
  }, []);

  const goToToday = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentDate: new Date(),
    }));
  }, []);

  const setView = useCallback((view: CalendarView) => {
    setState(prev => ({
      ...prev,
      view,
    }));
  }, []);

  const setSelectedDate = useCallback((date: Date | null) => {
    setState(prev => ({
      ...prev,
      selectedDate: date,
    }));
  }, []);

  const setCurrentDate = useCallback((date: Date) => {
    setState(prev => ({
      ...prev,
      currentDate: date,
    }));
  }, []);

  const goToNext = useCallback(() => {
    if (state.view === 'month') {
      goToNextMonth();
    } else {
      goToNextWeek();
    }
  }, [state.view, goToNextMonth, goToNextWeek]);

  const goToPrevious = useCallback(() => {
    if (state.view === 'month') {
      goToPreviousMonth();
    } else {
      goToPreviousWeek();
    }
  }, [state.view, goToPreviousMonth, goToPreviousWeek]);

  return {
    ...state,
    goToNext,
    goToPrevious,
    goToToday,
    setView,
    setSelectedDate,
    setCurrentDate,
  };
};