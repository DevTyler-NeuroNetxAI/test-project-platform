// Shared types for Test Project Platform

export interface User {
  id: string;
  email: string;
  username: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Feature-specific types
export interface Userauthentication {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserauthenticationRequest {
  name: string;
  description: string;
}

export interface UpdateUserauthenticationRequest {
  name?: string;
  description?: string;
}

export interface Apidocumentation {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateApidocumentationRequest {
  name: string;
  description: string;
}

export interface UpdateApidocumentationRequest {
  name?: string;
  description?: string;
}

export interface Errorhandling {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateErrorhandlingRequest {
  name: string;
  description: string;
}

export interface UpdateErrorhandlingRequest {
  name?: string;
  description?: string;
}
