"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/ui/components/ui/card"
import { Button } from "~/ui/components/ui/button"
import { Input } from "~/ui/components/ui/input"
import { Label } from "~/ui/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/ui/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/ui/components/ui/select"
import { Badge } from "~/ui/components/ui/badge"
import { Upload, UserPlus, Download, FileText, Users, Plus } from "lucide-react"
import { DashboardLayout } from "~/ui/components/dashboard-layout"

export default function AddEmployeePage() {
  const [employees, setEmployees] = useState<any[]>([])
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    companyEmail: "",
    nationalId: "",
    nationalIdType: "",
  })

  const nationalIdTypes = [
    { value: "ssn", label: "Social Security Number (USA)" },
    { value: "sin", label: "Social Insurance Number (Canada)" },
    { value: "bvn", label: "Bank Verification Number (Nigeria)" },
    { value: "nin", label: "National Identification Number (Nigeria)" },
    { value: "nino", label: "National Insurance Number (UK)" },
    { value: "cpf", label: "CPF (Brazil)" },
    { value: "rg", label: "RG (Brazil)" },
    { value: "aadhaar", label: "Aadhaar (India)" },
    { value: "pan", label: "PAN Card (India)" },
    { value: "ic", label: "Identity Card (Malaysia)" },
    { value: "nric", label: "NRIC (Singapore)" },
    { value: "hkid", label: "Hong Kong ID Card" },
    { value: "rsa_id", label: "South African ID Number" },
    { value: "kenyan_id", label: "Kenyan National ID" },
    { value: "ghanaian_id", label: "Ghana Card" },
    { value: "dni", label: "DNI (Argentina/Spain)" },
    { value: "rut", label: "RUT (Chile)" },
    { value: "cedula", label: "Cédula (Colombia/Ecuador)" },
    { value: "curp", label: "CURP (Mexico)" },
    { value: "rfc", label: "RFC (Mexico)" },
    { value: "personalausweis", label: "Personalausweis (Germany)" },
    { value: "carte_identite", label: "Carte d'Identité (France)" },
    { value: "codice_fiscale", label: "Codice Fiscale (Italy)" },
    { value: "bsn", label: "BSN (Netherlands)" },
    { value: "personnummer", label: "Personnummer (Sweden)" },
  ]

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
      "First Name,Last Name,Company Email,National ID,National ID Type\nJohn,Doe,john.doe@company.com,123456789,ssn\nJane,Smith,jane.smith@company.com,987654321,bvn"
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
                      <SelectTrigger>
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

            {employees.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="font-space-grotesk flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    Added Employees ({employees.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {employees.map((employee) => (
                      <div
                        key={employee.id}
                        className="flex items-center justify-between p-3 border border-border rounded-lg"
                      >
                        <div>
                          <p className="font-medium">
                            {employee.firstName} {employee.lastName}
                          </p>
                          <p className="text-sm text-muted-foreground">{employee.companyEmail}</p>
                          <p className="text-xs text-muted-foreground">
                            {employee.nationalIdType?.toUpperCase()}: {employee.nationalId}
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge variant="secondary">{employee.status}</Badge>
                          <p className="text-xs text-muted-foreground mt-1">Added: {employee.addedDate}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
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
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Upload CSV File</h3>
                  <p className="text-muted-foreground mb-4">Drag and drop your CSV file here, or click to browse</p>
                  <Button variant="outline">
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
      </div>
    </DashboardLayout>
  )
}
