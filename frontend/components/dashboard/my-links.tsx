"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Copy, ExternalLink, Search, Plus } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { ShortenLinkDialog } from "./shorten-link-dialog"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { ErrorMessage } from "@/components/ui/error-message"
import { formatPersianRelativeTime } from "@/lib/date-utils"
import { useToast } from "@/components/ui/use-toast"
import { API_BASE_URL } from "@/lib/api-config"

interface Link {
  short_link: string
  url: string
  visits: number
  created_at: string
  id?: string // We'll extract this from short_link
  status?: "active" | "deactivated" | "limited"
  is_immediate?: boolean
}

interface LinksResponse {
  links: Link[]
  pagination: {
    current_page: number
    page_size: number
    total_pages: number
    total: number
  }
}

export function MyLinks() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [copied, setCopied] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [totalPages, setTotalPages] = useState(1)
  const [links, setLinks] = useState<Link[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const { toast } = useToast()

  const fetchLinks = useCallback(
    async (page = 1) => {
      setIsLoading(true)
      setError(null)

      try {
        const token = localStorage.getItem("token")
        if (!token) {
          throw new Error("لطفا ابتدا وارد حساب کاربری خود شوید")
        }

        // Using the correct API endpoint
        const response = await fetch(
          `${API_BASE_URL}/v1/links?page=${page}&page-size=${pageSize}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          },
        )

        const data = await response.json()

        if (!data.Success) {
          throw new Error(data.Error?.Message || "خطا در دریافت لینک‌ها")
        }

        const responseData = data.Message as LinksResponse

        // Process links to extract ID from short_link
        const processedLinks = responseData.links.map((link) => ({
          ...link,
          id: link.short_link.split("/").pop() || "",
        }))

        setLinks(processedLinks)
        setCurrentPage(responseData.pagination.current_page)
        setTotalPages(Math.ceil(responseData.pagination.total / responseData.pagination.page_size))
        // Update page size from API response if it differs
        if (responseData.pagination.page_size !== pageSize) {
          setPageSize(responseData.pagination.page_size)
        }
      } catch (err: any) {
        setError(err.message || "خطایی در دریافت لینک‌ها رخ داد")
        console.error("Error fetching links:", err)
      } finally {
        setIsLoading(false)
      }
    },
    [pageSize],
  )

  useEffect(() => {
    // Only fetch links when the component mounts or when currentPage changes
    fetchLinks(currentPage)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage])

  const handleCopy = (text: string) => {
    // Remove any existing https:// prefix to avoid duplication
    let formattedText = text
    if (formattedText.startsWith("https://")) {
      formattedText = formattedText.substring(8)
    }

    navigator.clipboard.writeText(`https://${formattedText}`)
    setCopied(text) // Use the shortened URL as the unique identifier

    toast({
      title: "کپی شد",
      description: "لینک در کلیپ‌بورد کپی شد.",
    })

    setTimeout(() => setCopied(null), 2000)
  }

  const handleRowClick = (id: string) => {
    router.push(`/dashboard/links/${id}`) // Changed from /settings to show details page
  }

  const handleNewLinkSuccess = (data: any) => {
    // Add the new link to the beginning of the list without refetching
    const newLink = {
      short_link: `p3o.ir/${data.key}`,
      url: data.real_url,
      visits: 0,
      created_at: new Date().toISOString(),
      id: data.key,
      status: "active",
      is_immediate: data.immediate !== false,
    }

    setLinks((prevLinks) => [newLink, ...prevLinks])

    // If we're not on the first page, go to the first page
    if (currentPage !== 1) {
      setCurrentPage(1)
    }
  }

  // Filter links based on search query
  const filteredLinks = links.filter((link) => link.url.includes(searchQuery) || link.short_link.includes(searchQuery))

  // Format the date to a human-readable Persian relative format
  const formatDate = (dateString: string) => {
    try {
      // Use formatPersianRelativeTime to show relative time in Persian
      return formatPersianRelativeTime(new Date(dateString))
    } catch (e) {
      console.error("Error formatting date:", e)
      return dateString
    }
  }

  const handlePageChange = (page: number) => {
    if (page !== currentPage) {
      setCurrentPage(page)
    }
  }

  const renderPagination = () => {
    const pages = []

    // Always show first page
    pages.push(
      <PaginationItem key="first">
        <PaginationLink onClick={() => handlePageChange(1)} isActive={currentPage === 1}>
          ۱
        </PaginationLink>
      </PaginationItem>,
    )

    // Show ellipsis if needed
    if (currentPage > 3) {
      pages.push(
        <PaginationItem key="ellipsis1">
          <PaginationEllipsis />
        </PaginationItem>,
      )
    }

    // Show pages around current page
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
      pages.push(
        <PaginationItem key={i}>
          <PaginationLink onClick={() => handlePageChange(i)} isActive={currentPage === i}>
            {i.toLocaleString("fa-IR")}
          </PaginationLink>
        </PaginationItem>,
      )
    }

    // Show ellipsis if needed
    if (currentPage < totalPages - 2) {
      pages.push(
        <PaginationItem key="ellipsis2">
          <PaginationEllipsis />
        </PaginationItem>,
      )
    }

    // Always show last page
    if (totalPages > 1) {
      pages.push(
        <PaginationItem key="last">
          <PaginationLink onClick={() => handlePageChange(totalPages)} isActive={currentPage === totalPages}>
            {totalPages.toLocaleString("fa-IR")}
          </PaginationLink>
        </PaginationItem>,
      )
    }

    return pages
  }

  // Calculate the starting index for the current page
  const startIndex = (currentPage - 1) * pageSize

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>لینک‌های من</CardTitle>
          <CardDescription>مدیریت تمام لینک‌های کوتاه شده</CardDescription>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative w-64">
            <Search className="absolute right-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="جستجو..."
              className="w-full pr-8 text-right"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button onClick={() => setIsDialogOpen(true)} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            <span>لینک جدید</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="h-[300px] flex items-center justify-center">
            <LoadingSpinner />
          </div>
        ) : error ? (
          <ErrorMessage message={error} onRetry={() => fetchLinks(currentPage)} />
        ) : filteredLinks.length === 0 ? (
          <div className="h-[200px] flex flex-col items-center justify-center gap-4">
            <p className="text-muted-foreground">هیچ لینکی یافت نشد.</p>
            <Button onClick={() => setIsDialogOpen(true)} variant="outline">
              ایجاد لینک جدید
            </Button>
          </div>
        ) : (
          <>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-center w-10">#</TableHead>
                    <TableHead className="text-center">لینک کوتاه</TableHead>
                    <TableHead className="text-center">لینک اصلی</TableHead>
                    <TableHead className="text-right">بازدید</TableHead>
                    <TableHead className="text-right">وضعیت</TableHead>
                    <TableHead className="text-right">نوع انتقال</TableHead>
                    <TableHead className="text-right">تاریخ ایجاد</TableHead>
                    <TableHead className="text-center">عملیات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLinks.map((link, index) => (
                    <TableRow
                      key={link.id}
                      className="cursor-pointer hover:bg-muted/50"
                      onClick={() => handleRowClick(link.id || "")}
                    >
                      <TableCell className="text-center font-medium">
                        {(currentPage - 1) * pageSize + index + 1}
                      </TableCell>
                      <TableCell className="text-center font-medium">{link.short_link}</TableCell>
                      <TableCell className="text-center max-w-[200px] truncate">{link.url}</TableCell>
                      <TableCell>{link.visits.toLocaleString("fa-IR")}</TableCell>
                      <TableCell>
                        {link.status === "فعال" ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            {link.status}
                          </span>
                        ) : link.status === "غیرفعال" ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            {link.status}
                          </span>
                        ) : link.status === "محدود شده" ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                            {link.status}
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            فعال
                          </span>
                        )}
                      </TableCell>
                      <TableCell>
                        {link.is_immediate ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            مستقیم
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                            غیرمستقیم
                          </span>
                        )}
                      </TableCell>
                      <TableCell>{formatDate(link.created_at)}</TableCell>
                      <TableCell onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-center gap-2">
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleCopy(link.short_link)
                                  }}
                                >
                                  <Copy className={`h-4 w-4 ${copied === link.short_link ? "text-green-500" : ""}`} />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>{copied === link.short_link ? "کپی شد" : "کپی لینک"}</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>

                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    // Use the exact URL from the API response without adding any prefix
                                    window.open(link.url, "_blank")
                                  }}
                                >
                                  <ExternalLink className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>باز کردن لینک</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-4">
                <Pagination dir="rtl">
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationNext
                        onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
                        aria-disabled={currentPage === totalPages}
                        className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""}
                      >
                        قبلی
                      </PaginationNext>
                    </PaginationItem>

                    {renderPagination()}

                    <PaginationItem>
                      <PaginationPrevious
                        onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
                        aria-disabled={currentPage === 1}
                        className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
                      >
                        بعدی
                      </PaginationPrevious>
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </>
        )}

        <ShortenLinkDialog
          isOpen={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
          onSuccess={handleNewLinkSuccess}
        />
      </CardContent>
    </Card>
  )
}
