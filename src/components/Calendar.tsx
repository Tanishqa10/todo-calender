import React from 'react';
import Calendar from 'react-calendar';
import { format, isSameDay } from 'date-fns';
import { Task, CalendarTileProperties } from '../types';
import 'react-calendar/dist/Calendar.css';

interface CalendarComponentProps {
  tasks: Task[];
  onDateClick: (date: Date) => void;
  selectedDate: Date | null;
}

export function CalendarComponent({ tasks, onDateClick, selectedDate }: CalendarComponentProps) {
  const getTasksForDate = (date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return tasks.filter(task => task.date === dateStr);
  };

  const getTaskCountByStatus = (date: Date) => {
    const dateTasks = getTasksForDate(date);
    return {
      pending: dateTasks.filter(task => task.status === 'pending').length,
      completed: dateTasks.filter(task => task.status === 'completed').length,
      due: dateTasks.filter(task => task.status === 'due').length,
      total: dateTasks.length
    };
  };

  const tileContent = ({ date, view }: CalendarTileProperties) => {
    if (view !== 'month') return null;
    
    const counts = getTaskCountByStatus(date);
    if (counts.total === 0) return null;

    return (
      <div className="flex flex-wrap gap-1 mt-1 justify-center">
        {counts.pending > 0 && (
          <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-yellow-500 rounded-full">
            {counts.pending}
          </span>
        )}
        {counts.completed > 0 && (
          <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-green-500 rounded-full">
            {counts.completed}
          </span>
        )}
        {counts.due > 0 && (
          <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full">
            {counts.due}
          </span>
        )}
      </div>
    );
  };

  const tileClassName = ({ date }: CalendarTileProperties) => {
    const counts = getTaskCountByStatus(date);
    const isSelected = selectedDate && isSameDay(date, selectedDate);
    
    let className = 'calendar-tile hover:bg-blue-50 transition-colors duration-200 ';
    
    if (counts.total > 0) {
      className += 'has-tasks ';
    }
    
    if (isSelected) {
      className += 'selected-date bg-blue-100 ';
    }
    
    return className;
  };

  return (
    <div className="calendar-container bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Task Calendar</h2>
      <Calendar
        onClickDay={onDateClick}
        tileContent={tileContent}
        tileClassName={tileClassName}
        className="mx-auto border-0 w-full max-w-md"
      />
      <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-600 justify-center">
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 bg-yellow-500 rounded-full"></span>
          <span>Pending</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 bg-green-500 rounded-full"></span>
          <span>Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 bg-red-500 rounded-full"></span>
          <span>Due</span>
        </div>
      </div>
    </div>
  );
}