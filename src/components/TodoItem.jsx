import React from 'react';

const TodoItem = React.memo(({ todo, onToggle, onDelete }) => {
  // Para testar performance (abra o console)
  console.log(`🔄 Renderizando TodoItem: ${todo.text}`);

  return (
    <div className="flex items-center justify-between px-5 py-4 border-b last:border-none hover:bg-gray-50 transition-colors">
      <div className="flex items-center gap-4 flex-1">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="w-6 h-6 accent-blue-600 cursor-pointer"
        />
        <span
          className={`text-lg ${todo.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}
        >
          {todo.text}
        </span>
      </div>
      <button
        onClick={() => onDelete(todo.id)}
        className="text-red-500 hover:text-red-600 px-4 py-2 text-sm font-medium transition-colors"
      >
        Remover
      </button>
    </div>
  );
});

export default TodoItem;
