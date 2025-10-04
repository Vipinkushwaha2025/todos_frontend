import React, { useState } from 'react';
import { Todo, UpdateTodoInput } from '../types/Todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string, currentStatus: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onUpdate: (id: string, updateData: UpdateTodoInput) => Promise<void>;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleToggle = async () => {
    try {
      setIsLoading(true);
      setError('');
      await onToggle(todo._id, todo.completed);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to toggle todo');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      try {
        setIsLoading(true);
        setError('');
        await onDelete(todo._id);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to delete todo');
        setIsLoading(false);
      }
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setError('');
  };

  const handleSave = async () => {
    if (!editTitle.trim()) {
      setError('Title is required');
      return;
    }

    try {
      setIsLoading(true);
      setError('');
      await onUpdate(todo._id, {
        title: editTitle.trim(),
        description: editDescription.trim() || undefined,
      });
      setIsEditing(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update todo');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setError('');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      {isEditing ? (
        <div className="todo-edit-form">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Todo title..."
            disabled={isLoading}
            maxLength={100}
            className="edit-title-input"
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            placeholder="Todo description (optional)..."
            disabled={isLoading}
            maxLength={500}
            rows={2}
            className="edit-description-input"
          />
          {error && <div className="error-message">{error}</div>}
          <div className="edit-buttons">
            <button 
              onClick={handleSave} 
              disabled={isLoading || !editTitle.trim()}
              className="save-button"
            >
              {isLoading ? 'Saving...' : 'Save'}
            </button>
            <button 
              onClick={handleCancel} 
              disabled={isLoading}
              className="cancel-button"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="todo-content">
          <div className="todo-main">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={handleToggle}
              disabled={isLoading}
              className="todo-checkbox"
            />
            <div className="todo-text">
              <h3 className="todo-title">{todo.title}</h3>
              {todo.description && (
                <p className="todo-description">{todo.description}</p>
              )}
              <div className="todo-meta">
                <span className="todo-date">
                  Created: {formatDate(todo.createdAt)}
                </span>
                {todo.updatedAt !== todo.createdAt && (
                  <span className="todo-date">
                    Updated: {formatDate(todo.updatedAt)}
                  </span>
                )}
              </div>
            </div>
          </div>
          
          {error && <div className="error-message">{error}</div>}
          
          <div className="todo-actions">
            <button 
              onClick={handleEdit} 
              disabled={isLoading}
              className="edit-button"
            >
              Edit
            </button>
            <button 
              onClick={handleDelete} 
              disabled={isLoading}
              className="delete-button"
            >
              {isLoading ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoItem;
