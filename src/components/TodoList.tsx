import React from 'react';
import { Todo, UpdateTodoInput } from '../types/Todo';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string, currentStatus: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onUpdate: (id: string, updateData: UpdateTodoInput) => Promise<void>;
  isLoading?: boolean;
}

const TodoList: React.FC<TodoListProps> = ({ 
  todos, 
  onToggle, 
  onDelete, 
  onUpdate, 
  isLoading = false 
}) => {
  if (isLoading) {
    return (
      <div className="todo-list-container">
        <div className="loading-message">Loading todos...</div>
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div className="todo-list-container">
        <div className="empty-message">
          <h3>No todos yet!</h3>
          <p>Add your first todo using the form above.</p>
        </div>
      </div>
    );
  }

  // Separate completed and incomplete todos
  const incompleteTodos = todos.filter(todo => !todo.completed);
  const completedTodos = todos.filter(todo => todo.completed);

  return (
    <div className="todo-list-container">
      <div className="todo-list-header">
        <h2>Your Todos</h2>
        <div className="todo-stats">
          <span className="stat">
            Total: {todos.length}
          </span>
          <span className="stat">
            Pending: {incompleteTodos.length}
          </span>
          <span className="stat">
            Completed: {completedTodos.length}
          </span>
        </div>
      </div>

      <div className="todo-list">
        {/* Incomplete todos first */}
        {incompleteTodos.length > 0 && (
          <div className="todo-section">
            <h3 className="section-title">Pending Tasks</h3>
            <div className="todo-items">
              {incompleteTodos.map(todo => (
                <TodoItem
                  key={todo._id}
                  todo={todo}
                  onToggle={onToggle}
                  onDelete={onDelete}
                  onUpdate={onUpdate}
                />
              ))}
            </div>
          </div>
        )}

        {/* Completed todos */}
        {completedTodos.length > 0 && (
          <div className="todo-section">
            <h3 className="section-title">Completed Tasks</h3>
            <div className="todo-items">
              {completedTodos.map(todo => (
                <TodoItem
                  key={todo._id}
                  todo={todo}
                  onToggle={onToggle}
                  onDelete={onDelete}
                  onUpdate={onUpdate}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoList;
