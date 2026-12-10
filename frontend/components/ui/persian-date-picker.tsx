"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { CalendarIcon } from "lucide-react"

// Define the DayValue type
export type DayValue = {
  year: number
  month: number
  day: number
} | null

interface PersianDatePickerProps {
  date: DayValue
  setDate: (date: DayValue) => void
  className?: string
  disabled?: boolean
}

// Simple Persian calendar implementation
export function PersianDatePicker({ date, setDate, className, disabled = false }: PersianDatePickerProps) {
  const [currentMonth, setCurrentMonth] = useState(() => {
    const today = new Date()
    // Convert to Persian date (approximate)
    const persianYear = today.getFullYear() - 621
    const persianMonth = today.getMonth() + 1
    return { year: persianYear, month: persianMonth }
  })

  const [open, setOpen] = useState(false)

  // Format the date for display
  const formatDate = (date: DayValue) => {
    if (!date) return "انتخاب تاریخ"
    return `${date.year}/${date.month.toString().padStart(2, "0")}/${date.day.toString().padStart(2, "0")}`
  }

  // Get days in month (approximate for Persian calendar)
  const getDaysInMonth = (year: number, month: number) => {
    if (month <= 6) return 31
    if (month <= 11) return 30
    // Esfand (month 12)
    return year % 4 === 3 ? 30 : 29
  }

  // Generate days for the current month
  const generateDays = () => {
    const days = []
    const daysInMonth = getDaysInMonth(currentMonth.year, currentMonth.month)

    for (let day = 1; day <= daysInMonth; day++) {
      days.push({ year: currentMonth.year, month: currentMonth.month, day })
    }

    return days
  }

  // Navigate to previous month
  const prevMonth = () => {
    setCurrentMonth((prev) => {
      if (prev.month === 1) {
        return { year: prev.year - 1, month: 12 }
      }
      return { year: prev.year, month: prev.month - 1 }
    })
  }

  // Navigate to next month
  const nextMonth = () => {
    setCurrentMonth((prev) => {
      if (prev.month === 12) {
        return { year: prev.year + 1, month: 1 }
      }
      return { year: prev.year, month: prev.month + 1 }
    })
  }

  // Persian month names
  const persianMonths = [
    "فروردین",
    "اردیبهشت",
    "خرداد",
    "تیر",
    "مرداد",
    "شهریور",
    "مهر",
    "آبان",
    "آذر",
    "دی",
    "بهمن",
    "اسفند",
  ]

  // Check if a day is selected
  const isSelected = (day: number) => {
    return date && date.year === currentMonth.year && date.month === currentMonth.month && date.day === day
  }

  // Handle day selection
  const handleDayClick = (day: number) => {
    setDate({
      year: currentMonth.year,
      month: currentMonth.month,
      day,
    })
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant={"outline"}
          className={cn("w-full justify-start text-right font-normal", !date && "text-muted-foreground", className)}
          disabled={disabled}
        >
          <CalendarIcon className="ml-2 h-4 w-4" />
          {formatDate(date)}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <div className="p-3 w-[300px]">
          <div className="flex justify-between items-center mb-4">
            <Button variant="outline" size="icon" onClick={prevMonth}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-chevron-right"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </Button>
            <div className="text-center">
              <span className="font-bold">{persianMonths[currentMonth.month - 1]}</span>
              <span> {currentMonth.year}</span>
            </div>
            <Button variant="outline" size="icon" onClick={nextMonth}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-chevron-left"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </Button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center mb-2">
            <div className="text-xs font-medium">ش</div>
            <div className="text-xs font-medium">ی</div>
            <div className="text-xs font-medium">د</div>
            <div className="text-xs font-medium">س</div>
            <div className="text-xs font-medium">چ</div>
            <div className="text-xs font-medium">پ</div>
            <div className="text-xs font-medium">ج</div>
          </div>

          <div className="grid grid-cols-7 gap-1">
            {generateDays().map((dayObj, index) => (
              <Button
                key={index}
                variant={isSelected(dayObj.day) ? "default" : "ghost"}
                className="h-8 w-8 p-0 font-normal"
                onClick={() => handleDayClick(dayObj.day)}
              >
                {dayObj.day}
              </Button>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
