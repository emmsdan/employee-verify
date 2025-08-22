"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "~/ui/components/ui/card"
import { Button } from "~/ui/components/ui/button"
import { Badge } from "~/ui/components/ui/badge"
import { Input } from "~/ui/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "~/ui/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/ui/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "~/ui/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "~/ui/components/ui/table"
import {
  Users,
  Search,
  Plus,
  MoreHorizontal,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Shield,
  AlertTriangle,
  Grid3X3,
  List,
  Eye,
} from "lucide-react"
import { DashboardLayout } from "~/ui/components/dashboard-layout"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "~/ui/components/ui/dropdown-menu"

export default function EmployeesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards")
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const employees = [
    {
      id: "1",
      name: "John Doe",
      email: "john.doe@email.com",
      phone: "+234 801 234 5678",
      position: "Software Engineer",
      role: "Senior Developer",
      startDate: "2024-01-15",
      status: "verified",
      riskLevel: "low",
      timezone: "UTC+1 (Lagos)",
      avatar: "/placeholder.svg?height=40&width=40",
      lastVerification: "2024-01-15",
      employmentType: "Full-time",
      numberOfEmployments: 1,
      employerName: "TechCorp Inc.",
      recentStartDate: "2024-01-15",
    },
    {
      id: "2",
      name: "Sarah Johnson",
      email: "sarah.j@email.com",
      phone: "+234 802 345 6789",
      position: "Product Manager",
      role: "Senior PM",
      startDate: "2024-01-10",
      status: "pending",
      riskLevel: "medium",
      timezone: "UTC-5 (New York)",
      avatar: "/placeholder.svg?height=40&width=40",
      lastVerification: null,
      employmentType: "Part-time",
      numberOfEmployments: 2,
      employerName: "InnovateLab",
      recentStartDate: "2024-01-10",
    },
    {
      id: "3",
      name: "Mike Chen",
      email: "mike.chen@email.com",
      phone: "+234 803 456 7890",
      position: "UI/UX Designer",
      role: "Lead Designer",
      startDate: "2024-01-08",
      status: "verified",
      riskLevel: "high",
      timezone: "UTC+8 (Singapore)",
      avatar: "/placeholder.svg?height=40&width=40",
      lastVerification: "2024-01-14",
      employmentType: "Full-time",
      numberOfEmployments: 3,
      employerName: "DesignStudio Pro",
      recentStartDate: "2024-01-08",
    },
    {
      id: "4",
      name: "Lisa Wang",
      email: "lisa.wang@email.com",
      phone: "+234 804 567 8901",
      position: "Data Analyst",
      role: "Senior Analyst",
      startDate: "2024-01-12",
      status: "verified",
      riskLevel: "low",
      timezone: "UTC+1 (Lagos)",
      avatar: "/placeholder.svg?height=40&width=40",
      lastVerification: "2024-01-14",
      employmentType: "Full-time",
      numberOfEmployments: 1,
      employerName: "DataInsights Ltd",
      recentStartDate: "2024-01-12",
    },
  ]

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
      employee.position.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || employee.status === filterStatus

    return matchesSearch && matchesStatus
  })

  const verifiedCount = employees.filter((emp) => emp.status === "verified").length
  const pendingCount = employees.filter((emp) => emp.status === "pending").length
  const highRiskCount = employees.filter((emp) => emp.riskLevel === "high").length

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
          <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700">
            <Plus className="h-4 w-4 mr-2" />
            Add Employee
          </Button>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950 dark:to-teal-950">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
                Total Employees
              </CardTitle>
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900 rounded-lg">
                <Users className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-emerald-900 dark:text-emerald-100">{employees.length}</div>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">Active employees</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-700 dark:text-green-300">Verified</CardTitle>
              <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                <Shield className="h-4 w-4 text-green-600 dark:text-green-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-900 dark:text-green-100">{verifiedCount}</div>
              <p className="text-xs text-green-600 dark:text-green-400 mt-1">Verification complete</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-950 dark:to-orange-950">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-yellow-700 dark:text-yellow-300">Pending</CardTitle>
              <div className="p-2 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                <AlertTriangle className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-900 dark:text-yellow-100">{pendingCount}</div>
              <p className="text-xs text-yellow-600 dark:text-yellow-400 mt-1">Awaiting verification</p>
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
              <div className="text-3xl font-bold text-red-900 dark:text-red-100">{highRiskCount}</div>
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

        {viewMode === "cards" ? (
          <div className="grid gap-6">
            {filteredEmployees.map((employee) => (
              <Card
                key={employee.id}
                className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-14 w-14 ring-2 ring-emerald-100 dark:ring-emerald-900">
                        <AvatarImage src={employee.avatar || "/placeholder.svg"} />
                        <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-teal-500 text-white font-semibold">
                          {employee.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-semibold font-space-grotesk">{employee.name}</h3>
                          <Badge className={`${getStatusColor(employee.status)} border-0 font-medium`}>
                            {employee.status}
                          </Badge>
                          <Badge className={`${getRiskColor(employee.riskLevel)} border-0 font-medium`}>
                            {employee.riskLevel} risk
                          </Badge>
                        </div>

                        <p className="text-muted-foreground mb-4 font-medium">{employee.position}</p>

                        <div className="grid md:grid-cols-2 gap-4 text-sm">
                          <div className="space-y-3">
                            <div className="flex items-center gap-3">
                              <div className="p-1.5 bg-muted rounded-lg">
                                <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                              </div>
                              <span className="font-medium">{employee.email}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="p-1.5 bg-muted rounded-lg">
                                <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                              </div>
                              <span className="font-medium">{employee.phone}</span>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="flex items-center gap-3">
                              <div className="p-1.5 bg-muted rounded-lg">
                                <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                              </div>
                              <span className="font-medium">{employee.timezone}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="p-1.5 bg-muted rounded-lg">
                                <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                              </div>
                              <span className="font-medium">
                                Started {new Date(employee.startDate).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-6 mt-4 text-xs text-muted-foreground bg-muted/30 rounded-lg p-3">
                          <span className="font-medium">Employment: {employee.employmentType}</span>
                          {employee.lastVerification && (
                            <span className="font-medium">
                              Last verified: {new Date(employee.lastVerification).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="hover:bg-muted">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleViewEmployee(employee)}>
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>Verify Employee</DropdownMenuItem>
                        <DropdownMenuItem>Send Alert</DropdownMenuItem>
                        <DropdownMenuItem>Edit Information</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">Remove Employee</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border-0 shadow-lg">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="border-b border-muted">
                    <TableHead className="font-semibold">Employee</TableHead>
                    <TableHead className="font-semibold">Position</TableHead>
                    <TableHead className="font-semibold">Status</TableHead>
                    <TableHead className="font-semibold">Risk Level</TableHead>
                    <TableHead className="font-semibold">Timezone</TableHead>
                    <TableHead className="font-semibold">Start Date</TableHead>
                    <TableHead className="font-semibold">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEmployees.map((employee) => (
                    <TableRow key={employee.id} className="hover:bg-muted/30 transition-colors">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10 ring-2 ring-emerald-100 dark:ring-emerald-900">
                            <AvatarImage src={employee.avatar || "/placeholder.svg"} />
                            <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-teal-500 text-white font-semibold text-sm">
                              {employee.name
                                .split(" ")
                                .map((n: string) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-semibold">{employee.name}</div>
                            <div className="text-sm text-muted-foreground">{employee.email}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{employee.position}</TableCell>
                      <TableCell>
                        <Badge className={`${getStatusColor(employee.status)} border-0 font-medium`}>
                          {employee.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={`${getRiskColor(employee.riskLevel)} border-0 font-medium`}>
                          {employee.riskLevel}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">{employee.timezone}</TableCell>
                      <TableCell className="font-medium">{new Date(employee.startDate).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="hover:bg-muted">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleViewEmployee(employee)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>Verify Employee</DropdownMenuItem>
                            <DropdownMenuItem>Send Alert</DropdownMenuItem>
                            <DropdownMenuItem>Edit Information</DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">Remove Employee</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}

        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-space-grotesk">Employee Details</DialogTitle>
            </DialogHeader>
            {selectedEmployee && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16 ring-2 ring-emerald-100 dark:ring-emerald-900">
                    <AvatarImage src={selectedEmployee.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-teal-500 text-white font-semibold text-lg">
                      {selectedEmployee.name
                        .split(" ")
                        .map((n: string) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-xl font-semibold font-space-grotesk">{selectedEmployee.name}</h3>
                    <p className="text-muted-foreground">{selectedEmployee.role}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-muted/30 rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Basic Information</h4>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-muted-foreground">Email:</span>{" "}
                          <span className="font-medium">{selectedEmployee.email}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Phone:</span>{" "}
                          <span className="font-medium">{selectedEmployee.phone}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Timezone:</span>{" "}
                          <span className="font-medium">{selectedEmployee.timezone}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-muted/30 rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Employment Details</h4>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-muted-foreground">Employer:</span>{" "}
                          <span className="font-medium">{selectedEmployee.employerName}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Position:</span>{" "}
                          <span className="font-medium">{selectedEmployee.position}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Started:</span>{" "}
                          <span className="font-medium">
                            {new Date(selectedEmployee.recentStartDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-muted/30 rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Verification Status</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground">Status:</span>
                          <Badge className={`${getStatusColor(selectedEmployee.status)} border-0 font-medium`}>
                            {selectedEmployee.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground">Risk Level:</span>
                          <Badge className={`${getRiskColor(selectedEmployee.riskLevel)} border-0 font-medium`}>
                            {selectedEmployee.riskLevel}
                          </Badge>
                        </div>
                        {selectedEmployee.lastVerification && (
                          <div>
                            <span className="text-muted-foreground">Last Verified:</span>{" "}
                            <span className="font-medium">
                              {new Date(selectedEmployee.lastVerification).toLocaleDateString()}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="bg-muted/30 rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Employment History</h4>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-muted-foreground">Number of Employments:</span>{" "}
                          <span className="font-medium">{selectedEmployee.numberOfEmployments}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Employment Type:</span>{" "}
                          <span className="font-medium">{selectedEmployee.employmentType}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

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
