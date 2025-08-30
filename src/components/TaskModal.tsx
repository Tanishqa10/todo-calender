import React from 'react';
import { X } from 'lucide-react';
import { format } from 'date-fns';
import { Task } from '../types';
import { TaskList } from './TaskList';
import { TaskForm } from './TaskForm';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDate: Date | null;
  tasks: Task[];
  onAddTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
  onDeleteTask: (id: string) => void;
}

export function TaskModal({
  isOpen,
  onClose,
  selectedDate,
  tasks,
  onAddTask,
  onUpdateTask,
  onDeleteTask
}: TaskModalProps) {
  const [showForm, setShowForm] = React.useState(false);
  const [editingTask, setEditingTask] = React.useState<Task | null>(null);

  if (!isOpen || !selectedDate) return null;

  const dateStr = format(selectedDate, 'yyyy-MM-dd');
  const dateTasks = tasks.filter(task => task.date === dateStr);

  const handleAddTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    onAddTask(taskData);
    setShowForm(false);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleUpdateTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    if (editingTask) {
      onUpdateTask(editingTask.id, taskData);
      setEditingTask(null);
      setShowForm(false);
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  const handleModalClose = () => {
    setShowForm(false);
    setEditingTask(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">
            Tasks for {format(selectedDate, 'MMMM d, yyyy')}
          </h2>
          <button
            onClick={handleModalClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
          {showForm ? (
            <div className="p-6">
              <TaskForm
                task={editingTask}
                selectedDate={selectedDate}
                onSubmit={editingTask ? handleUpdateTask : handleAddTask}
                onCancel={handleCloseForm}
              />
            </div>
          ) : (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-700">
                  {dateTasks.length} task{dateTasks.length !== 1 ? 's' : ''}
                </h3>
                <button
                  onClick={() => setShowForm(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
                >
                  Add Task
                </button>
              </div>

              <TaskList
                tasks={dateTasks}
                onEditTask={handleEditTask}
                onDeleteTask={onDeleteTask}
                onToggleStatus={onUpdateTask}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}