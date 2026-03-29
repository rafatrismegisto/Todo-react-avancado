import { useTodos } from '../context/useTodos';
import TodoItem from './TodoItem';

const TodoList = () => {
  const { todos, toggleTodo, deleteTodo } = useTodos();

  console.log('🔄 Renderizando TodoList');

  if (todos.length === 0) {
    return (
      <p className="text-center py-12 text-gray-400 text-lg">
        Nenhuma tarefa por aqui... 🎉
      </p>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-inner divide-y">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
      ))}
    </div>
  );
};

export default TodoList;
