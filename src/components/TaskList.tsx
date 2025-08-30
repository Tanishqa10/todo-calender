import React, { useState } from 'react';
import { Edit, Trash2, Check, Clock, AlertTriangle } from 'lucide-react';
import { Task } from '../types';
import { ConfirmDialog } from './ConfirmDialog';

interface TaskListProps {
  tasks: Task[];
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onToggleStatus: (id: string, updates: Partial<Task>) => void;
}

export function TaskList({ tasks, onEditTask, onDeleteTask, onToggleStatus }: TaskListProps) {
  const [deleteTaskId, setDeleteTaskId] = useState<string | null>(null);

  const getStatusIcon = (status: Task['status']) => {
    switch (status) {
      case 'completed':
        return <Check className="w-5 h-5 text-green-600" />;
      case 'due':
        return <AlertTriangle className="w-5 h-5 text-red-600" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-600" />;
    }
  };

  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'completed':
        return 'border-l-green-500 bg-green-50';
      case 'due':
        return 'border-l-red-500 bg-red-50';
      default:
        return 'border-l-yellow-500 bg-yellow-50';
    }
  };

  const handleToggleStatus = (task: Task) => {
    const newStatus = task.status === 'pending' ? 'completed' : 'pending';
    onToggleStatus(task.id, { status: newStatus });
  };

  const handleDeleteConfirm = () => {
    if (deleteTaskId) {
      onDeleteTask(deleteTaskId);
      setDeleteTaskId(null);
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">No tasks for this date</p>
        <p className="text-gray-400 text-sm">Click "Add Task" to get started</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`border-l-4 p-4 rounded-r-lg shadow-sm hover:shadow-md transition-shadow duration-200 ${getStatusColor(task.status)}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  {getStatusIcon(task.status)}
                  <h4 className={`font-semibold text-gray-800 ${task.status === 'completed' ? 'line-through text-gray-600' : ''}`}>
                    {task.title}
                  </h4>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    task.status === 'completed' 
                      ? 'bg-green-100 text-green-800'
                      : task.status === 'due'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                  </span>
                </div>
                <p className={`text-gray-600 text-sm ${task.status === 'completed' ? 'line-through' : ''}`}>
                  {task.description}
                </p>
              </div>
              
              <div className="flex gap-2 flex-shrink-0">
                {task.status !== 'due' && (
                  <button
                    onClick={() => handleToggleStatus(task)}
                    className={`p-2 rounded-lg transition-colors duration-200 ${
                      task.status === 'completed'
                        ? 'bg-yellow-100 hover:bg-yellow-200 text-yellow-700'
                        : 'bg-green-100 hover:bg-green-200 text-green-700'
                    }`}
                    title={task.status === 'completed' ? 'Mark as pending' : 'Mark as completed'}
                  >
                    {task.status === 'completed' ? 
                      <Clock className="w-4 h-4" /> : 
                      <Check className="w-4 h-4" />
                    }
                  </button>
                )}
                <button
                  onClick={() => onEditTask(task)}
                  className="p-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors duration-200"
                  title="Edit task"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeleteTaskId(task.id)}
                  className="p-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors duration-200"
                  title="Delete task"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog
        isOpen={deleteTaskId !== null}
        onClose={() => setDeleteTaskId(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
      />
    </>
  );
}