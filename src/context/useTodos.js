import { useContext } from 'react';
import { TodoContext } from './TodoContextValue.js';

export const useTodos = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodos deve ser usado dentro de TodoProvider');
  }
  return context;
};
