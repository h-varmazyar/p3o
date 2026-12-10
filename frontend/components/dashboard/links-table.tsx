"use client"

import { useState } from "react"
import Link from "next/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Copy, ExternalLink, MoreHorizontal, Search, BarChart } from "lucide-react"

export function LinksTable() {
  const [searchQuery, setSearchQuery] = useState("")
  const [copied, setCopied] = useState<string | null>(null)

  const filteredLinks = links.filter(
    (link) => link.original.includes(searchQuery) || link.shortened.includes(searchQuery),
  )

  // Update the handleCopy function to use the shortened URL as the unique identifier
  const handleCopy = (text: string) => {
    // Remove any existing https:// prefix to avoid duplication
    let formattedText = text
    if (formattedText.startsWith("https://")) {
      formattedText = formattedText.substring(8)
    }

    navigator.clipboard.writeText(`https://${formattedText}`)
    setCopied(text) // Use the shortened URL as the unique identifier

    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>لینک‌های اخیر</CardTitle>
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
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-right">لینک اصلی</TableHead>
              <TableHead className="text-right">لینک کوتاه</TableHead>
              <TableHead className="text-right">بازدید</TableHead>
              <TableHead className="text-right">تاریخ ایجاد</TableHead>
              <TableHead className="text-center">عملیات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLinks.map((link) => (
              <TableRow key={link.id}>
                <TableCell className="font-medium max-w-[200px] truncate">{link.original}</TableCell>
                <TableCell>{link.shortened}</TableCell>
                <TableCell>{link.visits.toLocaleString("fa-IR")}</TableCell>
                <TableCell>{link.createdAt}</TableCell>
                <TableCell>
                  <div className="flex justify-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleCopy(`${link.shortened}`)}
                      title={copied === link.shortened ? "کپی شد" : "کپی لینک"}
                    >
                      <Copy className={`h-4 w-4 ${copied === link.shortened ? "text-green-500" : ""}`} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => window.open(`${link.shortened}`, "_blank")}
                      title="باز کردن لینک"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                    <Link href={`/dashboard/statistics/${link.id}`}>
                      <Button variant="ghost" size="icon" title="مشاهده آمار">
                        <BarChart className="h-4 w-4" />
                      </Button>
                    </Link>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>ویرایش</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-500">حذف</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
