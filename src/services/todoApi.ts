import axios from 'axios';
import { Todo, CreateTodoInput, UpdateTodoInput, ApiResponse } from '../types/Todo';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: '/api', // Use relative URL to leverage Vite proxy
  headers: {
    'Content-Type': 'application/json',
  },
});

// API service functions
export const todoApi = {
  // Fetch all todos
  getAllTodos: async (): Promise<Todo[]> => {
    try {
      const response = await api.get<ApiResponse<Todo[]>>('/todos');
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching todos:', error);
      throw new Error('Failed to fetch todos');
    }
  },

  // Fetch a single todo by ID
  getTodoById: async (id: string): Promise<Todo> => {
    try {
      const response = await api.get<ApiResponse<Todo>>(`/todos/${id}`);
      if (!response.data.data) {
        throw new Error('Todo not found');
      }
      return response.data.data;
    } catch (error) {
      console.error('Error fetching todo:', error);
      throw new Error('Failed to fetch todo');
    }
  },

  // Create a new todo
  createTodo: async (todoData: CreateTodoInput): Promise<Todo> => {
    try {
      const response = await api.post<ApiResponse<Todo>>('/todos', todoData);
      if (!response.data.data) {
        throw new Error('Failed to create todo');
      }
      return response.data.data;
    } catch (error) {
      console.error('Error creating todo:', error);
      if (axios.isAxiosError(error) && error.response?.data?.message) {
        throw new Error(error.response.data.message);
      }
      throw new Error('Failed to create todo');
    }
  },

  // Update an existing todo
  updateTodo: async (id: string, todoData: UpdateTodoInput): Promise<Todo> => {
    try {
      const response = await api.put<ApiResponse<Todo>>(`/todos/${id}`, todoData);
      if (!response.data.data) {
        throw new Error('Failed to update todo');
      }
      return response.data.data;
    } catch (error) {
      console.error('Error updating todo:', error);
      if (axios.isAxiosError(error) && error.response?.data?.message) {
        throw new Error(error.response.data.message);
      }
      throw new Error('Failed to update todo');
    }
  },

  // Delete a todo
  deleteTodo: async (id: string): Promise<void> => {
    try {
      await api.delete<ApiResponse<Todo>>(`/todos/${id}`);
    } catch (error) {
      console.error('Error deleting todo:', error);
      if (axios.isAxiosError(error) && error.response?.data?.message) {
        throw new Error(error.response.data.message);
      }
      throw new Error('Failed to delete todo');
    }
  },

  // Toggle todo completion status
  toggleTodo: async (id: string, currentStatus: boolean): Promise<Todo> => {
    return todoApi.updateTodo(id, { completed: !currentStatus });
  },
};
