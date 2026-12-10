"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { authApi } from "@/lib/api"
import { API_BASE_URL } from "@/lib/api-config"

interface User {
  name?: string
  email?: string
}

interface AuthContextType {
  isAuthenticated: boolean
  user: User | null
  login: (username: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [isInitialized, setIsInitialized] = useState(false)
  const router = useRouter()

  // Check if token is valid and not expired
  const validateToken = () => {
    const token = localStorage.getItem("token")
    const tokenExpiry = localStorage.getItem("tokenExpiry")

    if (!token || !tokenExpiry) {
      console.log("No token or expiry found in localStorage")
      return false
    }

    // Check if token is expired
    const expiryDate = new Date(tokenExpiry)
    if (expiryDate < new Date()) {
      // Token expired, clean up
      console.log("Token expired, cleaning up")
      localStorage.removeItem("token")
      localStorage.removeItem("tokenExpiry")
      return false
    }

    console.log("Valid token found, session restored")
    return true
  }

  // Initialize auth state on component mount
  useEffect(() => {
    const initAuth = async () => {
      try {
        console.log("Initializing authentication state")
        const isValid = validateToken()

        if (isValid) {
          // Get user info if needed
          // For now, we'll just set a basic user object
          setUser({ name: "کاربر" })
          setIsAuthenticated(true)
          console.log("User authenticated from stored token")
        } else {
          setIsAuthenticated(false)
          setUser(null)
          console.log("User not authenticated")
        }
      } catch (error) {
        console.error("Auth initialization error:", error)
        setIsAuthenticated(false)
        setUser(null)
      } finally {
        setIsInitialized(true)
        console.log("Auth initialization complete")
      }
    }

    initAuth()
  }, [])

  // Update the login function to match the API response format
  const login = async (username: string, password: string) => {
    try {
      console.log("Logging in user:", username)
      // Basic validation
      if (!username || !password) {
        throw new Error("نام کاربری و رمز عبور نمی‌توانند خالی باشند")
      }

      // For login, we'll use a different endpoint than register
      // This is a placeholder - you might need to implement a proper login endpoint
      const response = await fetch(`${API_BASE_URL}/v1/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
      })

      const data = await response.json()

      if (!data.Success) {
        throw new Error(data.Error?.Message || "نام کاربری یا رمز عبور اشتباه است")
      }

      // Store token and expiry in localStorage
      localStorage.setItem("token", data.Message.token)
      localStorage.setItem("tokenExpiry", data.Message.expire_at)
      console.log("Token stored in localStorage, expires:", data.Message.expire_at)

      // Set basic user info
      setUser({ name: username })
      setIsAuthenticated(true)

      // Navigate to dashboard
      router.push("/dashboard")
    } catch (error) {
      console.error("Login failed:", error)
      throw error
    }
  }

  const logout = () => {
    // Clear auth data
    console.log("Logging out user")
    authApi.logout()
    setIsAuthenticated(false)
    setUser(null)

    // Redirect to home
    router.push("/")
  }

  // Don't render children until auth is initialized
  if (!isInitialized) {
    console.log("Auth not yet initialized, showing loading state")
    return null // Or a loading spinner
  }

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
