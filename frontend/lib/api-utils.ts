import { API_BASE_URL } from "./api-config"

// API response types
export interface ApiErrorResponse {
  Message: string
  HttpCode: number
  Code: number
  RefID: string
}

export interface ApiResponse<T> {
  Message: T
  Success: boolean
  Error: ApiErrorResponse | null
}

// Generic fetch function with error handling
export async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers || {}),
      },
    })

    const data: ApiResponse<T> = await response.json()

    if (!data.Success) {
      throw new Error(data.Error?.Message || "خطایی رخ داده است")
    }

    return data.Message
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error)
    throw error
  }
}

// Function to add authentication token to requests
export function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem("token")
  return token ? { Authorization: `Bearer ${token}` } : {}
}
