"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/ui/components/ui/card"
import { Button } from "~/ui/components/ui/button"
import { Badge } from "~/ui/components/ui/badge"
import { Input } from "~/ui/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/ui/components/ui/select"
import { Bell, AlertTriangle, CheckCircle, Clock, Search, MoreHorizontal, Eye, Archive, Trash2 } from "lucide-react"
import { DashboardLayout } from "~/ui/components/dashboard-layout"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "~/ui/components/ui/dropdown-menu"

export default function AlertsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterType, setFilterType] = useState("all")

  const alerts = [
    {
      id: "1",
      type: "verification",
      title: "New Employee Verification Request",
      description: "John Doe has been added by TechCorp Ltd for verification",
      timestamp: "2024-01-15T10:30:00Z",
      status: "unread",
      priority: "medium",
      employee: "John Doe",
      company: "TechCorp Ltd",
    },
    {
      id: "2",
      type: "overlap",
      title: "Timezone Overlap Detected",
      description: "Sarah Johnson has overlapping work hours with another employer",
      timestamp: "2024-01-15T09:15:00Z",
      status: "read",
      priority: "high",
      employee: "Sarah Johnson",
      company: "StartupXYZ",
    },
    {
      id: "3",
      type: "security",
      title: "Unusual Login Activity",
      description: "Multiple login attempts from different locations detected",
      timestamp: "2024-01-14T16:45:00Z",
      status: "unread",
      priority: "high",
      employee: "Mike Chen",
      company: "DevCorp",
    },
    {
      id: "4",
      type: "system",
      title: "Credit Balance Low",
      description: "Your credit balance is running low (5 credits remaining)",
      timestamp: "2024-01-14T14:20:00Z",
      status: "read",
      priority: "medium",
      employee: null,
      company: null,
    },
    {
      id: "5",
      type: "verification",
      title: "Verification Completed",
      description: "Employee verification for Lisa Wang has been completed",
      timestamp: "2024-01-14T11:30:00Z",
      status: "read",
      priority: "low",
      employee: "Lisa Wang",
      company: "InnovateLab",
    },
  ]

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "verification":
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      case "overlap":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "security":
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case "system":
        return <Bell className="h-4 w-4 text-purple-500" />
      default:
        return <Bell className="h-4 w-4 text-gray-500" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`
    return date.toLocaleDateString()
  }

  const filteredAlerts = alerts.filter((alert) => {
    const matchesSearch =
      alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || alert.status === filterStatus
    const matchesType = filterType === "all" || alert.type === filterType

    return matchesSearch && matchesStatus && matchesType
  })

  const unreadCount = alerts.filter((alert) => alert.status === "unread").length
  const highPriorityCount = alerts.filter((alert) => alert.priority === "high").length

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-space-grotesk">Alerts & Notifications</h1>
            <p className="text-muted-foreground">Stay updated with important events and activities</p>
          </div>
          <Button>
            <Bell className="h-4 w-4 mr-2" />
            Mark All Read
          </Button>
        </div>

        {/* Alert Summary */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Alerts</CardTitle>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{alerts.length}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Unread</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{unreadCount}</div>
              <p className="text-xs text-muted-foreground">Require attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Priority</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{highPriorityCount}</div>
              <p className="text-xs text-muted-foreground">Urgent alerts</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Week</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">New alerts</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Filter Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search alerts..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="unread">Unread</SelectItem>
                  <SelectItem value="read">Read</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="verification">Verification</SelectItem>
                  <SelectItem value="overlap">Overlap</SelectItem>
                  <SelectItem value="security">Security</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Alerts List */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Alerts</CardTitle>
            <CardDescription>
              {filteredAlerts.length} of {alerts.length} alerts shown
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`flex items-start gap-4 p-4 border border-border rounded-lg transition-colors hover:bg-muted/50 ${
                    alert.status === "unread" ? "bg-blue-50/50 dark:bg-blue-950/20" : ""
                  }`}
                >
                  <div className="flex-shrink-0 mt-1">{getAlertIcon(alert.type)}</div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-sm">{alert.title}</h4>
                          {alert.status === "unread" && <div className="w-2 h-2 bg-blue-500 rounded-full" />}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{alert.description}</p>

                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{formatTimestamp(alert.timestamp)}</span>
                          {alert.employee && (
                            <>
                              <span>•</span>
                              <span>{alert.employee}</span>
                            </>
                          )}
                          {alert.company && (
                            <>
                              <span>•</span>
                              <span>{alert.company}</span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge className={getPriorityColor(alert.priority)}>{alert.priority}</Badge>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              Mark as {alert.status === "read" ? "Unread" : "Read"}
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Archive className="h-4 w-4 mr-2" />
                              Archive
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {filteredAlerts.length === 0 && (
                <div className="text-center py-8">
                  <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No alerts found</h3>
                  <p className="text-muted-foreground">
                    {searchTerm || filterStatus !== "all" || filterType !== "all"
                      ? "Try adjusting your filters"
                      : "You're all caught up!"}
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
