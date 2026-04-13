export interface ApiSuccess<T> {
  data: T;
  message: string;
}

export interface ApiError {
  error: string;
  message: string;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;
