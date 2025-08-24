"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/ui/atom/card"
import { Button } from "~/ui/atom/button"
import { Input } from "~/ui/atom/input"
import { Label } from "~/ui/atom/label"
import { Badge } from "~/ui/atom/badge"
import { Progress } from "~/ui/atom/progress"
import { Textarea } from "~/ui/atom/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/ui/atom/select"
import { Search, User, Clock, AlertTriangle, CheckCircle, Brain, CreditCard, ArrowRight, Globe } from "lucide-react"
import { DashboardLayout } from "~/ui/components/dashboard-layout"

export default function VerifyEmployeePage(
  {user, ...props}
) {
  console.log(props);
  
  const [step, setStep] = useState(1)
  const [verificationData, setVerificationData] = useState({
    firstName: "",
    lastName: "",
    nationalIdType: "",
    nationalId: "",
    employerEmail: "",
    employeeEmail: "",
    employeeId: "",
    notes: "",
  })
  const [verificationResult, setVerificationResult] = useState<any>(null)
  const [isVerifying, setIsVerifying] = useState(false)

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

  const handleVerify = async () => {
    setIsVerifying(true)
    // Simulate API call
    setTimeout(() => {
      setVerificationResult({
        employee: {
          name: `${verificationData.firstName} ${verificationData.lastName}`,
          email: verificationData.employeeEmail,
          id: verificationData.employeeId,
          nationalId: verificationData.nationalId,
          nationalIdType: verificationData.nationalIdType,
          joinDate: "2024-01-10",
        },
        status: "flagged",
        riskScore: 85,
        findings: {
          multipleEmployment: true,
          timezoneOverlap: true,
          recentJobStart: true,
        },
        companies: [
          { name: "TechCorp Inc.", timezone: "UTC-5 (EST)", startDate: "2024-01-10" },
          { name: "Digital Solutions Ltd.", timezone: "UTC-5 (EST)", startDate: "2024-01-08" },
        ],
        aiInsights: {
          riskLevel: "High",
          attentionDivision: "Likely",
          recommendations: [
            "Schedule immediate performance review",
            "Clarify employment terms and expectations",
            "Monitor productivity metrics closely",
          ],
        },
      })
      setIsVerifying(false)
      setStep(3)
    }, 3000)
  }

  return (
    <DashboardLayout userRole="employer">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold font-space-grotesk text-foreground">Employee Verification</h1>
          <p className="text-muted-foreground font-dm-sans">
            Verify if an employee is working at multiple companies simultaneously
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              1
            </div>
            <span className="text-sm font-medium">Enter Details</span>
          </div>
          <div className="flex-1 h-px bg-border" />
          <div className="flex items-center space-x-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= 2 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              2
            </div>
            <span className="text-sm font-medium">Verification</span>
          </div>
          <div className="flex-1 h-px bg-border" />
          <div className="flex items-center space-x-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= 3 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              3
            </div>
            <span className="text-sm font-medium">Results</span>
          </div>
        </div>

        {/* Step 1: Enter Employee Details */}
        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle className="font-space-grotesk flex items-center">
                <User className="h-5 w-5 mr-2" />
                Employee Information
              </CardTitle>
              <CardDescription>Enter the employee's details for comprehensive verification</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    placeholder="John"
                    value={verificationData.firstName}
                    onChange={(e) => setVerificationData((prev) => ({ ...prev, firstName: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    placeholder="Doe"
                    value={verificationData.lastName}
                    onChange={(e) => setVerificationData((prev) => ({ ...prev, lastName: e.target.value }))}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="nationalIdType">National ID Type *</Label>
                  <Select
                    value={verificationData.nationalIdType}
                    onValueChange={(value) => setVerificationData((prev) => ({ ...prev, nationalIdType: value }))}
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
                  <Label htmlFor="nationalId">National ID Number *</Label>
                  <Input
                    id="nationalId"
                    placeholder="Enter ID number"
                    value={verificationData.nationalId}
                    onChange={(e) => setVerificationData((prev) => ({ ...prev, nationalId: e.target.value }))}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="employerEmail">Employer Email *</Label>
                  <Input
                    id="employerEmail"
                    type="email"
                    placeholder="hr@company.com"
                    value={verificationData.employerEmail}
                    onChange={(e) => setVerificationData((prev) => ({ ...prev, employerEmail: e.target.value }))}
                  />
                  <p className="text-sm text-muted-foreground mt-1">Email of the employer/company</p>
                </div>
                <div>
                  <Label htmlFor="employeeEmail">Employee Email</Label>
                  <Input
                    id="employeeEmail"
                    type="email"
                    placeholder="employee@company.com"
                    value={verificationData.employeeEmail}
                    onChange={(e) => setVerificationData((prev) => ({ ...prev, employeeEmail: e.target.value }))}
                  />
                  <p className="text-sm text-muted-foreground mt-1">Optional: Employee's work email</p>
                </div>
              </div>

              <div>
                <Label htmlFor="employeeId">Employee ID (Optional)</Label>
                <Input
                  id="employeeId"
                  placeholder="EMP-12345"
                  value={verificationData.employeeId}
                  onChange={(e) => setVerificationData((prev) => ({ ...prev, employeeId: e.target.value }))}
                />
                <p className="text-sm text-muted-foreground mt-1">Internal employee identifier</p>
              </div>

              <div>
                <Label htmlFor="notes">Verification Notes (Optional)</Label>
                <Textarea
                  id="notes"
                  placeholder="Add any additional context or notes for this verification..."
                  value={verificationData.notes}
                  onChange={(e) => setVerificationData((prev) => ({ ...prev, notes: e.target.value }))}
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <CreditCard className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Verification Cost</p>
                    <p className="text-sm text-muted-foreground">1 credit will be deducted per verification</p>
                  </div>
                </div>
                <Badge variant="secondary">{user.wallet.balance} credits remaining</Badge>
              </div>

              <Button
                onClick={() => setStep(2)}
                className="w-full"
                disabled={
                  !verificationData.firstName ||
                  !verificationData.lastName ||
                  !verificationData.nationalIdType ||
                  !verificationData.nationalId ||
                  !verificationData.employerEmail
                }
              >
                Start Verification
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Verification in Progress */}
        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle className="font-space-grotesk flex items-center">
                <Search className="h-5 w-5 mr-2 animate-spin" />
                Verification in Progress
              </CardTitle>
              <CardDescription>Analyzing employee data across multiple sources...</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Checking employment records</span>
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Analyzing timezone overlaps</span>
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Cross-referencing company databases</span>
                  <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Generating AI insights</span>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>

              <Progress value={75} className="w-full" />

              <div className="text-center">
                <p className="text-sm text-muted-foreground">This usually takes 30-60 seconds. Please wait...</p>
              </div>

              <Button onClick={handleVerify} disabled={isVerifying} className="w-full">
                {isVerifying ? "Verifying..." : "Complete Verification"}
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Verification Results */}
        {step === 3 && verificationResult && (
          <div className="space-y-6">
            {/* Results Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="font-space-grotesk flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2 text-red-600" />
                  Verification Complete - High Risk Detected
                </CardTitle>
                <CardDescription>Employee verification completed on {new Date().toLocaleDateString()}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-2">Employee Details</h3>
                    <div className="space-y-2 text-sm">
                      <p>
                        <span className="font-medium">Name:</span> {verificationResult.employee.name}
                      </p>
                      <p>
                        <span className="font-medium">Email:</span> {verificationResult.employee.email}
                      </p>
                      <p>
                        <span className="font-medium">Employee ID:</span> {verificationResult.employee.id}
                      </p>
                      <p>
                        <span className="font-medium">National ID:</span> {verificationResult.employee.nationalId} (
                        {verificationResult.employee.nationalIdType?.toUpperCase()})
                      </p>
                      <p>
                        <span className="font-medium">Join Date:</span> {verificationResult.employee.joinDate}
                      </p>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Risk Assessment</h3>
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium">Risk Score</span>
                          <Badge variant="destructive">{verificationResult.riskScore}%</Badge>
                        </div>
                        <Progress value={verificationResult.riskScore} className="h-2" />
                      </div>
                      <Badge variant="destructive" className="w-full justify-center">
                        HIGH RISK - Immediate Attention Required
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Findings */}
            <Card>
              <CardHeader>
                <CardTitle className="font-space-grotesk">Verification Findings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-3 p-3 border border-red-200 bg-red-50 rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                    <div>
                      <p className="font-medium text-red-900">Multiple Employment</p>
                      <p className="text-sm text-red-700">Detected at 2 companies</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 border border-red-200 bg-red-50 rounded-lg">
                    <Globe className="h-5 w-5 text-red-600" />
                    <div>
                      <p className="font-medium text-red-900">Timezone Overlap</p>
                      <p className="text-sm text-red-700">Same timezone conflict</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 border border-red-200 bg-red-50 rounded-lg">
                    <Clock className="h-5 w-5 text-red-600" />
                    <div>
                      <p className="font-medium text-red-900">Recent Job Start</p>
                      <p className="text-sm text-red-700">Within 2 months</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Company Details */}
            <Card>
              <CardHeader>
                <CardTitle className="font-space-grotesk">Employment History</CardTitle>
                <CardDescription>Companies where this employee is currently active</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {verificationResult.companies.map((company: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div>
                        <p className="font-medium">{company.name}</p>
                        <p className="text-sm text-muted-foreground">Started: {company.startDate}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline">{company.timezone}</Badge>
                        <p className="text-sm text-muted-foreground mt-1">Active</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* AI Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="font-space-grotesk flex items-center">
                  <Brain className="h-5 w-5 mr-2 text-primary" />
                  AI-Powered Insights
                </CardTitle>
                <CardDescription>GPT-5 analysis and recommendations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-2">Risk Analysis</h4>
                    <div className="space-y-2 text-sm">
                      <p>
                        <span className="font-medium">Risk Level:</span> {verificationResult.aiInsights.riskLevel}
                      </p>
                      <p>
                        <span className="font-medium">Attention Division:</span>{" "}
                        {verificationResult.aiInsights.attentionDivision}
                      </p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Recommendations</h4>
                    <ul className="space-y-1 text-sm">
                      {verificationResult.aiInsights.recommendations.map((rec: string, index: number) => (
                        <li key={index} className="flex items-start space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex space-x-4">
              <Button onClick={() => setStep(1)} variant="outline" className="flex-1">
                Verify Another Employee
              </Button>
              <Button className="flex-1">Generate Report</Button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
