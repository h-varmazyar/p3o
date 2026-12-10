// Helper function for making API requests with proper error handling

import { API_BASE_URL } from "./api-config"

/**
 * Makes an API request with proper error handling
 * @param endpoint The API endpoint to call (without the base URL)
 * @param options Request options
 * @returns The response data
 */
export async function apiRequest<T>(endpoint: string, options?: RequestInit): Promise<T> {
  try {
    const token = localStorage.getItem("token")
    if (!token) {
      throw new Error("لطفا ابتدا وارد حساب کاربری خود شوید")
    }

    const headers: HeadersInit = {
      ...(options?.headers || {}),
    }

    // Add Authorization header if not already present
    if (!headers.Authorization && !headers.authorization) {
      headers.Authorization = `Bearer ${token}`
    }

    // Add Content-Type header for POST/PUT/PATCH requests if not already present
    if (
      (options?.method === "POST" || options?.method === "PUT" || options?.method === "PATCH") &&
      !headers["Content-Type"] &&
      !headers["content-type"]
    ) {
      headers["Content-Type"] = "application/json"
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    })

    const data = await response.json()

    if (!data.Success) {
      throw new Error(data.Error?.Message || "خطا در ارتباط با سرور")
    }

    return data.Message as T
  } catch (error: any) {
    console.error(`API Error (${endpoint}):`, error)
    throw error
  }
}
