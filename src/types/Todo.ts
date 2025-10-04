// TypeScript interface for Todo items matching the backend schema
export interface Todo {
  _id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

// Type for creating a new todo (without auto-generated fields)
export interface CreateTodoInput {
  title: string;
  description?: string;
}

// Type for updating a todo
export interface UpdateTodoInput {
  title?: string;
  description?: string;
  completed?: boolean;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  count?: number;
  error?: string;
}
