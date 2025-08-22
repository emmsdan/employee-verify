"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "~/ui/components/ui/button"
import { Badge } from "~/ui/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "~/ui/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/ui/components/ui/dropdown-menu"
import {
  Shield,
  LayoutDashboard,
  Users,
  Search,
  CreditCard,
  Brain,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
  UserCheck,
  BarChart3,
} from "lucide-react"
import {Link} from "~/ui/components/link"
import { usePathname } from "next/navigation"
import { cn } from "~/ui/lib/utils"

interface DashboardLayoutProps {
  children: React.ReactNode
  userRole?: "employer" | "employee" | "admin"
}

export function DashboardLayout({ children, userRole = "employer" }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()

  const employerNavItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/dashboard/verify", icon: Search, label: "Verify Employee" },
    { href: "/dashboard/employees", icon: Users, label: "Employees" },
    { href: "/dashboard/verifications", icon: UserCheck, label: "Verifications" },
    { href: "/dashboard/wallet", icon: CreditCard, label: "Wallet & Credits" },
    { href: "/dashboard/ai-insights", icon: Brain, label: "AI Insights" },
    { href: "/dashboard/alerts", icon: Bell, label: "Alerts" },
    { href: "/dashboard/settings", icon: Settings, label: "Settings" },
  ]

  const employeeNavItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/dashboard/profile", icon: Users, label: "My Profile" },
    { href: "/dashboard/verifications", icon: UserCheck, label: "Verification History" },
    { href: "/dashboard/alerts", icon: Bell, label: "Alerts" },
    { href: "/dashboard/settings", icon: Settings, label: "Settings" },
  ]

  const adminNavItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/dashboard/companies", icon: Users, label: "Companies" },
    { href: "/dashboard/employees", icon: UserCheck, label: "Employees" },
    { href: "/dashboard/verifications", icon: Search, label: "All Verifications" },
    { href: "/dashboard/wallets", icon: CreditCard, label: "Wallet Management" },
    { href: "/dashboard/analytics", icon: BarChart3, label: "Analytics" },
    { href: "/dashboard/ai-insights", icon: Brain, label: "AI Insights" },
    { href: "/dashboard/settings", icon: Settings, label: "System Settings" },
  ]

  const navItems =
    userRole === "employer" ? employerNavItems : userRole === "employee" ? employeeNavItems : adminNavItems

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "employer":
        return "bg-blue-100 text-blue-800"
      case "employee":
        return "bg-green-100 text-green-800"
      case "admin":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-full w-72 bg-card/95 backdrop-blur-xl border-r border-border/50 transform transition-all duration-300 ease-out lg:translate-x-0 shadow-xl",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-6 border-b border-border/50">
            <Link href="/" className="flex items-center space-x-3">
              <div className="p-2 rounded-xl gradient-primary">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold font-space-grotesk bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Rateme.ng
              </span>
            </Link>
            <Button variant="ghost" size="sm" className="lg:hidden rounded-xl" onClick={() => setSidebarOpen(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* User Info */}
          <div className="p-6 border-b border-border/50">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="absolute inset-0 rounded-full gradient-primary p-0.5">
                  <div className="w-full h-full rounded-full bg-card"></div>
                </div>
                <Avatar className="relative">
                  <AvatarImage src="/placeholder.svg?height=40&width=40" />
                  <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white font-semibold">
                    JD
                  </AvatarFallback>
                </Avatar>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">John Doe</p>
                <p className="text-xs text-muted-foreground truncate">john.doe@company.com</p>
                <Badge className={cn("text-xs mt-1 rounded-full", getRoleBadgeColor(userRole))}>
                  {userRole.charAt(0).toUpperCase() + userRole.slice(1)}
                </Badge>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <ul className="space-y-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group",
                        isActive
                          ? "bg-primary text-primary-foreground shadow-lg scale-[1.02]"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/50 hover:scale-[1.01]",
                      )}
                      onClick={() => setSidebarOpen(false)}
                    >
                      <item.icon
                        className={cn(
                          "h-5 w-5 transition-transform duration-200",
                          isActive ? "scale-110" : "group-hover:scale-105",
                        )}
                      />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* User Menu */}
          <div className="p-4 border-t border-border/50">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="w-full justify-start rounded-xl hover:bg-muted/50 transition-all duration-200"
                >
                  <Avatar className="h-6 w-6 mr-3">
                    <AvatarImage src="/placeholder.svg?height=24&width=24" />
                    <AvatarFallback className="text-xs">JD</AvatarFallback>
                  </Avatar>
                  <span className="truncate font-medium">John Doe</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 rounded-xl border-border/50 shadow-xl">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/profile">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/settings">Settings</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:ml-72">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-card/80 backdrop-blur-xl border-b border-border/50 shadow-sm">
          <div className="flex items-center justify-between px-6 py-4">
            <Button variant="ghost" size="sm" className="lg:hidden rounded-xl" onClick={() => setSidebarOpen(true)}>
              <Menu className="h-5 w-5" />
            </Button>

            <div className="flex items-center space-x-3 ml-auto">
              <Button variant="ghost" size="sm" className="rounded-xl relative" asChild>
                <Link href="/dashboard/alerts">
                  <Bell className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 h-3 w-3 bg-destructive rounded-full animate-pulse"></span>
                </Link>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="rounded-xl">
                    <Avatar className="h-7 w-7">
                      <AvatarImage src="/placeholder.svg?height=28&width=28" />
                      <AvatarFallback className="text-xs font-semibold">JD</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="rounded-xl border-border/50 shadow-xl">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/profile">Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/settings">Settings</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6 lg:p-8 space-y-8">{children}</main>
      </div>
    </div>
  )
}
