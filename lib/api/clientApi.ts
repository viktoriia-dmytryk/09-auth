import { Note, NoteTag } from '@/types/note';
import { api } from './api';
import { User } from '@/types/user';

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

interface CreateNote {
  title: string;
  content: string;
  tag: NoteTag;
}

export interface UserData {
  email: string;
  password: string;
}

export const fetchNotes = async (
  query: string,
  page: number,
  tag?: string
): Promise<FetchNotesResponse> => {
  const { data } = await api.get<FetchNotesResponse>('/notes', {
    params: { page, search: query, perPage: 12, tag },
  });
  return data;
};

export const fetchNoteById = async (id: string): Promise<Note> => {
  const { data } = await api.get<Note>(`/notes/${id}`);
  return data;
};

export const createNote = async (note: CreateNote): Promise<Note> => {
  const { data } = await api.post<Note>('/notes', note);
  return data;
};

export const deleteNote = async (id: Note['id']): Promise<Note> => {
  const { data } = await api.delete<Note>(`/notes/${id}`);
  return data;
};

export const registerUser = async (userData: UserData): Promise<User> => {
  const { data } = await api.post<User>('/auth/register', userData);
  return data;
};

export const login = async (userData: UserData): Promise<User> => {
  const { data } = await api.post<User>('/auth/login', userData);
  return data;
};

export const logout = async (): Promise<void> => {
  await api.post('/auth/logout');
};

export const checkSession = async (): Promise<boolean> => {
  const { data } = await api.get<{ success: boolean }>('/auth/session');
  return data.success;
};

export const getMe = async (): Promise<User> => {
  const { data } = await api.get<User>('/users/me');
  return data;
};

export const updateMe = async (userData: Partial<User>): Promise<User> => {
  const { data } = await api.patch<User>('/users/me', userData);
  return data;
};

// export type UpdateUserRequest = {
//   username?: string;
//   avatar?: string;
// };

// export const updateMe = async (payload: UpdateUserRequest) => {
//   const res = await api.patch<UpdateUserRequest>('/users/me', payload);
//   return res.data;
// };

// export const uploadImage = async (file: File): Promise<string> => {
//   const formData = new FormData();
//   formData.append('file', file);
//   const { data } = await api.put('/users/me', formData);
//   return data.url;
// };
