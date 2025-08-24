"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/ui/atom/card"
import { Button } from "~/ui/atom/button"
import { Badge } from "~/ui/atom/badge"
import { Users, CreditCard, Brain, Bell, Settings, Search, Plus, AlertTriangle, CheckCircle, Clock } from "lucide-react"
import { Link } from "@inertiajs/react"
import { DashboardLayout } from "~/ui/components/dashboard-layout"

export default function DashboardPage(props) {
  console.log(props);

  const [userRole] = useState<"employer" | "employee" | "admin">("employer") // This would come from auth context

  const stats = {
    totalVerifications: props?.stats?.totalVerifications || 0,
    activeEmployees: props?.stats?.activeEmployments || 0,
    creditsRemaining: props?.stats?.walletBalance || 0,
    riskAlerts: props?.stats?.totalRiskAlerts || 0,
  }

  const recentVerifications = props?.recentVerifications || []
  // const recentVerifications = [
  //   { id: 1, employee: "John Doe", status: "verified", risk: "low", date: "2024-01-15" },
  //   { id: 2, employee: "Jane Smith", status: "flagged", risk: "high", date: "2024-01-14" },
  //   { id: 3, employee: "Mike Johnson", status: "pending", risk: "medium", date: "2024-01-14" },
  // ]

  const alerts = props?.recentAlart || []
  // const alerts = [
  //   { id: 1, type: "warning", message: "Employee Jane Smith detected at multiple companies", time: "2 hours ago" },
  //   { id: 2, type: "info", message: "New timezone verification completed", time: "4 hours ago" },
  //   { id: 3, type: "success", message: "Monthly verification report ready", time: "1 day ago" },
  // ]

  return (
    <DashboardLayout userRole={userRole}>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-space-grotesk text-foreground">Dashboard</h1>
            <p className="text-muted-foreground font-dm-sans">
              Welcome back! Here's what's happening with your verifications.
            </p>
          </div>
          <div className="flex items-center space-x-3">
            {
              stats.activeEmployees >= 2 && <>
                <Button variant="destructive" size="sm">
                  <Bell className="h-4 w-4 mr-2" />
                  Alerts
                </Button>
                <Button size="sm" asChild>
                  <Link variant={'outline'} href="/dashboard/verify">
                    <Plus className="h-4 w-4 mr-2" />
                    Verify
                  </Link>
                </Button>
              </>
            }
            <Button size="sm" asChild>
              <Link href="/dashboard/employees/add">
                <Plus className="h-4 w-4 mr-2" />
                Add Employee
              </Link>
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Verifications</CardTitle>
              <Search className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalVerifications}</div>
              <p className="text-xs text-muted-foreground">
                {/* <span className="text-green-600">+12%</span> from last month */}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Employees</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeEmployees}</div>
              <p className="text-xs text-muted-foreground">
                {/* <span className="text-green-600">+5</span> new this week */}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Credits Remaining</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.creditsRemaining}</div>
              <p className="text-xs text-muted-foreground">
                <Link href="/dashboard/wallet" className="text-primary hover:underline">
                  Top up credits
                </Link>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Risk Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{stats.riskAlerts}</div>
              <p className="text-xs text-muted-foreground">Require immediate attention</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Verifications */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="font-space-grotesk">Recent Verifications</CardTitle>
              <CardDescription>Latest employee verification results</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentVerifications.map((verification) => (
                  <div
                    key={verification.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        {verification.status === "verified" && <CheckCircle className="h-5 w-5 text-green-600" />}
                        {verification.status === "flagged" && <AlertTriangle className="h-5 w-5 text-red-600" />}
                        {verification.status === "pending" && <Clock className="h-5 w-5 text-yellow-600" />}
                      </div>
                      <div>
                        <p className="font-medium">{verification.employee}</p>
                        <p className="text-sm text-muted-foreground">{verification.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge
                        variant={
                          verification.risk === "low"
                            ? "secondary"
                            : verification.risk === "medium"
                              ? "default"
                              : "destructive"
                        }
                      >
                        {verification.risk} risk
                      </Badge>
                      <Badge
                        variant={
                          verification.status === "verified"
                            ? "secondary"
                            : verification.status === "flagged"
                              ? "destructive"
                              : "default"
                        }
                      >
                        {verification.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
              {
                recentVerifications?.length <= 0 ? <div className="text-center flex flex-col gap-4">
                  <h3 className="text-2xl text-center">
                    You don't have any verifications yet.
                  </h3>
                  <div>
                    <Button size="sm" asChild>
                      <Link href="/dashboard/employees/add">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Employees
                      </Link>
                    </Button>
                  </div>
                  {stats.activeEmployees >= 2 && <div>
                    <Button size="sm" asChild>
                      <Link href="/dashboard/verify">
                        <Plus className="h-4 w-4 mr-2" />
                        New Verification
                      </Link>
                    </Button>
                  </div>}
                </div>
                  :
                  <div className="mt-4">
                    <Link href="/dashboard/verifications">
                      <Button variant="outline" className="w-full bg-transparent">
                        View All Verifications
                      </Button>
                    </Link>
                  </div>
              }
            </CardContent>
          </Card>

          {/* Alerts & AI Insights */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-space-grotesk">Recent Alerts</CardTitle>
                <CardDescription>Important notifications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alerts.map((alert) => (
                    <div key={alert.id} className="flex items-start space-x-3 p-3 border border-border rounded-lg">
                      <div className="flex-shrink-0 mt-0.5">
                        {alert.type === "warning" && <AlertTriangle className="h-4 w-4 text-yellow-600" />}
                        {alert.type === "info" && <Bell className="h-4 w-4 text-blue-600" />}
                        {alert.type === "success" && <CheckCircle className="h-4 w-4 text-green-600" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{alert.message}</p>
                        <p className="text-xs text-muted-foreground">{alert.time}</p>
                      </div>
                    </div>
                  ))}

                </div>
                {
                  alerts?.length <= 0 ?
                    <h3 className="text-2xl text-center">
                      You don't have any alerts yet.
                    </h3>
                    :
                    <Link href="/dashboard/alerts">
                      <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
                        View All Alerts
                      </Button>
                    </Link>
                }
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-space-grotesk flex items-center">
                  <Brain className="h-5 w-5 mr-2 text-primary" />
                  AI Insights
                </CardTitle>
                <CardDescription>GPT-5 powered recommendations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-sm font-medium">Risk Assessment</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      3 employees show high risk for divided attention based on timezone overlaps
                    </p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-sm font-medium">Recommendation</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Schedule performance reviews for flagged employees within 2 weeks
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent" asChild>
                  <Link href="/dashboard/ai-insights">View Full Report</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="font-space-grotesk">Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex-col space-y-2 bg-transparent" asChild>
                <Link href="/dashboard/verify">
                  <Search className="h-6 w-6" />
                  <span>Verify Employee</span>
                </Link>
              </Button>
              <Button variant="outline" className="h-20 flex-col space-y-2 bg-transparent" asChild>
                <Link href="/dashboard/wallet">
                  <CreditCard className="h-6 w-6" />
                  <span>Add Credits</span>
                </Link>
              </Button>
              <Button variant="outline" className="h-20 flex-col space-y-2 bg-transparent" asChild>
                <Link href="/dashboard/employees">
                  <Users className="h-6 w-6" />
                  <span>Manage Employees</span>
                </Link>
              </Button>
              <Button variant="outline" className="h-20 flex-col space-y-2 bg-transparent" asChild>
                <Link href="/dashboard/settings">
                  <Settings className="h-6 w-6" />
                  <span>Settings</span>
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
