import React, { useState } from 'react';
import { Task } from '../types';
import TaskForm from './TaskForm';

interface TaskItemProps {
  task: Task;
  onDelete: (id: string) => void;
  onUpdate: (id: string, newTitle: string) => void;
  onToggleComplete: (id: string) => void;
}

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
);

const PencilIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.536L16.732 3.732z" />
    </svg>
);

const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);


const TaskItem: React.FC<TaskItemProps> = ({ task, onDelete, onUpdate, onToggleComplete }) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdate = (newTitle: string) => {
    onUpdate(task.id, newTitle);
    setIsEditing(false);
  };
  
  if (isEditing) {
    return (
      <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md">
        <TaskForm 
          onAddTask={handleUpdate}
          initialTitle={task.title}
          onCancel={() => setIsEditing(false)}
          isEditing={true}
        />
      </div>
    );
  }

  return (
    <div className={`
      p-4 rounded-xl shadow-lg transition-all duration-300 flex items-center gap-4
      ${task.isCompleted 
        ? 'bg-white/60 dark:bg-slate-800/50 opacity-70' 
        : 'bg-white dark:bg-slate-800'
      }
    `}>
      <button 
        onClick={() => onToggleComplete(task.id)} 
        className={`
          flex-shrink-0 w-7 h-7 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all duration-300
          ${task.isCompleted 
            ? 'bg-green-500 border-green-500 text-white' 
            : 'border-slate-300 dark:border-slate-600 hover:border-sky-500 dark:hover:border-sky-400'
          }
        `}
        aria-label={task.isCompleted ? 'Mark as incomplete' : 'Mark as complete'}
      >
        {task.isCompleted && <CheckIcon />}
      </button>

      <div className="flex-grow">
        <p className={`
          font-medium text-slate-800 dark:text-slate-100 transition-colors
          ${task.isCompleted ? 'line-through text-slate-400 dark:text-slate-500' : ''}
        `}>
          {task.title}
        </p>
      </div>

      <div className="flex-shrink-0 flex items-center gap-2">
        <button
          onClick={() => setIsEditing(true)}
          className="p-2 rounded-full text-slate-400 hover:bg-slate-100 hover:text-sky-500 dark:hover:bg-slate-700 dark:hover:text-sky-400 transition-colors"
          aria-label="Edit task"
        >
          <PencilIcon />
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="p-2 rounded-full text-slate-400 hover:bg-slate-100 hover:text-red-500 dark:hover:bg-slate-700 dark:hover:text-red-500 transition-colors"
          aria-label="Delete task"
        >
          <TrashIcon />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
