export interface News {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  date: string;
  author: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
}

// ✅ Interface de Usuário
export interface User {
  id: string;
  nome: string;
  email: string;
  curso: string;
  dataNascimento: string;
  anoFormatura?: number;
  foto?: string;
  telefone?: string;
  linkedin?: string;
}