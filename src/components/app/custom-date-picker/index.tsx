'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface DateInfo {
  date: number;
  isCurrentMonth: boolean;
  isPublicHoliday?: boolean;
  isLeave?: boolean;
}

const DatePicker: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1)); // January 2026

  // Public holidays and leaves for January 2026
  const publicHolidays = [14, 26];
  const leaves = [8, 9];

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const getDaysInMonth = (date: Date): DateInfo[] => {
    const year = date.getFullYear();
    const month = date.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days: DateInfo[] = [];
    
    // Previous month days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({
        date: prevMonthLastDay - i,
        isCurrentMonth: false
      });
    }
    
    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        date: i,
        isCurrentMonth: true,
        isPublicHoliday: publicHolidays.includes(i),
        isLeave: leaves.includes(i)
      });
    }
    
    // Next month days
    const remainingDays = 42 - days.length; // 6 rows × 7 days
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        date: i,
        isCurrentMonth: false
      });
    }
    
    return days;
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const days = getDaysInMonth(currentDate);
  const today = new Date();
  const isToday = (date: number) => {
    return date === today.getDate() && 
           currentDate.getMonth() === today.getMonth() && 
           currentDate.getFullYear() === today.getFullYear();
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white rounded-lg shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={handlePrevMonth}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        
        <h2 className="text-lg font-medium text-gray-900">
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h2>
        
        <button
          onClick={handleNextMonth}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
          <div key={day} className="text-center text-sm font-medium text-gray-600 py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2 mb-6">
        {days.map((day, index) => {
          const isTodayDate = day.isCurrentMonth && isToday(day.date);
          
          return (
            <button
              key={index}
              className={`
                aspect-square p-2 text-sm rounded-lg transition-colors relative
                ${!day.isCurrentMonth ? 'text-gray-400' : 'text-gray-900'}
                ${day.isPublicHoliday ? 'bg-pink-200 hover:bg-pink-300' : ''}
                ${day.isLeave ? 'bg-blue-200 hover:bg-blue-300' : ''}
                ${!day.isPublicHoliday && !day.isLeave && day.isCurrentMonth ? 'hover:bg-gray-100' : ''}
                ${!day.isPublicHoliday && !day.isLeave && !day.isCurrentMonth ? 'hover:bg-gray-50' : ''}
                ${isTodayDate ? 'font-bold ring-2 ring-blue-500' : ''}
              `}
            >
              {day.date}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-pink-200 rounded"></div>
          <span className="text-gray-700">Public Holidays</span>
          <span className="text-gray-500 ml-1">02</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-200 rounded"></div>
          <span className="text-gray-700">Leaves</span>
          <span className="text-gray-500 ml-1">02</span>
        </div>
      </div>
    </div>
  );
};

export default DatePicker;