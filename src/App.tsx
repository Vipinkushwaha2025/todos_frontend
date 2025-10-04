import React, { useState, useEffect } from 'react';
import { Todo, CreateTodoInput, UpdateTodoInput } from './types/Todo';
import { todoApi } from './services/todoApi';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch initial todos on component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setIsLoading(true);
      setError('');
      const fetchedTodos = await todoApi.getAllTodos();
      setTodos(fetchedTodos);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch todos');
      console.error('Error fetching todos:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Add a new todo
  const addTodo = async (newTodoData: CreateTodoInput) => {
    try {
      setError('');
      const newTodo = await todoApi.createTodo(newTodoData);
      setTodos(prevTodos => [newTodo, ...prevTodos]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create todo';
      setError(errorMessage);
      throw err; // Re-throw to let the form handle it
    }
  };

  // Toggle todo completion status
  const toggleTodo = async (id: string, currentStatus: boolean) => {
    try {
      setError('');
      const updatedTodo = await todoApi.toggleTodo(id, currentStatus);
      setTodos(prevTodos =>
        prevTodos.map(todo =>
          todo._id === id ? updatedTodo : todo
        )
      );
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to toggle todo';
      setError(errorMessage);
      throw err; // Re-throw to let the component handle it
    }
  };

  // Update a todo
  const updateTodo = async (id: string, updateData: UpdateTodoInput) => {
    try {
      setError('');
      const updatedTodo = await todoApi.updateTodo(id, updateData);
      setTodos(prevTodos =>
        prevTodos.map(todo =>
          todo._id === id ? updatedTodo : todo
        )
      );
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update todo';
      setError(errorMessage);
      throw err; // Re-throw to let the component handle it
    }
  };

  // Delete a todo
  const deleteTodo = async (id: string) => {
    try {
      setError('');
      await todoApi.deleteTodo(id);
      setTodos(prevTodos => prevTodos.filter(todo => todo._id !== id));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete todo';
      setError(errorMessage);
      throw err; // Re-throw to let the component handle it
    }
  };

  const handleRetry = () => {
    fetchTodos();
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 Todo List App</h1>
        <p>Manage your tasks efficiently with this full-stack TypeScript application</p>
      </header>

      <main className="app-main">
        {/* Global error message */}
        {error && (
          <div className="global-error">
            <div className="error-content">
              <span className="error-text">{error}</span>
              <button onClick={handleRetry} className="retry-button">
                Retry
              </button>
            </div>
          </div>
        )}

        {/* Todo Form */}
        <section className="form-section">
          <TodoForm onSubmit={addTodo} />
        </section>

        {/* Todo List */}
        <section className="list-section">
          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onUpdate={updateTodo}
            isLoading={isLoading}
          />
        </section>
      </main>

      <footer className="app-footer">
        <p>Built with React, TypeScript, Node.js, Express, and MongoDB</p>
      </footer>
    </div>
  );
};

export default App;
