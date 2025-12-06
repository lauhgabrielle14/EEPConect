import axios from 'axios';

// URL base da API
const API_BASE_URL = 'http://localhost:8080/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor (futuro uso com token JWT)
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => Promise.reject(error)
);

// Tipagem do registro de usuário
export interface RegisterData {
  nome: string;
  email: string;
  senha: string;
  dataNascimento: string;
  curso: string;
  foto?: string | null;
}

// --- Serviços ---

// Notícias
export const newsService = {
  getAll: () => api.get('/noticias'),
  getById: (id: string) => api.get(`/noticias/${id}`),
  create: (data: any) => api.post('/noticias', data),
};

// Eventos
export const eventsService = {
  getAll: () => api.get('/eventos'),
  getById: (id: string) => api.get(`/eventos/${id}`),
};

// Autenticação
export const authService = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),

  register: (data: RegisterData) =>
    api.post('/auth/register', data),
};

// Usuários
export const userService = {
  getAll: () => api.get('/usuarios'),
  getById: (id: string) => api.get(`/usuarios/${id}`),
  search: (query: string) => api.get(`/usuarios/search?q=${query}`),
};
