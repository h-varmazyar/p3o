import { fetchApi, getAuthHeaders } from "./api-utils"

// Types for Dashboard Info API
export interface StatItem {
  count: number
  growth: string
  growth_trend: "+" | "-" | ""
}

export interface DashboardInfo {
  total_link: StatItem
  total_visit: StatItem
  daily_visit: StatItem
  unique_visitor: StatItem
  /** alias — some API versions return this name */
  unique_visitors?: StatItem
}

// Types for Visit Chart API
export interface VisitChartItem {
  count: number
  time_label: string
}

export interface VisitChartData {
  visits: VisitChartItem[]
}

// Types for API Response with Message wrapper
export interface ApiResponse<T> {
  Message: T
  Success: boolean
  Error: string | null
}

// Types for Recent Links API
export interface RecentLink {
  id: string
  short_link: string
  url: string
  visits: number
  created_at: string
  status?: string
  is_immediate?: boolean
}

export interface RecentLinksData {
  links: RecentLink[]
}

// Types for Link Details API
export interface LinkDetails {
  short_link: string
  url: string
  status: string
  is_immediate: boolean
  visits: number
  expired_at: string
  created_at: string
  protected_by_password: boolean
  max_visit: number
}

// Dashboard API Services
export const dashboardApi = {
  // Get dashboard info (KPIs)
  async getDashboardInfo(): Promise<DashboardInfo> {
    return fetchApi<DashboardInfo>("/v1/dashboard/info", {
      headers: getAuthHeaders(),
    })
  },

  // Get visit chart data
  async getVisitChartData(): Promise<VisitChartData> {
    return fetchApi<VisitChartData>("/v1/dashboard/visit-chart", {
      headers: getAuthHeaders(),
    })
  },

  // Get recent links
  async getRecentLinks(): Promise<RecentLinksData> {
    return fetchApi<RecentLinksData>("/v1/dashboard/recent", {
      headers: getAuthHeaders(),
    })
  },

  // Get link details
  async getLinkDetails(linkKey: string): Promise<LinkDetails> {
    return fetchApi<LinkDetails>(`/v1/links/${linkKey}`, {
      headers: getAuthHeaders(),
    })
  },

  // Get link visit chart data
  async getLinkVisitChartData(linkKey: string): Promise<VisitChartData> {
    const response = await fetchApi<ApiResponse<VisitChartData>>(`/v1/links/${linkKey}/visit-chart`, {
      headers: getAuthHeaders(),
    })

    console.log("chart data:", response)

    // Return the data from the Message property
    return response
  },
}
