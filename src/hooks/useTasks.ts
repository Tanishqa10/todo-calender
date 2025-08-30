import { useState, useEffect } from 'react';
import { format, isPast, startOfDay } from 'date-fns';
import { Task } from '../types';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('calendar-tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('calendar-tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Update overdue tasks
  useEffect(() => {
    const updateOverdueTasks = () => {
      setTasks(prevTasks => 
        prevTasks.map(task => {
          const taskDate = new Date(task.date);
          const today = startOfDay(new Date());
          
          if (task.status === 'pending' && isPast(taskDate) && taskDate < today) {
            return { ...task, status: 'due' as const };
          }
          return task;
        })
      );
    };

    updateOverdueTasks();
    
    // Check for overdue tasks every minute
    const interval = setInterval(updateOverdueTasks, 60000);
    return () => clearInterval(interval);
  }, []);

  const addTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [...prev, newTask]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(prev =>
      prev.map(task => (task.id === id ? { ...task, ...updates } : task))
    );
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask
  };
}