import { useState, useEffect } from 'react';
import { CalendarEvent } from '@/components/Calendar/CalendarView.types';

export const useLocalStorage = (key: string, initialValue: CalendarEvent[]) => {
  const [storedValue, setStoredValue] = useState<CalendarEvent[]>(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item, (key, value) => {
        if (key === 'startDate' || key === 'endDate') {
          return new Date(value);
        }
        return value;
      }) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value: CalendarEvent[]) => {
    try {
      setStoredValue(value);
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  };

  return [storedValue, setValue] as const;
};