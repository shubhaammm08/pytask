import api from './api';

// Auth API calls
export const authAPI = {
  register: async (name, email, password, confirmPassword) => {
    const response = await api.post('/auth/register', {
      name,
      email,
      password,
      confirmPassword,
    });
    return response.data;
  },

  login: async (email, password) => {
    const response = await api.post('/auth/login', {
      email,
      password,
    });
    return response.data;
  },

  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

// Task API calls
export const taskAPI = {
  getAllTasks: async (page = 1, limit = 10, status = null) => {
    let url = `/tasks?page=${page}&limit=${limit}`;
    if (status) {
      url += `&status=${status}`;
    }
    const response = await api.get(url);
    return response.data;
  },

  getTask: async (id) => {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
  },

  createTask: async (title, description, status = 'pending') => {
    const response = await api.post('/tasks', {
      title,
      description,
      status,
    });
    return response.data;
  },

  updateTask: async (id, title, description, status) => {
    const response = await api.put(`/tasks/${id}`, {
      title,
      description,
      status,
    });
    return response.data;
  },

  deleteTask: async (id) => {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
  },
};
