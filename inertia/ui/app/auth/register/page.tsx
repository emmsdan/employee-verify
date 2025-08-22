"use client"

import { useState } from "react"
import { Button } from "~/ui/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/ui/components/ui/card"
import { Input } from "~/ui/components/ui/input"
import { Label } from "~/ui/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/ui/components/ui/select"
import { Checkbox } from "~/ui/components/ui/checkbox"
import { Badge } from "~/ui/components/ui/badge"
import { Shield, ArrowLeft, Mail, Phone, Key, User, Building } from "lucide-react"
import Link from "next/link"

export default function RegisterPage() {
  const [step, setStep] = useState(1)
  const [role, setRole] = useState<"employer" | "employee" | "">("")
  const [authMethod, setAuthMethod] = useState<"email" | "phone" | "api">("email")
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    companyName: "",
    employmentType: "",
    timezones: [] as string[],
    detectionDuration: "2",
    acceptTerms: false,
  })

  const handleNext = () => {
    if (step < 3) setStep(step + 1)
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleTimezoneToggle = (timezone: string) => {
    setFormData((prev) => ({
      ...prev,
      timezones: prev.timezones.includes(timezone)
        ? prev.timezones.filter((tz) => tz !== timezone)
        : [...prev.timezones, timezone],
    }))
  }

  const availableTimezones = [
    "UTC-8 (PST)",
    "UTC-7 (MST)",
    "UTC-6 (CST)",
    "UTC-5 (EST)",
    "UTC+0 (GMT)",
    "UTC+1 (CET)",
    "UTC+3 (EAT)",
    "UTC+5:30 (IST)",
    "UTC+8 (CST)",
    "UTC+9 (JST)",
  ]

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-muted-foreground hover:text-foreground mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to home</span>
          </Link>
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Shield className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold font-space-grotesk">Rateme.ng</h1>
          </div>
          <p className="text-muted-foreground font-dm-sans">Create your account to get started</p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="font-space-grotesk">Registration</CardTitle>
              <Badge variant="secondary">Step {step} of 3</Badge>
            </div>
            <CardDescription className="font-dm-sans">
              {step === 1 && "Choose your role and authentication method"}
              {step === 2 && "Enter your account details"}
              {step === 3 && "Configure your preferences"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Role Selection */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <Label className="text-base font-medium font-space-grotesk mb-4 block">Select Your Role</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant={role === "employer" ? "default" : "outline"}
                      className="h-20 flex-col space-y-2"
                      onClick={() => setRole("employer")}
                    >
                      <Building className="h-6 w-6" />
                      <span>Employer</span>
                    </Button>
                    <Button
                      variant={role === "employee" ? "default" : "outline"}
                      className="h-20 flex-col space-y-2"
                      onClick={() => setRole("employee")}
                    >
                      <User className="h-6 w-6" />
                      <span>Employee</span>
                    </Button>
                  </div>
                </div>

                <div>
                  <Label className="text-base font-medium font-space-grotesk mb-4 block">Authentication Method</Label>
                  <div className="space-y-3">
                    <Button
                      variant={authMethod === "email" ? "default" : "outline"}
                      className="w-full justify-start space-x-3"
                      onClick={() => setAuthMethod("email")}
                    >
                      <Mail className="h-5 w-5" />
                      <span>Email & Password</span>
                    </Button>
                    <Button
                      variant={authMethod === "phone" ? "default" : "outline"}
                      className="w-full justify-start space-x-3"
                      onClick={() => setAuthMethod("phone")}
                    >
                      <Phone className="h-5 w-5" />
                      <span>Phone & OTP</span>
                    </Button>
                    <Button
                      variant={authMethod === "api" ? "default" : "outline"}
                      className="w-full justify-start space-x-3"
                      onClick={() => setAuthMethod("api")}
                    >
                      <Key className="h-5 w-5" />
                      <span>API Key (Enterprise)</span>
                    </Button>
                  </div>
                </div>

                <Button onClick={handleNext} className="w-full" disabled={!role}>
                  Continue
                </Button>
              </div>
            )}

            {/* Step 2: Account Details */}
            {step === 2 && (
              <div className="space-y-4">
                {authMethod === "email" && (
                  <>
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="Create a strong password"
                        value={formData.password}
                        onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="confirmPassword">Confirm Password</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Confirm your password"
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                      />
                    </div>
                  </>
                )}

                {authMethod === "phone" && (
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      value={formData.phone}
                      onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    />
                  </div>
                )}

                {role === "employer" && (
                  <div>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      placeholder="Your Company Inc."
                      value={formData.companyName}
                      onChange={(e) => setFormData((prev) => ({ ...prev, companyName: e.target.value }))}
                    />
                  </div>
                )}

                <div className="flex space-x-3">
                  <Button variant="outline" onClick={handleBack} className="flex-1 bg-transparent">
                    Back
                  </Button>
                  <Button onClick={handleNext} className="flex-1">
                    Continue
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Configuration */}
            {step === 3 && (
              <div className="space-y-6">
                {role === "employer" && (
                  <>
                    <div>
                      <Label>Employment Type</Label>
                      <Select
                        value={formData.employmentType}
                        onValueChange={(value) => setFormData((prev) => ({ ...prev, employmentType: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select employment type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="full-time">Full-time</SelectItem>
                          <SelectItem value="part-time">Part-time</SelectItem>
                          <SelectItem value="contract">Contract</SelectItem>
                          <SelectItem value="freelance">Freelance</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-base font-medium font-space-grotesk mb-3 block">
                        Time Zones{" "}
                        <span className="text-sm text-muted-foreground">(2 free, additional cost credits)</span>
                      </Label>
                      <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                        {availableTimezones.map((timezone) => (
                          <div key={timezone} className="flex items-center space-x-2">
                            <Checkbox
                              id={timezone}
                              checked={formData.timezones.includes(timezone)}
                              onCheckedChange={() => handleTimezoneToggle(timezone)}
                            />
                            <Label htmlFor={timezone} className="text-sm">
                              {timezone}
                            </Label>
                          </div>
                        ))}
                      </div>
                      {formData.timezones.length > 2 && (
                        <p className="text-sm text-muted-foreground mt-2">
                          Additional {formData.timezones.length - 2} timezone(s) will require credits
                        </p>
                      )}
                    </div>
                  </>
                )}

                {role === "employee" && (
                  <div>
                    <Label>Detection Duration</Label>
                    <Select
                      value={formData.detectionDuration}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, detectionDuration: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 month</SelectItem>
                        <SelectItem value="2">2 months</SelectItem>
                        <SelectItem value="3">3 months</SelectItem>
                        <SelectItem value="6">6 months</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-sm text-muted-foreground mt-1">How long to detect new job starts</p>
                  </div>
                )}

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    checked={formData.acceptTerms}
                    onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, acceptTerms: checked as boolean }))}
                  />
                  <Label htmlFor="terms" className="text-sm">
                    I agree to the{" "}
                    <Link href="/terms" className="text-primary hover:underline">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link href="/privacy" className="text-primary hover:underline">
                      Privacy Policy
                    </Link>
                  </Label>
                </div>

                <div className="flex space-x-3">
                  <Button variant="outline" onClick={handleBack} className="flex-1 bg-transparent">
                    Back
                  </Button>
                  <Button className="flex-1" disabled={!formData.acceptTerms}>
                    Create Account
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="text-center mt-6">
          <p className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-primary hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
