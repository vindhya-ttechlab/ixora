"use client"

import * as React from "react"
import { CalendarIcon } from "lucide-react"

import { Button } from "@/src/components/ui/button"
import { Calendar } from "@/src/components/ui/calendar"
import { Input } from "@/src/components/ui/input"
import { Label } from "@/src/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/src/components/ui/popover"
import { IDatePickerInputProps } from "@/src/types/ui/datePickerInput.types"

function formatDate(date: Date | undefined) {
  if (!date) {
    return ""
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
}

function parseDDMMYYYY(value: string): Date | undefined {
  const parts = value.split("/")
  if (parts.length !== 3) return undefined

  const [dd, mm, yyyy] = parts.map(Number)

  if (!dd || !mm || !yyyy) return undefined

  const date = new Date(yyyy, mm - 1, dd)

  // validate (prevents 32/13/2026 etc.)
  if (
    date.getFullYear() !== yyyy ||
    date.getMonth() !== mm - 1 ||
    date.getDate() !== dd
  ) {
    return undefined
  }

  return date
}

export function DatePickerInput({value, placeholder, label, onDateChange, fromToday, readOnly}: IDatePickerInputProps) {
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<Date | undefined>(undefined)
  const [month, setMonth] = React.useState<Date | undefined>(undefined)
  const [valueDate, setValueDate] = React.useState<string>("")

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  React.useEffect(()=>{
    if(!value){
      setDate(undefined);
      setValueDate("");
      return
    }

    setDate(value);
    setMonth(value);
    setValueDate(formatDate(value))
  },[value])

  return (
    <div className="flex flex-col">
      <Label htmlFor="date" className="px-1">
        {label}
      </Label>
      <div className="relative flex gap-2">
        <Input
          id="date"
          value={valueDate}
          readOnly={readOnly ? readOnly : false}
          placeholder={placeholder || "DD/MM/YYYY" }
          className="bg-background pl-10"
          onChange={(e) => {
            const inputValue = e.target.value
            setValueDate(inputValue)

            const parsedDate = parseDDMMYYYY(inputValue)

            if (parsedDate) {
                setDate(parsedDate)
                setMonth(parsedDate)
                onDateChange?.(parsedDate, inputValue)
            }
        }}

          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault()
              setOpen(true)
            }
          }}
        />
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              id="date-picker"
              variant="ghost"
              className="absolute top-1/2 left-2 size-6 -translate-y-1/2"
              disabled={readOnly ? readOnly : false}
            >
              <CalendarIcon className="size-3.5" />
              <span className="sr-only">Select date</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="w-auto overflow-hidden p-0"
            align="end"
            alignOffset={-8}
            sideOffset={10}
          >
            <Calendar
              mode="single"
              selected={date}
              captionLayout="dropdown"
              month={month}
              onMonthChange={setMonth}
              onSelect={(date) => {
                const formatted = formatDate(date)
                setDate(date)
                setValueDate(formatDate(date))
                onDateChange?.(date, formatted)
                setOpen(false)
              }}
              disabled={fromToday ? {before: today} : undefined}
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  )
}
