"use client"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/src/components/ui/breadcrumb"

import { usePathname } from "next/navigation"
import { Button } from "@/src/components/ui/button"
import { User } from "lucide-react"

interface NavbarProps {
  breadcrumbs?: {
    label: string
    href?: string
  }[]

}

export function Navbarpa({
  breadcrumbs: breadcrumbsProp,

}: NavbarProps) {
  const pathname = usePathname()

  const generateBreadcrumbs = () => {
    const segments = pathname.split("/").filter(Boolean)
    const items = segments.map((segment, index) => {
      const isLast = index === segments.length - 1
      const href = "/" + segments.slice(0, index + 1).join("/")
      const label = segment
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")

      return { label, href: isLast ? undefined : href }
    })

    if (items.length === 0 || items[0].label !== "Home") {
      return [{ label: "Home", href: "/home" }, ...items]
    }

    return items
  }

  const breadcrumbs = breadcrumbsProp || generateBreadcrumbs()
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="flex h-16 items-center gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-1 items-center justify-between">
          {/* Breadcrumb Navigation */}
          <Breadcrumb>
            <BreadcrumbList>
              {breadcrumbs.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  {index > 0 && <BreadcrumbSeparator className="hidden sm:block" />}
                  {item.href ? (
                    <>
                      {index === 0 ? null : <span className="hidden sm:inline text-gray-400"></span>}
                      <BreadcrumbItem>
                        <BreadcrumbLink href={item.href} className="text-sm">
                          {item.label}
                        </BreadcrumbLink>
                      </BreadcrumbItem>
                    </>
                  ) : (
                    <>
                      {index === 0 ? null : <span className="hidden sm:inline text-gray-400"></span>}
                      <BreadcrumbItem>
                        <BreadcrumbPage className="text-sm">{item.label}</BreadcrumbPage>
                      </BreadcrumbItem>
                    </>
                  )}
                </div>
              ))}
            </BreadcrumbList>
          </Breadcrumb>

          {/* User Profile Dropdown */}

          <Button
            variant="ghost"
            className="relative h-9 w-9 rounded-full p-0 hover:bg-gray-100"
          >
            <User />
          </Button>
        </div>
      </div>
    </nav>
  )
}

export default Navbarpa
