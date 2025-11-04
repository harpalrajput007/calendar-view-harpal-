import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, isToday, isSameMonth, addDays, subDays, addMonths, subMonths, addWeeks, subWeeks } from 'date-fns';

export const formatDate = (date: Date, formatStr: string = 'yyyy-MM-dd'): string => {
  return format(date, formatStr);
};

export const isSameDayUtil = (date1: Date, date2: Date): boolean => {
  return isSameDay(date1, date2);
};

export const isTodayUtil = (date: Date): boolean => {
  return isToday(date);
};

export const isSameMonthUtil = (date: Date, monthDate: Date): boolean => {
  return isSameMonth(date, monthDate);
};

export const getCalendarGrid = (date: Date): Date[] => {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  
  return eachDayOfInterval({ start: calendarStart, end: calendarEnd });
};

export const getWeekDays = (date: Date): Date[] => {
  const weekStart = startOfWeek(date);
  const weekEnd = endOfWeek(date);
  
  return eachDayOfInterval({ start: weekStart, end: weekEnd });
};

export const navigateMonth = (date: Date, direction: 'next' | 'prev'): Date => {
  return direction === 'next' ? addMonths(date, 1) : subMonths(date, 1);
};

export const navigateWeek = (date: Date, direction: 'next' | 'prev'): Date => {
  return direction === 'next' ? addWeeks(date, 1) : subWeeks(date, 1);
};

export const getMonthName = (date: Date): string => {
  return format(date, 'MMMM yyyy');
};

export const getWeekRange = (date: Date): string => {
  const weekStart = startOfWeek(date);
  const weekEnd = endOfWeek(date);
  return `${format(weekStart, 'MMM d')} - ${format(weekEnd, 'MMM d, yyyy')}`;
};

export const getDayName = (date: Date): string => {
  return format(date, 'EEEE');
};

export const getShortDayName = (date: Date): string => {
  return format(date, 'EEE');
};

export const getDayNumber = (date: Date): number => {
  return date.getDate();
};

export const createTimeSlots = (): string[] => {
  const slots: string[] = [];
  for (let hour = 0; hour < 24; hour++) {
    slots.push(`${hour.toString().padStart(2, '0')}:00`);
    slots.push(`${hour.toString().padStart(2, '0')}:30`);
  }
  return slots;
};

export const getEventPosition = (startDate: Date, endDate: Date): { top: number; height: number } => {
  const startHour = startDate.getHours();
  const startMinute = startDate.getMinutes();
  const endHour = endDate.getHours();
  const endMinute = endDate.getMinutes();
  
  const startPosition = (startHour * 60 + startMinute) / 30;
  const endPosition = (endHour * 60 + endMinute) / 30;
  const duration = endPosition - startPosition;
  
  return {
    top: startPosition * 24,
    height: Math.max(duration * 24, 24)
  };
};