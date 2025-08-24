"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "~/ui/atom/card"
import { Button } from "~/ui/atom/button"
import { Badge } from "~/ui/atom/badge"
import { Input } from "~/ui/atom/input"
import { Avatar, AvatarFallback, AvatarImage } from "~/ui/atom/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/ui/atom/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "~/ui/atom/dialog"
import {
  Users,
  Search,
  Plus,
  Shield,
  AlertTriangle,
  Grid3X3,
  List
} from "lucide-react"
import EmployeesTable from "./EmployeesTable"
import EmployeesCardList from "./EmployeesCardList"
import { DashboardLayout } from "~/ui/components/dashboard-layout"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "~/ui/atom/dropdown-menu"
import { Link } from "@inertiajs/react"
import transformEmployee from "#inertia/utils/transformEmployee"
import SelectedEmployeeModal from "./SelectedEmployeeModal"

export default function EmployeesPage({ stats, ...props }) {
  console.log(props);

  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [viewMode, setViewMode] = useState<"cards" | "table">("table")
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const employees = props.employees.map(transformEmployee)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "bg-green-100 text-green-800 border-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "rejected":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "bg-green-100 text-green-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "high":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.riskLevel.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || employee.status === filterStatus

    return matchesSearch && matchesStatus
  })

  // const verifiedCount = employees.filter((emp) => emp.status === "verified").length
  // const pendingCount = employees.filter((emp) => emp.status === "pending").length
  // const highRiskCount = employees.filter((emp) => emp.riskLevel === "high").length

  const handleViewEmployee = (employee: any) => {
    setSelectedEmployee(employee)
    setIsModalOpen(true)
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold font-space-grotesk bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Employees
            </h1>
            <p className="text-muted-foreground mt-2">Manage and monitor your employee verification status</p>
          </div>
          <Link href={'/dashboard/employees/add'}>
            <Button >
              <Plus className="h-4 w-4 mr-2" />
              Add Employee
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <Card >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Employees
              </CardTitle>
              <div className="p-2 rounded-lg">
                <Users className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.totalEmployees}</div>
              <p className="text-xs mt-1">{stats.activeEmployments} Active employees</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Verified</CardTitle>
              <div className="p-2 rounded-lg">
                <Shield className="h-4 w-4 " />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.totalVerifications}</div>
              <p className="text-xs mt-1">Verification complete</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
              <div className="p-2 rounded-lg">
                <AlertTriangle className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.pendingVerifications}</div>
              <p className="text-xs mt-1">Awaiting verification</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-950 dark:to-pink-950">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-red-700 dark:text-red-300">High Risk</CardTitle>
              <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg">
                <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-900 dark:text-red-100">{stats.totalRiskAlerts}</div>
              <p className="text-xs text-red-600 dark:text-red-400 mt-1">Require attention</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-0 shadow-lg">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-space-grotesk">Filter Employees</CardTitle>
              <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
                <Button
                  variant={viewMode === "cards" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("cards")}
                  className={viewMode === "cards" ? "bg-emerald-600 hover:bg-emerald-700" : ""}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "table" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("table")}
                  className={viewMode === "table" ? "bg-emerald-600 hover:bg-emerald-700" : ""}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search employees..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 border-0 bg-muted/50"
                  />
                </div>
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-40 border-0 bg-muted/50">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="verified">Verified</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {viewMode === "cards"
          ? <EmployeesCardList employees={filteredEmployees} getStatusColor={getStatusColor} getRiskColor={getRiskColor} onViewEmployee={handleViewEmployee} />
          : <EmployeesTable employees={filteredEmployees} getStatusColor={getStatusColor} getRiskColor={getRiskColor} onViewEmployee={handleViewEmployee} />
        }

        <SelectedEmployeeModal
          getRiskColor={getRiskColor}
          getStatusColor={getStatusColor}
          isModalOpen={isModalOpen}
          selectedEmployee={selectedEmployee}
          setIsModalOpen={setIsModalOpen}
        />
        {filteredEmployees.length === 0 && (
          <Card className="border-0 shadow-lg">
            <CardContent className="text-center py-12">
              <div className="p-4 bg-muted/30 rounded-full w-fit mx-auto mb-4">
                <Users className="h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold font-space-grotesk mb-2">No employees found</h3>
              <p className="text-muted-foreground mb-6">
                {searchTerm || filterStatus !== "all"
                  ? "Try adjusting your search or filters"
                  : "Get started by adding your first employee"}
              </p>
              <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Employee
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
