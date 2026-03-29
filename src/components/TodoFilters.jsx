import { useTodos } from '../context/useTodos';

const TodoFilters = () => {
  const { filter, setFilter } = useTodos();

  const options = [
    { value: 'all', label: 'Todas' },
    { value: 'pending', label: 'Pendentes' },
    { value: 'completed', label: 'Concluídas' },
  ];

  return (
    <div className="flex gap-2 mb-6">
      {options.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => setFilter(value)}
          className={`flex-1 py-3 px-6 rounded-2xl text-sm font-semibold transition-all ${
            filter === value
              ? 'bg-blue-600 text-white shadow'
              : 'bg-white border border-gray-300 hover:bg-gray-100'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default TodoFilters;
