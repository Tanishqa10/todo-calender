import React, { useState } from 'react';
import { CalendarComponent } from './components/Calendar';
import { TaskModal } from './components/TaskModal';
import { useTasks } from './hooks/useTasks';
import { CalendarIcon } from 'lucide-react';

function App() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { tasks, addTask, updateTask, deleteTask } = useTasks();

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedDate(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-blue-600 rounded-xl">
              <CalendarIcon className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              TaskFlow Calendar
            </h1>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Organize your tasks with our intuitive calendar interface. Click on any date to manage your tasks efficiently.
          </p>
        </header>

        <div className="max-w-4xl mx-auto">
          <CalendarComponent
            tasks={tasks}
            onDateClick={handleDateClick}
            selectedDate={selectedDate}
          />
        </div>

        <TaskModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          selectedDate={selectedDate}
          tasks={tasks}
          onAddTask={addTask}
          onUpdateTask={updateTask}
          onDeleteTask={deleteTask}
        />
      </div>
    </div>
  );
}

export default App;