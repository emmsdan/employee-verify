"use client"

import { useState, useRef } from "react"
import * as yup from 'yup'
import { ArrowDownCircle } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/ui/atom/card"
import { Button } from "~/ui/atom/button"
import { Input } from "~/ui/atom/input"
import { Label } from "~/ui/atom/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/ui/atom/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/ui/atom/select"
import { Upload, UserPlus, Download, FileText, Users, Plus } from "lucide-react"
import { DashboardLayout } from "~/ui/components/dashboard-layout"
import { NewEmployeeCard } from "~/ui/organism/new-employee-card"
import parseCSV from "~/utils/parseCsv"
import nationalIdTypes from "~/stores/nationalIdTypes"
import string from '@adonisjs/core/helpers/string'
import { $http } from "~/services/http"
import { toast } from "~/ui/atom/use-toast"
import navigateTo from "~/utils/router"

export default function AddEmployeePage() {
  const [employees, setEmployees] = useState<any[]>([])
  const [invalidRows, setInvalidRows] = useState<any[]>([])
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    companyEmail: "",
    nationalId: "",
    nationalIdType: "",
  })
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  // Validation schema
  const validNationalIdTypes = nationalIdTypes.map((t) => t.value)
  const employeeSchema = yup.object({
    firstName: yup.string().required(),
    lastName: yup.string().required(),
    companyEmail: yup.string().email().required().test('work-email', 'Must be a company email', (val) => val ? !/(@gmail.com|@yahoo.com|@hotmail.com|@outlook.com|@icloud.com|@aol.com|@protonmail.com|@zoho.com|@mail.com|@gmx.com|@yandex.com)$/i.test(val) : false),
    nationalId: yup.string().required(),
    nationalIdType: yup.string().oneOf(validNationalIdTypes, 'Invalid ID type').required(),
  })

  const handleFile = async (file?: File) => {
    if (!file) return;
    const reader = new FileReader()
    reader.onload = async (event) => {
      const text = event.target?.result as string
      if (text) {
        const parsed = parseCSV(text)
        const valid: any[] = []
        const invalid: any[] = []
        let index = 0
        for (const row of parsed) {
          row.index = index
          // convert object keys to camelCase
          const formattedRow = Object.fromEntries(
            Object.entries(row).map(([k, v]) => [string.camelCase(k), v])
          )
          try {
            await employeeSchema.validate(formattedRow, { abortEarly: false })
            valid.push(formattedRow)
          } catch (err: any) {
            invalid.push({ ...formattedRow, errors: err.errors })
          }
          index++
        }
        setEmployees((prev) => [...prev, ...valid])
        setInvalidRows((prev) => [...prev, ...invalid])
      }
    }
    reader.readAsText(file)
  }
  // Handle file input change
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    handleFile(file)
  }

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(true)
  }
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
  }
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    const file = e.dataTransfer.files?.[0]
    handleFile(file)
  }

  // Final submit handler (stub)
  const handleSubmit = async () => {
    // TODO: send employees to backend
    // alert(`Submitting ${employees.length} employees!`)
    try {
      await $http.post('/employee/bulk', { employees })
      toast.success(`Successfully submitted ${employees.length} employees!`)
      // navigateTo('/dashboard/employees')
    } catch (error) {
      console.error('Error submitting employees:', error)
      toast.error(`${error?.response?.data?.message || "Unable to add all employees"}`)
    }
  }

  const handleAddEmployee = () => {
    if (
      formData.firstName &&
      formData.lastName &&
      formData.companyEmail &&
      formData.nationalId &&
      formData.nationalIdType
    ) {
      const newEmployee = {
        id: Date.now(),
        ...formData,
        addedDate: new Date().toISOString().split("T")[0],
        status: "pending",
      }
      setEmployees([...employees, newEmployee])
      setFormData({
        firstName: "",
        lastName: "",
        companyEmail: "",
        nationalId: "",
        nationalIdType: "",
      })
    }
  }

  const downloadTemplate = () => {
    const csvContent =
      "First Name,Last Name,Company Email,National Id,National Id Type\nJohn,Doe,john.doe@company.com,123456789,ssn\nJane,Smith,jane.smith@company.com,987654321,bvn"
    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "employee_template.csv"
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <DashboardLayout userRole="employer">
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold font-space-grotesk text-foreground">Add Employees</h1>
          <p className="text-muted-foreground font-dm-sans">
            Add employees individually or upload in bulk using CSV template
          </p>
        </div>

        <Tabs defaultValue="form" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="form" className="flex items-center gap-2">
              <UserPlus className="h-4 w-4" />
              Individual Form
            </TabsTrigger>
            <TabsTrigger value="bulk" className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Bulk Upload
            </TabsTrigger>
          </TabsList>

          <TabsContent value="form" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-space-grotesk flex items-center">
                  <UserPlus className="h-5 w-5 mr-2" />
                  Add Employee
                </CardTitle>
                <CardDescription>Enter employee details to add them to your verification system</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={(e) => setFormData((prev) => ({ ...prev, firstName: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={(e) => setFormData((prev) => ({ ...prev, lastName: e.target.value }))}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="companyEmail">Company Email *</Label>
                  <Input
                    id="companyEmail"
                    type="email"
                    placeholder="john.doe@company.com"
                    value={formData.companyEmail}
                    onChange={(e) => setFormData((prev) => ({ ...prev, companyEmail: e.target.value }))}
                  />
                  <p className="text-sm text-muted-foreground mt-1">Employee's work email address</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="nationalIdType">National ID Type *</Label>
                    <Select
                      value={formData.nationalIdType}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, nationalIdType: value }))}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select ID type" />
                      </SelectTrigger>
                      <SelectContent>
                        {nationalIdTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="nationalId">National ID *</Label>
                    <Input
                      id="nationalId"
                      placeholder="Enter ID number"
                      value={formData.nationalId}
                      onChange={(e) => setFormData((prev) => ({ ...prev, nationalId: e.target.value }))}
                    />
                  </div>
                </div>

                <Button onClick={handleAddEmployee} className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Employee
                </Button>
              </CardContent>
            </Card>

          </TabsContent>

          <TabsContent value="bulk" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-space-grotesk flex items-center">
                  <Upload className="h-5 w-5 mr-2" />
                  Bulk Upload
                </CardTitle>
                <CardDescription>Upload multiple employees using a CSV template</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div
                  className={`border-2 border-dashed border-border rounded-lg p-8 text-center transition-colors ${dragActive ? 'bg-muted/30 border-primary' : ''}`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  style={{ cursor: 'pointer' }}
                >
                  <input
                    type="file"
                    accept=".csv"
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                  />
                  <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Upload CSV File</h3>
                  <p className="text-muted-foreground mb-4">Drag and drop your CSV file here, or click to browse</p>
                  <Button variant="outline" type="button">
                    <FileText className="h-4 w-4 mr-2" />
                    Choose File
                  </Button>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">CSV Format Requirements</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• First Name (required)</li>
                    <li>• Last Name (required)</li>
                    <li>• Company Email (required)</li>
                    <li>• National ID (required)</li>
                    <li>• National ID Type (required - use values like: ssn, bvn, nin, etc.)</li>
                  </ul>
                </div>

                <Button onClick={downloadTemplate} variant="outline" className="w-full bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  Download CSV Template
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <NewEmployeeCard employees={employees} />
        {invalidRows.length > 0 && (
          <div className="mt-8">
            <div className="flex items-center gap-2 text-destructive">
              <ArrowDownCircle className="h-6 w-6 animate-bounce" />
              <span className="font-semibold">Some rows could not be added:</span>
            </div>
            <ul className="mt-2 space-y-2">
              {invalidRows.map((row, idx) => (
                <li key={row.id || idx} className="bg-destructive/10 border border-destructive rounded p-3">
                  <div className="font-mono text-xs text-destructive">
                    Row {row.index+1}
                    {/* {Object.entries(row).filter(([k]) => k !== 'errors').map(([k, v]) => `${k}: ${v}`).join(', ')} */}
                  </div>
                  <ul className="text-xs text-destructive mt-1 list-disc ml-4">
                    {row.errors?.map((err: string, i: number) => (
                      <li key={i}>{string.sentenceCase(err)}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        )}
        {employees.length > 0 && (
          <div className="flex justify-end mt-6 fixed right-20 bottom-20">
            <Button onClick={handleSubmit} variant={'secondary'} className="w-full md:w-auto">
              Submit All Employees
            </Button>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
