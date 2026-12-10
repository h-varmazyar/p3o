"use client"

import { useState, useEffect, useCallback } from "react"

interface UseApiRequestOptions<T> {
  fetchFn: () => Promise<T>
  initialData?: T | null
  onSuccess?: (data: T) => void
  onError?: (error: Error) => void
  autoFetch?: boolean
}

export function useApiRequest<T>({
  fetchFn,
  initialData = null,
  onSuccess,
  onError,
  autoFetch = true,
}: UseApiRequestOptions<T>) {
  const [data, setData] = useState<T | null>(initialData)
  const [isLoading, setIsLoading] = useState(autoFetch)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await fetchFn()
      setData(result)
      onSuccess?.(result)
    } catch (err: any) {
      const errorMessage = err.message || "خطایی رخ داده است"
      setError(errorMessage)
      onError?.(err)
    } finally {
      setIsLoading(false)
    }
  }, [fetchFn, onSuccess, onError])

  useEffect(() => {
    if (autoFetch) {
      fetchData()
    }
  }, [autoFetch, fetchData])

  return { data, isLoading, error, refetch: fetchData }
}
