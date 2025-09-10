import React, { useState, useEffect } from 'react';
import { Task } from './types';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const localTasks = window.localStorage.getItem('tasks');
      return localTasks ? JSON.parse(localTasks) : [];
    } catch (error) {
      console.error("Could not parse tasks from localStorage", error);
      return [];
    }
  });

  useEffect(() => {
    window.localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (title: string) => {
    const newTask: Task = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      title,
      isCompleted: false,
    };
    setTasks(prevTasks => [newTask, ...prevTasks]);
  };

  const handleUpdateTask = (id: string, newTitle: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, title: newTitle } : task
    ));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleToggleComplete = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
    ));
  };
  
  const sortedTasks = [...tasks].sort((a, b) => Number(a.isCompleted) - Number(b.isCompleted));

  return (
    <div className="min-h-screen font-sans text-slate-800 dark:text-slate-200 transition-colors duration-500">
      <main className="max-w-2xl mx-auto p-4 sm:p-6 md:p-8">
        <header className="text-center my-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-600 dark:from-sky-300 dark:to-indigo-500">
            Task Master
          </h1>
          <p className="mt-2 text-slate-500 dark:text-slate-400">Organize your day, one task at a time.</p>
        </header>
        
        <div className="bg-white dark:bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-2xl shadow-slate-200/50 dark:shadow-slate-900/50 p-6 mb-8">
          <h2 className="text-xl font-bold mb-4 text-slate-700 dark:text-slate-200">Add New Task</h2>
          <TaskForm onAddTask={handleAddTask} />
        </div>

        <TaskList 
          tasks={sortedTasks} 
          onDeleteTask={handleDeleteTask} 
          onUpdateTask={handleUpdateTask}
          onToggleComplete={handleToggleComplete}
        />
      </main>
    </div>
  );
};

export default App;
