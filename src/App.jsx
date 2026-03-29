import { TodoProvider } from './context/TodoContext';
import TodoForm from './components/TodoForm';
import TodoFilters from './components/TodoFilters';
import TodoList from './components/TodoList';

function App() {
  return (
    <TodoProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-10 px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-5xl font-bold text-center mb-4 text-gray-800 flex items-center justify-center gap-3">
            📋 Todo React Avançado
          </h1>
          <p className="text-center text-gray-500 mb-10">
            Hooks • Context API • Custom Hook • Memoization
          </p>

          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <TodoForm />
            <TodoFilters />
            <TodoList />
          </div>

          <p className="text-center text-xs text-gray-400 mt-10">
            Feito com ❤️ para praticar React avançado
          </p>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;
